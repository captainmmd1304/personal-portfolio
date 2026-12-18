"use server"

import { contact, profile } from "../data"
import { issueCaptcha, verifyCaptcha } from "./captcha"

export async function newCaptcha() {
  return issueCaptcha()
}

// Limit outgoing traffic per server instance without storing visitor details.
const attempts: number[] = []

export async function sendMessage(form: FormData) {
  if (form.get("website")) return "invalid"
  const fields = contact.fields.map(({ name, limit }) => {
    const value = form.get(name)
    return typeof value === "string" && value.length <= limit ? value.trim() : ""
  })
  const [name, email, subject, message] = fields
  if (fields.some(value => !value) ||
      [name, email, subject].some(value => /[\r\n\0]/.test(value)) ||
      !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) {
    return "invalid"
  }

  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.RESEND_FROM?.trim()
  if (!key || !from) return "unavailable"

  const now = Date.now()
  while (attempts.length && attempts[0] <= now - 60000) attempts.shift()
  if (attempts.length >= 5) return "limited"
  const nonce = verifyCaptcha(form)
  if (!nonce) return "captchaInvalid"
  attempts.push(now)

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": "contact-" + nonce
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: email,
        subject: "[Portfolio] " + subject,
        text: [name, email, "", message].join("\n")
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000)
    })
    if (response.status === 429) return "limited"
    if (!response.ok || !(await response.json()).id) return "failed"
    return "sent"
  } catch {
    return "failed"
  }
}
