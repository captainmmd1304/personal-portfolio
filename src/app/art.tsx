// A twisted ring of elliptical cross-sections, projected onto the hero.
export function Sculpture() {
  const {sin, cos, PI} = Math
  return <svg aria-hidden="true" viewBox="-320 -320 640 640" className="sculpture" fill="none">
    <defs>
      <linearGradient id="wire" gradientUnits="userSpaceOnUse" x1="-100" y1="-80" x2="75" y2="90">
        <stop stopColor="var(--color-cobalt)" stopOpacity=".28"/>
        <stop offset=".45" stopColor="var(--color-cobalt)"/>
        <stop offset=".73" stopColor="var(--color-text)" stopOpacity=".85"/>
        <stop offset=".86" stopColor="var(--color-cobalt)"/>
        <stop offset="1" stopColor="var(--color-cobalt)" stopOpacity=".4"/>
      </linearGradient>
    </defs>
    <g stroke="var(--color-cobalt)" strokeOpacity=".6">
      <circle r="278" strokeDasharray="1 7"/>
      <ellipse rx="318" ry="166" transform="rotate(-36)" strokeWidth=".7"/>
      {[-235,235].flatMap(x=>[-235,235].map(y=><path key={x+','+y} d={`M${x-5} ${y}h10m-5 -5v10`}/>))}
    </g>
    <g transform="rotate(-32)" stroke="url(#wire)" strokeWidth="1.05">
      {Array.from({length:220},(_,i)=>{
        const t=i*PI/110
        const r=166+22*cos(3*t+.4)
        const x=r*cos(t), y=.82*r*sin(t)+40*sin(2*t+.7)
        return <ellipse key={i} rx={98+22*sin(3*t)} ry={46+24*cos(2*t)} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(i*540/220+42).toFixed(2)})`}/>
      })}
    </g>
    <circle cx="257" cy="-187" r="4" fill="var(--color-lime)"/>
    <circle cx="-257" cy="187" r="4" fill="var(--color-cobalt)"/>
  </svg>
}
