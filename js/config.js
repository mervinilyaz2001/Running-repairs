/* ==========================================================================
   RUNNING REPAIRS: SITE SETTINGS
   This is the only file that needs editing before launch.
   Anything left empty ("") is hidden on the site automatically, so the
   page never shows a dead button or a made-up detail.

   Where each detail came from is in docs/research.md. Anything marked
   CONFIRM still needs checking with Steve before the site goes live.
   ========================================================================== */

window.SITE = {
  name: "Running Repairs",

  /* His business card says "Stephen Coughlan"; he goes by Steve (his
     email, his Google review). The full name is used where it reads as a
     title, "Steve" everywhere else. CONFIRM he's happy with both.       */
  practitioner: "Stephen Coughlan",
  firstName: "Steve",

  /* The line under the name on his business card */
  tagline: "for Health, Sports, Pain Relief & Wellbeing",

  /* Concept preview: shows the "not live yet" bar, and the booking sheet
     shows the message it would send instead of opening WhatsApp / text.
     Set both to false at launch. */
  previewMode: true,
  conceptBanner: true,

  /* ---- Contact --------------------------------------------------------------
     The phone number is on his Google profile and every directory listing.
     CONFIRM it's on WhatsApp. If not, set whatsapp to "" and the WhatsApp
     buttons disappear (call and text stay).                               */
  phoneDisplay: "086 316 6677",
  phoneIntl: "+353863166677",
  whatsapp: "353863166677",            // CONFIRM
  sms: true,                           // offer "send by text" in the booking sheet

  /* The email is from his business card (December 2026). Golden Pages
     also lists a Facebook page (facebook.com/runningrepairs.ie), which
     isn't confirmed, so it stays hidden. CONFIRM, then paste it in.      */
  email: "stevecoughlan123@icloud.com",
  facebook: "",
  instagram: "",

  /* ---- Location -------------------------------------------------------------
     The full address is public on his Google profile. CONFIRM he's happy
     for it to be on the website too. Set showStreet to false to show only
     "Blanchardstown, Dublin 15" and give directions when people book.     */
  street: "6 Summerfield Close",
  area: "Blanchardstown",
  district: "Dublin 15",
  eircode: "D15 PC2X",
  showStreet: true,
  placeId: "ChIJi6WQkVMNZ0gRwdb28fkh8Mw",
  lat: 53.386792,
  lng: -6.3858114,

  /* Parking or access notes for "Find us". Leave "" to hide.  CONFIRM    */
  parking: "",

  /* ---- Hours ----------------------------------------------------------------
     Not on Google. WhatClinic lists Monday and Wednesday evenings
     (7:15pm to 10:30pm); Golden Pages says six days a week. Until Steve
     confirms, the site says "By appointment".
     Example: { "Mon & Wed": "7:15pm to 10:30pm", "Sat": "10am to 2pm" }   */
  hours: {},

  /* Days offered in the booking sheet (0 = Sunday ... 6 = Saturday). CONFIRM */
  openDays: [1, 2, 3, 4, 5, 6],
  daysAhead: 21,
  timesOfDay: ["Morning", "Afternoon", "Evening"],

  /* ---- Booking -------------------------------------------------------------
     bookingUrl: if Steve uses an online diary (Fresha, Setmore, Calendly),
       paste its link and every "Book" button goes straight there.
     formEndpoint + formAccessKey: a free Web3Forms or Formspree endpoint.
       With one, the booking sheet sends the request directly. Without one,
       it opens WhatsApp / text with the request typed out.               */
  bookingUrl: "",
  formEndpoint: "",
  formAccessKey: "",

  /* ---- Google ---------------------------------------------------------------
     From his Google profile (checked December 2026). Update as reviews come in. */
  googleRating: "5.0",
  googleReviewCount: 1,

  /* ---- Memberships -----------------------------------------------------------
     His WhatClinic listing says he's a member of both. CONFIRM, and check
     the exact names he wants shown. Set show to false to hide one.         */
  memberships: [
    { name: "Acupuncture Council of Ireland", short: "ACI member", show: true },
    { name: "Acupuncture Foundation Professional Association", short: "AFPA member", show: true }
  ],

  /* ---- Treatments ---------------------------------------------------------------
     From his business card: "Acupuncture & Massage", then on the back,
     "Other services include:" facial renewal acupuncture, Somatics
     exercises, the Bowen technique and muscle activation (Be-Activated).
     "card" is his own wording from the card, shown word for word.
     Electro and ear acupuncture are from his WhatClinic listing.
     group "main" = the two big cards; "other" = "Other services include".
     price and duration are hidden while empty. CONFIRM all of them.        */
  treatments: [
    {
      id: "acupuncture",
      group: "main",
      name: "Acupuncture",
      tag: "Needles",
      line: "Fine, sterile, single-use needles at chosen points, for pain, tension, recovery and general wellbeing.",
      options: ["Electro-acupuncture", "Ear acupuncture"],
      duration: "",
      price: ""
    },
    {
      id: "massage",
      group: "main",
      name: "Massage",
      tag: "Hands-on",
      line: "Sports and injury massage for tight, sore and overworked muscles, or a steadier session to ease tension and unwind.",
      duration: "",
      price: ""
    },
    {
      id: "facial",
      group: "other",
      name: "Facial Renewal Acupuncture",
      card: "for whole health and beauty",
      line: "Very fine needles placed on the face and body, in a calm, unhurried session.",
      duration: "",
      price: ""
    },
    {
      id: "somatics",
      group: "other",
      name: "Somatics Exercises",
      card: "to regain free movement and de-stress",
      line: "Slow, gentle movements Steve takes you through, simple enough to keep doing at home.",
      duration: "",
      price: ""
    },
    {
      id: "bowen",
      group: "other",
      name: "Bowen Technique",
      card: "to release body fascia",
      line: "A light-touch, hands-on therapy: gentle rolling moves over muscle and soft tissue, with short pauses in between.",
      duration: "",
      price: ""
    },
    {
      id: "activation",
      group: "other",
      name: "Muscle Activation",
      card: "Be-Activated technique",
      line: "A hands-on technique that aims to \u2018switch on\u2019 muscles that aren't firing as they should.",
      duration: "",
      price: ""
    }
  ],

  /* ---- Reviews ------------------------------------------------------------------
     Word for word from Google. Never write or edit review text. Add more
     as { text, name, source } when they come in.                         */
  reviews: [
    {
      text: "My son attended Running Repairs with knee pains. He is back running again thanks to Steve. Would highly recommend him.",
      name: "Geraldine C.",
      source: "Google review"
    }
  ]
};
