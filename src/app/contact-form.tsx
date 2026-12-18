"use client"

import { useRef, useState, type FormEvent } from "react"
import { contact } from "../data"
import { newCaptcha, sendMessage } from "./send-message"

type Status = Awaited<ReturnType<typeof sendMessage>> | "pending" | "idle"

export default function ContactForm() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const pending = status === "pending"
  const [challenge, setChallenge] = useState<Awaited<ReturnType<typeof newCaptcha>>>(null)
  const [loading, setLoading] = useState(false)
  const request = useRef(0)

  async function refresh() {
    const current = ++request.current
    setLoading(true)
    setChallenge(null)
    try {
      const next = await newCaptcha()
      if (current === request.current) setChallenge(next)
    } catch {
      // Leave submission disabled and offer a retry or direct email.
    } finally {
      if (current === request.current) setLoading(false)
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending || !challenge) return
    const form = event.currentTarget
    setStatus("pending")
    try {
      const result = await sendMessage(new FormData(form))
      if (result === "sent") form.reset()
      setStatus(result)
    } catch {
      setStatus("failed")
    } finally {
      if (dialog.current?.open) void refresh()
    }
  }

  return (
    <>
      <button type="button" className="primary" aria-haspopup="dialog" aria-controls="contact-dialog"
        onClick={() => {
          const panel = dialog.current!
          if (status === "sent") setStatus("idle")
          panel.showModal()
          if (!pending) void refresh()
          panel.querySelector<HTMLInputElement>('input[name="name"]')?.focus()
        }}>
        {contact.open} <span aria-hidden="true">&#8599;</span>
      </button>
      <dialog ref={dialog} id="contact-dialog" aria-labelledby="contact-title"
        onClose={() => {
          request.current++
          setChallenge(null)
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}>
        <div className="p-5 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h3 id="contact-title">{contact.open}</h3>
            <button type="button" aria-label="Close contact form" onClick={() => dialog.current?.close()}
              className="size-10 shrink-0 rounded-lg text-2xl hover:bg-cobalt/25">&#215;</button>
          </div>
          <form method="post" onSubmit={submit} onInput={() => setStatus("idle")} aria-label="Contact Malhar"
            className="grid gap-5 sm:grid-cols-2">
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            {contact.fields.map(({name, label, limit}) => {
              const props = {
                name, required: true, maxLength: limit, readOnly: pending,
                className: "mt-2 block w-full rounded-lg border border-text/20 bg-background px-4 py-3 text-base focus:border-cobalt"
              }
              return (
                <label key={name} className={"text-sm font-medium " + (name === "subject" || name === "message" ? "sm:col-span-2" : "")}>
                  {label}
                  {name === "message" ? <textarea {...props} rows={5} /> :
                    <input {...props} type={name === "email" ? "email" : "text"}
                      autoComplete={name === "subject" ? "off" : name} />}
                </label>
              )
            })}
            <div className="min-w-0 space-y-3 sm:col-span-2">
              <label htmlFor="captcha-answer" className="text-sm font-medium">{contact.captchaLabel}</label>
              <div className="flex flex-wrap items-center gap-3">
                {challenge ? (
                  <>
                    <img src={challenge.image} alt={contact.captchaImage} width="230" height="64"
                      className="max-w-full rounded-lg border border-cobalt/40"/>
                    <input type="hidden" name="challenge" value={challenge.token}/>
                    <input id="captcha-answer" name="answer" required inputMode="numeric"
                      pattern="[0-9]{6}" maxLength={6} autoComplete="off" readOnly={pending}
                      className="w-36 rounded-lg border border-text/20 bg-background p-3 font-mono text-lg tracking-widest"/>
                  </>
                ) : <span role="status" className="text-sm">{loading ? contact.captchaLoading : contact.captchaError}</span>}
                <button type="button" className="shortcut disabled:opacity-50" disabled={pending || loading}
                  onClick={() => void refresh()}>{contact.refresh}</button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="primary disabled:cursor-not-allowed disabled:opacity-60" disabled={pending || !challenge}>
                {pending ? contact.pending : contact.send}
              </button>
              <span role="status" className={"flex-1 basis-48 text-sm " + (status === "sent" ? "text-lime" : "")}>
                {status === "idle" || pending ? "" : contact[status]}
              </span>
            </div>
          </form>
        </div>
      </dialog>
    </>
  )
}
