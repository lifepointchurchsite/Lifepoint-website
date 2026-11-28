# Forms to build in ChurchSuite

These are the forms the new site still borrows from somewhere else. Build each in ChurchSuite, send Claude the new link, and Claude will swap it in across every page that uses it.

## Must build before the domain moves

These live on The Church Co and stop working the day that account closes.

1. **I'm new** (the welcome form that starts the connection pathway)
   Replaces the old "Let us know you're coming" form (lifepoint.org.au/form/visit) and the old connect card. Until it's built, the site borrows the old visit form.
   Used on: the new /new/ page ("Say hello" button). Every "I'm new" and "Let us know you're coming" button on the site leads to /new/, so this one link is the only thing to swap (in src/pages/new.njk).
   Fields: first and last name, email, mobile, campus (Rothwell / Caboolture West / Online), "Have you been to a Sunday yet?" (Not yet / Yes), and an optional "Anything you'd like help with?".
   Keep it short. Ask about faith, baptism, groups and teams later in the flow, not on this form.
   In ChurchSuite: add each submission to the welcome flow (automatically if ChurchSuite allows, otherwise someone checks weekly), notify the welcome team for that campus, and record where it came from (website, QR code on Sunday).
   The /new/ page promises: a text from the welcome team within a few days, a handful of short emails over the first month, then help to find a group, team or next step. The flow needs to deliver exactly that.

2. **Contact us / leave a message** (currently lifepoint.org.au/form/contact)
   Used on: Contact us (/connect/). Also the follow-up form for life coaching and financial mentoring on the Care page, and "Ask a question" on Give.
   Fields on the old form: full name, email, mobile, message.

3. **Weekly email sign-up** (the form built into lifepoint.org.au/connect)
   Used on: Contact us ("Join the email list"). This is for people already coming, so it should not start the welcome flow.
   Fields: name, email, campus.

4. **Join the prayer list** (currently lifepoint.org.au/form/prayer-request-form)
   Used on: Prayer.

## Worth moving into ChurchSuite (they won't break)

These run on Google Forms or ClickUp, so they keep working. Moving them would put everything in one place.

5. **Caboolture West launch team** (Google Form). Used on: Caboolture West.
6. **Building Fund / Community Hub pledge** (Google Form). Used on: Community Hub and Give.
7. **Public prayer request** (ClickUp form). Used on: Prayer and Care.
8. **Carols volunteer form** (ClickUp), if it's needed again next Christmas.

The leaders page ClickUp forms (care request, reimbursement, announcements, sermon submission and the rest) are internal and can stay as they are.

## Files to rehost

These files sit on The Church Co's file storage and will disappear with it. Upload them to Drive (or send them to Claude to put in the site) and Claude will relink them.

- "Telling Your Money Where To Go" audio message (Give page FAQ)
