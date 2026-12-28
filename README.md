# Volunteer Homeworks website
Next.js site for www.volunteerhomeworks.com. Business facts, services and towns are in `lib/site.ts`; articles are in `lib/posts.ts`.

The contact form needs three settings in Vercel: `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`. Without them it tells visitors the request was not sent and gives the phone number and email.
