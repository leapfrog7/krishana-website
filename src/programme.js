// Public copy shared by the website and the downloadable press kit.
export const biography = [
  "Krishana is a Hindustani classical bansuri artist. He plays a transverse flute made from a single length of bamboo. With one breath and a gradual lift of the fingers, he can carry a note into the next without a break in the sound.",
  "Listen to the opening of a raga. A phrase returns a little higher, a pause lasts a little longer, and the ear begins to recognise the shape of the melody. This unhurried opening is called the alap.",
  "When the tabla enters, the flute has a rhythmic cycle to play against. A phrase can stretch across several beats and still arrive at the first beat of the next cycle in time with the drums.",
];

export const formats = [
  {
    label: "Recital",
    name: "Classical recital",
    description:
      "A seated concert that gives a raga room to unfold, from the first unaccompanied notes to the interplay of bansuri and tabla.",
    prompt:
      "Share the hall capacity, preferred start time and length of the recital.",
    action: "Enquire about a recital",
  },
  {
    label: "Festival",
    name: "Festival set",
    description:
      "A focused selection for a shared stage. The opening and closing pieces can be planned around the other artists on the programme.",
    prompt:
      "Include the running order, set length and time available for a soundcheck.",
    action: "Enquire about a festival set",
  },
  {
    label: "Baithak",
    name: "Private baithak",
    description:
      "An intimate gathering in a home or small room, with listeners seated close enough to hear the breath behind each phrase.",
    prompt: "Describe the room, the occasion and how many guests you expect.",
    action: "Enquire about a baithak",
  },
];

export const bookingQuestions = [
  [
    "Can I enquire before the date is fixed?",
    "Yes. Leave the date blank and mention a month or a few possible dates in your message. An enquiry does not reserve a date.",
  ],
  [
    "What should I include for a fee estimate?",
    "Include the city, occasion, audience size and approximate playing time. Mention any travel arrangements and whether the venue provides sound equipment.",
  ],
  [
    "What does the venue need to provide?",
    "Describe the seating, stage space and sound system, and let us know who handles sound on the day. Confirm the musicians, microphone needs and soundcheck with the artist before finalising the setup.",
  ],
  [
    "Can we discuss the programme first?",
    "Select Consultation in the enquiry form. Describe your audience, the occasion and any music you have in mind. You can use the same option for an online conversation.",
  ],
  [
    "How do I confirm a booking?",
    "This preview only prepares drafts. Once direct contact is available, agree on the date, programme, fee and travel arrangements with the artist and request written confirmation.",
  ],
];

// Only add confirmed, public appearances. The repository and bundle are public.
export const concerts = [];

export function upcomingConcerts(list, now = Date.now()) {
  return list
    .filter(
      (event) =>
        event.confirmed === true &&
        event.venue &&
        event.city &&
        Date.parse(event.startsAt) >= now,
    )
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

// Replace each sample with an approved recording, then remove that item's demo flag.
export const tracks = [
  {
    id: 1,
    title: "Evening recital",
    description: "Bansuri & tabla",
    src: "assets/sample-1.mp4",
    demo: true,
  },
  {
    id: 2,
    title: "A quiet alap",
    description: "Solo bansuri",
    src: "assets/sample-2.mp4",
    demo: true,
  },
  {
    id: 3,
    title: "Morning melody",
    description: "Chamber session",
    src: "assets/sample-3.mp4",
    demo: true,
  },
];

// Only public, artist-approved destinations belong here. Empty fields use local previews.
const contacts = {
  whatsAppDigits: "",
  email: "",
  instagramUrl: "",
  youtubeUrl: "",
};

export function channelUrl(channel, message, details = contacts) {
  switch (channel) {
    case "WhatsApp":
      return (
        /^[1-9]\d{6,14}$/.test(details.whatsAppDigits) &&
        "https://wa.me/" +
          details.whatsAppDigits +
          "?text=" +
          encodeURIComponent(message)
      );
    case "Email":
      return (
        /^[^\s?&@]+@[^\s?&@]+$/.test(details.email) &&
        "mailto:" +
          details.email +
          "?subject=Enquiry%20for%20Krishana&body=" +
          encodeURIComponent(message)
      );
    case "Instagram":
      return (
        details.instagramUrl.startsWith("https://") && details.instagramUrl
      );
    case "YouTube":
      return details.youtubeUrl.startsWith("https://") && details.youtubeUrl;
  }
}
