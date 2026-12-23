# Running Repairs: research notes

Checked December 2026. Everything on the site comes from the sources below. Where they disagree or a detail isn't confirmed, the site leaves it out and it's listed in `TODO.md`.

## The business

| Detail | Value | Source |
|---|---|---|
| Name | Running Repairs | Google Business Profile, business card |
| Card line | "Acupuncture & Massage for Health, Sports, Pain Relief & Wellbeing" | Business card (December 2026) |
| Category | Acupuncture clinic, wellness centre | Google |
| Tagline | "Running repairs for health, sports, pain relief and well-being" | Google description (used in the footer) |
| Address | 6 Summerfield Close, Blanchardstown, Dublin 15, D15 PC2X | Google |
| Phone | 086 316 6677 (+353 86 316 6677) | Google, WhatClinic, Golden Pages, business card |
| Email | stevecoughlan123@icloud.com | Business card (December 2026) |
| Rating | 5.0 from 1 review | Google |
| Hours | Not listed | Google |
| Website | None | Google |
| Map | Place ID ChIJi6WQkVMNZ0gRwdb28fkh8Mw, 53.386792, -6.3858114 | Google Maps |

The Google profile has been claimed by the owner.

## The business card (December 2026)

Steve sent photos of both sides of his card after seeing the first concept. It's the most recent source, so it wins where it differs from the directories.

- **Front:** Running Repairs. Acupuncture & Massage, for Health, Sports, Pain Relief & Wellbeing. Stephen Coughlan. 086 316 66 77. 6 Summerfield Close, Blanchardstown, D15 PC2X. stevecoughlan123@icloud.com
- **Back:** "Your next Running Repairs appointment:" then "Other services include:"
  - Facial renewal acupuncture: "for whole health and beauty"
  - Somatics exercises: "to regain free movement and de-stress"
  - Bowen technique: "to release body fascia"
  - Muscle activation: "Be-Activated technique"

**His feedback on the first concept:** it was too focused on repairing runners. He treats lots of runners and running is one of his passions, and he chose the name with runners in mind, but he means "running repairs" in a wider whole-health sense: for health, sports, pain relief and wellbeing, for runners and non-runners alike. The second version is built around that.

## The practitioner

**Stephen "Steve" Coughlan.**

- WhatClinic lists the practice as "Stephen Coughlan - Running Repairs Acupuncture Practice".
- Golden Pages lists "Coughlan Stephen, 6 Summerfield Close" under the Acupuncture Council of Ireland.
- LinkedIn has "Running Repairs, Acupuncture and Complementary Care".
- His business card says "Stephen Coughlan"; his email and Google review say "Steve". The site uses "Stephen Coughlan" as his full name and "Steve" everywhere else.

## Directory listings

**WhatClinic**
- Member of the Acupuncture Foundation Professional Association (AFPA) and the Acupuncture Council of Ireland (ACI).
- Services: Acupuncturist Consultation, Auricular Acupuncture, Electro-Acupuncture.
- Hours: Monday and Wednesday, 19:15 to 22:30.
- One review (5.0) by Geraldine C. She mentions acupuncture and sports massage, says she plays basketball, and that it's good for strengthening and maintaining the body. Not quoted on the site because I only have a summary, not the exact words.
- https://www.whatclinic.com/acupuncture/ireland/county-dublin/blanchardstown/stephen-coughlan-running-repairs-acupuncture-practice

**Golden Pages**
- "Acupuncture and massage for sports, health, pain relief and well-being."
- Open six days.
- Email stevecoughlan123@gmail.com (his card now gives an icloud.com address, which the site uses) and facebook.com/runningrepairs.ie (unconfirmed, so hidden).
- https://www.goldenpages.ie/running-repairs-dublin/
- https://www.goldenpages.ie/acupuncture-council-of-ireland-dublin/27/

**LocallyIrish**
- Aimed at runners; injury massage and sports massage. No hours.
- https://locallyirish.ie/business/running-repairs

These directory pages couldn't be opened directly from the build environment; the details come from search results for each page.

## The one Google review (used word for word)

> "My son attended Running Repairs with knee pains. He is back running again thanks to Steve. Would highly recommend him."
> Geraldine C. (Google Local Guide), about five years ago.

## How the site uses this

- **Positioning:** "Running repairs for body and mind": acupuncture and massage for health, sports, pain relief and wellbeing, for runners and non-runners alike (his card and his feedback). Running has its own smaller section, "For runners".
- **Treatments:** acupuncture and massage as the two main ones (his card), with electro-acupuncture and ear (auricular) acupuncture as options under acupuncture (WhatClinic). "Other services include" lists the four from the back of his card, each with his own wording in quotes and a short, general description of what the therapy is.
- **Memberships:** ACI and AFPA, both from WhatClinic and both marked CONFIRM in the config.
- **Hours:** the sources disagree, so the site says "By appointment" until Steve confirms.
- **Prices:** none published anywhere, so none on the site.

## Health content

The "Where do you feel it?" body map and the FAQ describe common complaints in general terms (tension in the head and jaw, neck and shoulders, low back, hip, hamstring, knee, calf and Achilles, heel and arch) and what they're often linked to, for everyone rather than only runners. Each area lists when to see a GP instead, and the page says it isn't a diagnosis. All the therapies are described as complementary therapies that work alongside medical care, with no promise of a cure. Facial renewal acupuncture, Somatics, Bowen and Be-Activated muscle activation are described only in general terms, with his card's wording for what they're for; he should check those descriptions (see `TODO.md`).

The race planner timings (last deep massage 5 to 10 days out, a light session 2 to 3 days out, recovery 2 to 4 days after) are a common rule of thumb, labelled as a rough guide for Steve to adjust.
