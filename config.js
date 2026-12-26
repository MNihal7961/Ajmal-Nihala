window.INVITE = {
  groom: "Ajmal",
  bride: "Nihala",
  start: "2027-01-02T11:00:00+05:30",
  end: "2027-01-02T15:00:00+05:30",
  timeZone: "Asia/Kolkata",

  venue: {
    name: "K Hills",
    place: "Feroke, Kozhikode",
    mapUrl:
      "https://www.google.com/maps/place/khills+ramanattukara/data=!4m2!3m1!1s0x3ba65b82f4016c25:0x80fd2bf78f6e836e?sa=X&ved=1t:242&ictx=111&cshid=1798312312104359",
  },

  envelope: {
    subtitle: "You are cordially invited",
    hint: "Click envelope to open",
  },

  photo: {
    src: "assets/couple.jpg",
    alt: "A bouquet of daisies held by two hands",
  },

  message: [
    "With the blessings of the Almighty and the love of our families, we are delighted to invite you to celebrate the beginning of our beautiful journey together as we unite in marriage.",
    "As we begin a new chapter filled with love, trust and togetherness, it would mean a lot to us to have you by our side on this special day.",
    "Your presence and blessings will be the most precious gift to us as we start our journey together. We look forward to celebrating with you.",
  ],

  families: [
    {
      name: "Ajmal",
      parents: ["S/O Mr. Basheer", "& Mrs. Fasila"],
      address: ["Ajmal Mahal", "Arakkinar"],
    },
    {
      name: "Nihala",
      parents: ["D/O Mr. NA", "& Mrs. NA"],
      address: ["NA House", "Kozhikode"],
    },
  ],

  footer: {
    label: "With Love and Blessings,",
    /* one entry per group, shown top to bottom */
    hosts: [
      { names: ["Mr. Basheer", "&", "Mrs. Fasila"], note: "(Parents of the Groom)" },
      { names: ["Afi", "&", "Fella"], note: "(Family of the Groom)" },
    ],
    blessing: [
      "We request the honor of your presence",
      "to bless this sacred union.",
    ],
  },

  /* Optional dress-code swatches; [] hides the section.
     e.g. [{ name: "Burgundy", color: "#6b1f2e" }, { name: "Ivory", color: "#f7f3e8" }] */
  dressCode: [],

  music: "assets/audio.mp3" /* "" for no music */,
};
