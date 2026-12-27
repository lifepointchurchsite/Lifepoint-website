# Forms to build in ChurchSuite

These are the forms the new site still borrows from somewhere else. Build each in ChurchSuite, send Claude the new link, and Claude will swap it in across every page that uses it.

## Must build before the domain moves

These live on The Church Co and stop working the day that account closes.

1. **I'm visiting** (currently lifepoint.org.au/form/visit)
   For people planning their first Sunday. Used on: the /new/ page ("Let us know you're coming") and the Rothwell and Caboolture West pages (site.json `planVisit`).
   Fields: first and last name, email, mobile (optional), campus and service, which Sunday (optional), who's coming (just me / with adults / family with kids), kids' ages, anything we should know.
   In ChurchSuite: notify that campus's welcome team before the Sunday, and send a "see you Sunday" email with what to expect.

2. **Connect card** (the online version of the printed connect card; old version on lifepoint.org.au/connect)
   For people who've been on a Sunday, and for regulars taking a next step. Used on: the /new/ page ("Fill in a connect card") and the QR code on the printed card. The welcome team also uses it to type in paper cards from the Giving Box, so the online form must match the printed card exactly: same fields, same order, same wording.
   Fields (in card order): first name, last name, mobile, email, campus and service (Rothwell 8.30am / 10am / 5pm, Caboolture West 9.30am), "I'm new to Lifepoint" tick box, then next steps (tick any): I want to be baptised, I am exploring Christianity, I would like to join a small group, I would like to join a serving team. Optional: prayer request or anything else.
   In ChurchSuite: "I'm new" ticked starts the welcome flow (a text from the welcome team within a few days, a few short emails over the first month, then help to find a group, team or next step: the /new/ page promises exactly this). Each next-step tick notifies the right leader. Everyone goes on the weekly email list.
   Changes suggested for the printed card so it matches: add the "I'm new to Lifepoint" tick box, swap AM/PM for campus and service, change "Tick one" to "Tick any", reframe the front from "Join our list" to something like "New here? Let's get to know you", and say what happens next. Point the card's QR code straight at the online form.

3. **Contact us / leave a message** (currently lifepoint.org.au/form/contact)
   Used on: Contact us (/connect/). Also the follow-up form for life coaching and financial mentoring on the Care page, and "Ask a question" on Give.
   Fields on the old form: full name, email, mobile, message.

4. **Weekly email sign-up**
   Used on: Contact us ("Join the email list"). This is for people already coming, so it should not start the welcome flow.
   Fields: name, email, campus.

Prayer points are included in the weekly email. Keep the separate ChurchSuite subscription form unpublished. The prayer request form stays available.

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
