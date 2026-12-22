"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { animatePortrait } from "./portrait-particles"

function Orbit() {
  return <svg viewBox="0 0 640 640" fill="none">
    <defs>
      <mask id="behind-portrait">
        <rect width="640" height="640" fill="white"/>
        <path fill="black" d="M320 30C95 35 195 300 230 355L215 390 83 462 320 602 547 460 426 384 410 338C500 190 450 26 320 30Z"/>
      </mask>
    </defs>
    <g mask="url(#behind-portrait)">
      <g transform="translate(320 320)" stroke="var(--color-cobalt)" strokeOpacity=".6">
        <circle r="278" strokeDasharray="1 7"/>
        <ellipse rx="318" ry="166" transform="rotate(-36)" strokeWidth=".8"/>
        {[-235,235].flatMap(x=>[-235,235].map(y=>
          <path key={x+","+y} d={`M${x-5} ${y}h10m-5 -5v10`}/>
        ))}
      </g>
      <g transform="rotate(-36 320 320)">
        <circle className="satellite" r="4" fill="var(--color-lime)"/>
        <circle className="satellite" r="4" fill="var(--color-cobalt)"/>
      </g>
    </g>
  </svg>
}

export function Portrait() {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const img = image.current!
    const layer = canvas.current!
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let stop: (() => void) | undefined

    function sync() {
      stop?.()
      stop = undefined
      if (!motion.matches && img.naturalWidth) stop = animatePortrait(img, layer)
    }
    sync()
    img.addEventListener("load", sync)
    motion.addEventListener("change", sync)
    return () => {
      img.removeEventListener("load", sync)
      motion.removeEventListener("change", sync)
      stop?.()
    }
  }, [])

  return <div className="portrait" aria-hidden="true">
    <Orbit/>
    <Image ref={image} src="/malhar-wireframe.webp" width={1080} height={1080}
      alt="" priority unoptimized/>
    <canvas ref={canvas}/>
  </div>
}
