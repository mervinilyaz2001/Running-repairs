# Running Repairs: to do before launch

Everything below is set in `js/config.js` unless it says otherwise. Anything left empty there stays hidden on the site.

## Questions for Steve

**Contact**
- [ ] Is 086 316 6677 on WhatsApp? If not, set `whatsapp: ""` and the WhatsApp buttons disappear (call and text stay).
- [ ] Email address for the site? Golden Pages lists stevecoughlan123@gmail.com. Confirm before adding it.
- [ ] Facebook page? Golden Pages lists facebook.com/runningrepairs.ie. Is it still active? Instagram?

**Where and when**
- [ ] Happy for the full address (6 Summerfield Close, D15 PC2X) to be on the site? It's already public on Google. If not, set `showStreet: false` and the site shows "Blanchardstown, Dublin 15" only.
- [ ] Parking or access notes (driveway, side door, garden room)?
- [ ] Opening hours. WhatClinic says Monday and Wednesday, 7:15pm to 10:30pm; Golden Pages says six days a week. Until confirmed, the site says "By appointment".
- [ ] Which days should appear in the booking sheet? Currently Monday to Saturday (`openDays`). Mornings, afternoons and evenings all offered (`timesOfDay`).
- [ ] Does he use an online diary (Fresha, Setmore, Calendly)? If so, paste the link into `bookingUrl`.

**Treatments**
- [ ] Confirm the four treatments: Acupuncture, Sports & Injury Massage, Electro-Acupuncture, Ear (auricular) Acupuncture. Anything missing? Cupping, dry needling, moxibustion, Reiki? Anything he no longer offers?
- [ ] Price and length of each. They show automatically once added.
- [ ] Is there a separate first-visit consultation or assessment? The "Your first visit" steps assume a talk and a look before treatment on the same visit.
- [ ] FAQ check: single-use sterile needles (standard for ACI members), what to wear, number of sessions.
- [ ] Do his patients claim on health insurance (VHI, Laya, Irish Life Health)? Which bodies' memberships do the insurers recognise for him? Change the FAQ answer to match.

**About**
- [ ] Confirm memberships: Acupuncture Council of Ireland and Acupuncture Foundation Professional Association (both from his WhatClinic listing). Exact names he wants shown? Any qualifications to add (e.g. Lic.Ac., sports massage diploma)?
- [ ] A photo of Steve, ideally at work or in running gear. It replaces the "SC" monogram in About.
- [ ] A few lines of his own: how long he's been practising, whether he runs himself, any clubs or races he's involved with.
- [ ] Anything to say about who he sees most: runners, GAA, basketball, older people with aches?

**Reviews**
- [ ] Ask happy clients for Google reviews. The site has Leave a review and Read reviews buttons. Add new ones to `reviews` in the config word for word, with permission for the name.
- [ ] His WhatClinic review (Geraldine C., basketball, sports massage) could go on the site if we copy it exactly. It isn't used yet because I haven't seen the full text.

## Launch checklist

- [ ] All details above confirmed in `js/config.js`.
- [ ] Update the JSON-LD block in `index.html` to match (add `url`, and `openingHours` and `email` once known).
- [ ] Set `previewMode: false` and `conceptBanner: false`.
- [ ] Remove the `<meta name="robots" content="noindex, nofollow">` line from `index.html`.
- [ ] Domain (e.g. runningrepairs.ie): connect it to GitHub Pages and add a `CNAME` file.
- [ ] If the site moves to its own domain, update `og:url` and `og:image` in `index.html` to the new address.
- [ ] If a booking form endpoint is used (`formEndpoint`), add a short privacy note, since it then stores names and numbers.
- [ ] Add the website link to his Google Business Profile.
- [ ] Test every Book button, WhatsApp and text on a real phone.
- [ ] Rebuild the one-file preview if needed: `node tools/build-preview.js`.
