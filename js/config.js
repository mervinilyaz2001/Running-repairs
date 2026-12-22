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

  /* Steve's full name is on his WhatClinic and Acupuncture Council of
     Ireland listings. His one Google review calls him "Steve".          */
  practitioner: "Steve Coughlan",
  firstName: "Steve",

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

  /* Golden Pages lists stevecoughlan123@gmail.com and a Facebook page
     (facebook.com/runningrepairs.ie). Neither is confirmed, so both stay
     hidden. CONFIRM, then paste them in.                                  */
  email: "",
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
     From his directory listings: acupuncture, electro-acupuncture and
     auricular (ear) acupuncture on WhatClinic; injury and sports massage on
     LocallyIrish and in his WhatClinic review.
     price and duration are hidden while empty. CONFIRM all of them.        */
  treatments: [
    {
      id: "acupuncture",
      name: "Acupuncture",
      tag: "Needles",
      line: "Fine, sterile, single-use needles at chosen points, for pain, tightness and recovery.",
      duration: "",
      price: ""
    },
    {
      id: "massage",
      name: "Sports & Injury Massage",
      tag: "Hands-on",
      line: "Firm, focused work on calves, hamstrings, quads and backs, before a race, after one, or when something's tight or sore.",
      duration: "",
      price: ""
    },
    {
      id: "electro",
      name: "Electro-Acupuncture",
      tag: "Needles + pulse",
      line: "Acupuncture with a gentle electrical pulse through the needles. A steady tingle, not a shock.",
      duration: "",
      price: ""
    },
    {
      id: "ear",
      name: "Ear Acupuncture",
      tag: "Auricular",
      line: "Tiny needles placed in the outer ear, often used to switch off and wind down.",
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
