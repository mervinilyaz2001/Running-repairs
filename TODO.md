# Running Repairs: to do before launch

Everything below is set in `js/config.js` unless it says otherwise. Anything left empty there stays hidden on the site.

## Questions for Steve

**Name and wording**
- [ ] "Stephen Coughlan" (as on his card) for his full name and "Steve" everywhere else: happy with that, or one or the other throughout?
- [ ] Does the new headline, "Running repairs for body and mind", say it the way he'd like? His card's line, "for Health, Sports, Pain Relief & Wellbeing", is used all through the page.

**Contact**
- [ ] Is 086 316 6677 on WhatsApp? If not, set `whatsapp: ""` and the WhatsApp buttons disappear (call and text stay).
- [ ] Happy for stevecoughlan123@icloud.com (from his card) to be on the site? It's in Find us, the footer, the Book section and the business details for Google. To hide it, set `email: ""` and take it out of the JSON-LD in `index.html`.
- [ ] Facebook page? Golden Pages lists facebook.com/runningrepairs.ie. Is it still active? Instagram?

**Where and when**
- [ ] Happy for the full address (6 Summerfield Close, D15 PC2X) to be on the site? It's already public on Google. If not, set `showStreet: false` and the site shows "Blanchardstown, Dublin 15" only.
- [ ] Parking or access notes (driveway, side door, garden room)?
- [ ] Opening hours. WhatClinic says Monday and Wednesday, 7:15pm to 10:30pm; Golden Pages says six days a week. Until confirmed, the site says "By appointment".
- [ ] Which days should appear in the booking sheet? Currently Monday to Saturday (`openDays`). Mornings, afternoons and evenings all offered (`timesOfDay`).
- [ ] Does he use an online diary (Fresha, Setmore, Calendly)? If so, paste the link into `bookingUrl`.

**Treatments**
- [ ] Confirm the line-up: Acupuncture (with electro-acupuncture and ear acupuncture as options) and Massage, then Facial Renewal Acupuncture, Somatics Exercises, Bowen Technique and Muscle Activation (Be-Activated). Anything missing or no longer offered?
- [ ] Massage: the site says "sports and injury massage, or a steadier session to ease tension and unwind". Is that right, and does he call it anything in particular (sports, deep tissue, relaxing)?
- [ ] Check the short descriptions of facial renewal acupuncture, Somatics, Bowen and Be-Activated (Treatments and FAQ). They're general on purpose; his own words would be better. Is Somatics one-to-one, or does he run classes too?
- [ ] Price and length of each. They show automatically once added.
- [ ] Is there a separate first-visit consultation or assessment? The "Your first visit" steps assume a talk and a plan before treatment on the same visit.
- [ ] FAQ check: single-use sterile needles (standard for ACI members), what to wear, number of sessions.
- [ ] Do his patients claim on health insurance (VHI, Laya, Irish Life Health)? Which bodies' memberships do the insurers recognise for him? Change the FAQ answer to match.

**About**
- [ ] Confirm memberships: Acupuncture Council of Ireland and Acupuncture Foundation Professional Association (both from his WhatClinic listing). Exact names he wants shown? Any qualifications to add (e.g. Lic.Ac., sports massage diploma)?
- [ ] A photo of Steve, ideally at work in the clinic. It replaces the "SC" monogram in About.
- [ ] A few lines of his own: how long he's been practising, and what "whole health" means to him.
- [ ] He teaches acupuncture students. Does he want that on the site (for example a line in About, or a separate page)? It isn't mentioned yet.
- [ ] Keep the race planner in "For runners", or drop it?

**Reviews**
- [ ] Ask happy clients for Google reviews. The site has Leave a review and Read reviews buttons. Add new ones to `reviews` in the config word for word, with permission for the name.
- [ ] His WhatClinic review (Geraldine C., basketball, sports massage) could go on the site if we copy it exactly. It isn't used yet because I haven't seen the full text.

## Launch checklist

- [ ] All details above confirmed in `js/config.js`.
- [ ] Update the JSON-LD block in `index.html` to match (add `url`, and `openingHours` once known; it already has the email from his card).
- [ ] Set `previewMode: false` and `conceptBanner: false`.
- [ ] Remove the `<meta name="robots" content="noindex, nofollow">` line from `index.html`.
- [ ] Domain (e.g. runningrepairs.ie): connect it to GitHub Pages and add a `CNAME` file.
- [ ] If the site moves to its own domain, update `og:url` and `og:image` in `index.html` to the new address.
- [ ] If a booking form endpoint is used (`formEndpoint`), add a short privacy note, since it then stores names and numbers.
- [ ] Add the website link to his Google Business Profile.
- [ ] Test every Book button, WhatsApp and text on a real phone.
- [ ] Rebuild the one-file preview if needed: `node tools/build-preview.js`.
