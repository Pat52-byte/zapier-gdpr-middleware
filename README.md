# Zapier GDPR Middleware

**Data minimisation at the very first step of a Zapier flow, for an AI voice
assistant in a medical practice.**

An AI voice assistant answers patients' calls and books appointments. When a
call ends, it sends Zapier everything it heard: full name, phone number,
specialty, proposed date **and the full clinical transcript**. Whatever the
first step of a Zap outputs is kept in Zapier's Task History and passed to
every later step (WhatsApp, CRM, sheets…), where far more people can see it.

This middleware is a custom Zapier integration whose trigger strips the
sensitive data **before** it becomes the Zap's data, so only the minimum
needed to confirm the appointment moves on.

```
AI voice assistant ──webhook──► Trigger "chiamata_conclusa"
 (name, phone, specialty,         │  first name  → initial ("Gianluca Rossi" → "G. Rossi")
  date, clinical transcript)      │  transcript  → dropped, replaced by "DATI_OSCURATI_GDPR"
                                  │  specialty, date → kept, with safe defaults
                                  ▼
                        Action "invia_whatsapp"
                        builds the patient's confirmation message
```

## What it does today

| Data from the call | What leaves the trigger |
|---|---|
| First name + surname | Initial + surname (`G. Rossi`) |
| Clinical transcript | **Never.** Replaced by the placeholder `DATI_OSCURATI_GDPR` |
| Specialty | Kept (default: `Medicina Generale`) |
| Proposed date | Kept (default: `Data da confermare`) |
| Phone number | Kept in full, because the WhatsApp confirmation needs it |

The WhatsApp action builds the confirmation text
(*"Gentile G. Rossi, Le confermiamo che la Sua richiesta per la specialità di
Dermatologia è in fase di elaborazione…"*) and returns it with the recipient.

## Status

A **working local prototype**, not a production integration:

- the trigger and the action run locally and are covered by tests;
- the WhatsApp action **prepares** the message but does not call a WhatsApp
  API yet;
- not yet connected to a live voice assistant or published to Zapier.

Field names and patient messages are in Italian because the flow was designed
for an Italian clinic.

## Roadmap

- Mask the phone number in everything except the step that sends the message
- Connect the action to the WhatsApp Business API
- Pseudonymous patient ID so the CRM can link calls without storing names
- Retention rules for the original payload on the voice-assistant side

## Run it

```bash
npm install
npm test        # checks the redaction: no transcript, no first name in the output
npm run dev     # runs the whole flow with a fake call and prints each step
```

## Project structure

```
index.cjs                        Zapier integration definition (zapier-platform-core)
triggers/chiamata_conclusa.cjs   Webhook trigger: minimises the call data
creates/invia_whatsapp.cjs       Action: builds the WhatsApp confirmation
src/                             TypeScript version of the same logic + local demo
test/redaction.test.cjs          Tests for the GDPR minimisation
```

Built with `zapier-platform-core` and the Zapier SDK.

> This is a technical example of data minimisation, not legal advice. A real
> deployment also needs a legal basis, a DPA with every processor and a
> review by the practice's DPO.
