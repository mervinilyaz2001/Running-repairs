# Running Repairs website

Concept website for **Running Repairs**: acupuncture and massage *for health, sports, pain relief and wellbeing* with Stephen (Steve) Coughlan at 6 Summerfield Close, Blanchardstown, Dublin 15. The business has a Google profile (5.0, one review) but no website.

**Idea (second version, after Steve's feedback):** "running repairs" in the everyday sense, the small, regular fixes that keep you going, for body and mind, for runners and non-runners alike. The look is calm and warm: cream, sand, sage, deep forest green and a terracotta accent, with Fraunces serif headings. In the hero a simple figure stands bent over with a hand on a sore lower back, slowly straightens, stretches tall and settles into calm, easy breathing, while Health, Sports, Pain relief and Wellbeing light up in turn. A contact card styled after his business card says "Not sure what you need? Text Steve". Booking takes about thirty seconds and arrives with Steve as a WhatsApp or text message.

The research behind it, with sources, is in [`docs/research.md`](docs/research.md). Questions for Steve and the launch checklist are in [`TODO.md`](TODO.md).

## What's in it

```
index.html               the page
css/styles.css           all styles (no frameworks)
js/config.js             THE ONLY FILE TO EDIT: contact details, treatments, days, reviews, switches
js/main.js               hero figure animation, checklist, body map, race planner, booking sheet
assets/favicon.svg       logo mark
assets/og-image.jpg      share image for WhatsApp, Facebook and so on
tools/build-preview.js   bundles everything into one file: preview/running-repairs-preview.html
```

The site is plain HTML, CSS and JavaScript with no build step. Open `index.html` through any web server, or push it to GitHub Pages. Node is only needed to rebuild the one-file preview:

```
node tools/build-preview.js
```

## Page, top to bottom

1. **Hero:** "Running repairs for body and mind". The animated figure goes from stiff and sore to stretching and breathing easily over about thirteen seconds, then keeps a gentle loop of stretches while the four pillars (Health, Sports, Pain relief, Wellbeing) light up in turn. Google rating and Acupuncture Council of Ireland membership underneath.
2. **Marquee** of his services and the four pillars, slow and calm.
3. **Whole health:** "Not just for runners. Running repairs for everyone." What running repairs means, and a card for each pillar with the treatments that suit it.
4. **Sound familiar?** Eight tick-boxes (stiff from the desk, stress, sleep, aches that hang around, an old injury, sport, moving more freely, looking and feeling refreshed). Each one ticked is written onto a repair ticket, which gets a "Ready to book" stamp and books with those notes already filled in.
5. **Treatments:** Acupuncture (with electro and ear acupuncture as options) and Massage as the two main cards, then "Other services include:" Facial Renewal Acupuncture, Somatics Exercises, Bowen Technique and Muscle Activation, each with the wording from his business card. Prices and durations appear automatically once they're added to the config.
6. **Where do you feel it?** A body map with eight areas, from head and jaw down to heel and foot. Each shows what it often is, what it's often linked to, how Steve can help, what's worth trying first, and when to see a GP instead. "Book about this" carries the area into the booking.
7. **Your first visit:** six steps, from first text to feeling better.
8. **For runners:** the race planner. Pick a race date and distance (5k, 10k, half, marathon) and get a rough plan: when to get anything sore looked at, last deep massage, light flush-out, race day and a recovery session.
9. **About Steve**, with his memberships and his Google review, word for word.
10. **Google rating** with Leave a review and Read reviews.
11. **FAQ:** do I have to be a runner, does it hurt, single-use needles, facial renewal acupuncture, Somatics/Bowen/muscle activation, what to wear, GP referral, which treatment, how many sessions, health insurance.
12. **Find us:** address, hours ("By appointment" until confirmed), phone, email, map and directions.
13. **Book:** "Your next Running Repairs appointment" (the line on the back of his card), one card per treatment plus "Not sure yet", and call, WhatsApp, text and email links.

A floating WhatsApp and Book button appears once you scroll past the hero.

## Booking

Every "Book" button opens a three-step sheet: treatment, day and time of day, then name and mobile. It writes a message like this and opens WhatsApp or text with it ready to send:

```
Hi Steve, I'd like to book a session at Running Repairs.

Treatment: Bowen Technique
Day: Tue 5 Jan
Time: Evening
Name: …
Mobile: …
About: Stiff back, neck or shoulders (desk / driving)

(Sent from the Running Repairs website)
```

While `previewMode` is on in `js/config.js`, the sheet shows the message instead of sending it, so nobody texts Steve from the concept. Two other options are in the config: `bookingUrl` (if he uses an online diary, every Book button goes there instead) and `formEndpoint` (a free Web3Forms or Formspree form that emails the request to him).

## Editing

Everything about the business is in `js/config.js`. Anything left empty is hidden, so the page never shows a dead link or a made-up detail:

- **Contact:** phone, WhatsApp, email, Facebook, Instagram
- **Location:** street (with a switch to hide it), area, Eircode, map place ID, parking note
- **Hours:** shown in Find us. Empty means "By appointment".
- **Booking days:** which weekdays appear in the booking sheet, and how far ahead
- **Treatments:** name, group (`main` or `other`), his card's wording, one-line description, options, duration and price
- **Memberships:** shown in the hero and in About
- **Reviews:** copied word for word from Google

The business details for Google are in the JSON-LD block in the `<head>` of `index.html`; keep it in step with the config.

## Before launch

See [`TODO.md`](TODO.md). In short: confirm the details with Steve, set `previewMode` and `conceptBanner` to `false`, remove the `noindex` line from `index.html`, and connect the domain.

## Notes

- Fonts (Fraunces and Figtree) load from Google Fonts. The map is a Google Maps embed.
- Reduced motion is respected: the figure is shown still, standing tall, the marquee stops and nothing slides in.
- The logo mark keeps its shape from the first version, recoloured terracotta to suit the calmer palette.
- Works without JavaScript as a readable page with tap-to-call links; the interactive parts need it.
- All the therapies are presented as complementary therapies throughout, with GP red flags on every body-map area and no promises of cures.
