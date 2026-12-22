# Running Repairs website

Concept website for **Running Repairs**: acupuncture and sports and injury massage with Steve Coughlan at 6 Summerfield Close, Blanchardstown, Dublin 15. The business has a Google profile (5.0, one review) but no website.

**Idea:** a floodlit running track at night. In the hero a runner comes in limping on a sore knee under a floodlight, eases into a careful jog and builds back to a smooth, steady stride, while a scan line runs down the picture. Once he's running well, the common runner problem areas (knee, shin, Achilles, hamstring, lower back) light up in turn. The rest of the page carries the theme: race bibs with safety pins, a repair ticket, kinesio-tape strips, track lanes and a finish line. Booking takes about thirty seconds and arrives with Steve as a WhatsApp or text message.

The research behind it, with sources, is in [`docs/research.md`](docs/research.md). Questions for Steve and the launch checklist are in [`TODO.md`](TODO.md).

## What's in it

```
index.html               the page
css/styles.css           all styles (no frameworks)
js/config.js             THE ONLY FILE TO EDIT: contact details, treatments, days, reviews, switches
js/main.js               runner animation, checklist, body map, race planner, booking sheet
assets/favicon.svg       logo mark
assets/og-image.jpg      share image for WhatsApp, Facebook and so on
tools/build-preview.js   bundles everything into one file: preview/running-repairs-preview.html
```

The site is plain HTML, CSS and JavaScript with no build step. Open `index.html` through any web server, or push it to GitHub Pages. Node is only needed to rebuild the one-file preview:

```
node tools/build-preview.js
```

## Page, top to bottom

1. **Hero:** "Keep running. Leave the repairs to Steve." An animated runner on a floodlit track: he starts out limping with the knee lit, works up from a careful jog to good running form over about thirteen seconds, then the five common problem areas are highlighted in turn. A race bib reads "Sore, stiff or injured? Text Steve" with his number. Google rating and Acupuncture Council of Ireland membership underneath.
2. **Marquee** of treatments on a tilted orange band, like a finish banner.
3. **Sound familiar?** Seven tick-boxes ("My knee aches on the stairs after a long run"…). Each one ticked is written onto a repair ticket, which gets a "Ready to book" stamp and books with those notes already filled in.
4. **Treatments:** Acupuncture, Sports & Injury Massage, Electro-Acupuncture and Ear Acupuncture, from his directory listings. Prices and durations appear automatically once they're added to the config.
5. **Where does it hurt?** A body map of a runner with nine areas, from neck and shoulders down to heel and arch. Each shows what it often is, why runners get it, how Steve can help, what's worth trying first, and when to see a GP instead. "Book about this" carries the area into the booking.
6. **Your first visit:** six steps on race bibs, from first text to back on the road.
7. **Race planner:** pick a race date and distance (5k, 10k, half, marathon) and get a rough plan: when to get anything sore looked at, last deep massage, light flush-out, race day and a recovery session.
8. **About Steve**, with his memberships and his Google review, word for word.
9. **Google rating** with Leave a review and Read reviews.
10. **FAQ:** does it hurt, single-use needles, what to wear, GP referral, massage or acupuncture, how many sessions, can I keep running, health insurance.
11. **Find us:** address, hours ("By appointment" until confirmed), map and directions.
12. **Book:** one card per treatment plus "Not sure yet", and call, WhatsApp and text links.

A floating WhatsApp and Book button appears once you scroll past the hero.

## Booking

Every "Book" button opens a three-step sheet: treatment, day and time of day, then name and mobile. It writes a message like this and opens WhatsApp or text with it ready to send:

```
Hi Steve, I'd like to book a session at Running Repairs.

Treatment: Sports & Injury Massage
Day: Sat 19 Dec
Time: Evening
Name: …
Mobile: …
About: Knee sore on stairs after long runs

(Sent from the Running Repairs website)
```

While `previewMode` is on in `js/config.js`, the sheet shows the message instead of sending it, so nobody texts Steve from the concept. Two other options are in the config: `bookingUrl` (if he uses an online diary, every Book button goes there instead) and `formEndpoint` (a free Web3Forms or Formspree form that emails the request to him).

## Editing

Everything about the business is in `js/config.js`. Anything left empty is hidden, so the page never shows a dead link or a made-up detail:

- **Contact:** phone, WhatsApp, email, Facebook, Instagram
- **Location:** street (with a switch to hide it), area, Eircode, map place ID, parking note
- **Hours:** shown in Find us. Empty means "By appointment".
- **Booking days:** which weekdays appear in the booking sheet, and how far ahead
- **Treatments:** name, short tag, one-line description, duration and price
- **Memberships:** shown in the hero and in About
- **Reviews:** copied word for word from Google

The business details for Google are in the JSON-LD block in the `<head>` of `index.html`; keep it in step with the config.

## Before launch

See [`TODO.md`](TODO.md). In short: confirm the details with Steve, set `previewMode` and `conceptBanner` to `false`, remove the `noindex` line from `index.html`, and connect the domain.

## Notes

- Fonts (Archivo and Figtree) load from Google Fonts. The map is a Google Maps embed.
- Reduced motion is respected: the runner is shown still, mid-stride, the marquee stops and nothing slides in.
- Works without JavaScript as a readable page with tap-to-call links; the interactive parts need it.
- Acupuncture and massage are presented as complementary therapies throughout, with GP red flags on every body-map area and no promises of cures.
