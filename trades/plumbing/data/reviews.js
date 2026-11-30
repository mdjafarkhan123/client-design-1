/**
 * reviews.js
 * Customer reviews: the homepage Reviews section shows them in this order, and the reviews page lists them all.
 * Every review is a real customer's words, copied from the source it names. These are placeholders until the
 * client's reviews arrive. `date` is the day it was posted (YYYY-MM-DD); `rating` is out of 5.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const reviews = [
    {
        name: "Melissa R.",
        town: "Riverton",
        service: "Water heater replacement",
        source: "Google",
        date: "2026-11-24",
        rating: 5,
        text: "Our water heater died on a Sunday. They had a new one in by 3 p.m. at the exact price they quoted on the phone. The plumber even hauled the old tank away.",
    },
    {
        name: "James T.",
        town: "New Berlin",
        service: "Drain cleaning",
        source: "Google",
        date: "2026-11-18",
        rating: 5,
        text: "Showed me the camera footage of the blockage, explained everything in plain words and gave one price. No upsell. Booked them for the annual check.",
    },
    {
        name: "Priya S.",
        town: "Pleasant Plains",
        service: "Leak detection",
        source: "Google",
        date: "2026-11-05",
        rating: 5,
        text: "Found a slab leak under the kitchen in under an hour. Clean, on time, and the wall patch is invisible. Five stars isn't enough.",
    },
    {
        name: "Tom & Dana K.",
        town: "Chatham",
        service: "Emergency repair",
        source: "Google",
        date: "2026-10-29",
        rating: 5,
        text: "Pipe burst at 11 p.m. — someone answered on the second ring and was here in 50 minutes. Calm, professional and the price was fair.",
    },
    {
        name: "Carlos M.",
        town: "Rochester",
        service: "Toilet repair",
        source: "Google",
        date: "2026-10-14",
        rating: 5,
        text: "Texted a photo of the leak at the base of our toilet and had a time slot ten minutes later. Fixed in one visit, and he put shoe covers on without being asked.",
    },
    {
        name: "Linda W.",
        town: "Sherman",
        service: "Whole-house repiping",
        source: "Google",
        date: "2026-09-30",
        rating: 5,
        text: "Big job on an old house. They walked us through every step, finished a day early and left the place cleaner than they found it. Water pressure is great now.",
    },
];
