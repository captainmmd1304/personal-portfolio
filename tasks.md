# Portfolio tasks

## Contact form

- [x] Add a six-digit CAPTCHA to the contact form and verify it on the server before sending through Resend. Codes expire after five minutes. Email ownership verification remains optional.

When deploying, set `CAPTCHA_SECRET` in the hosting provider's server environment. Use a private random value shared by all instances of that deployment. The form disables sending if the secret is missing.
