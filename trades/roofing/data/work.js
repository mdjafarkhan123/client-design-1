/**
 * work.js
 * Finished jobs: the homepage Our work section and the work page. Photos are images/work/<name>.jpg, videos are
 * files in videos/. Every photo and video is the client's own job; these are placeholders until theirs arrive.
 * Leave a list empty and its part of the section is not shown; with no photos and no videos the section is hidden.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

// The large tile: one real job photographed before and after from the same spot. null shows the first job photo
// in its place.
export const beforeAfter = {
    before: "work/before",
    after: "work/after",
    beforeAlt: "A rusted, leaking water heater in a dark basement, water pooled on the floor around it",
    afterAlt: "The same basement wall, now clean and white, with a new tankless water heater and copper pipes",
};

// A featured job's facts, shown beside the before/after photos in place of the photo grid. null shows the grid.
// Every row in `facts` is optional; `quote` comes from the customer's real review.
// Example: { tag: "Water heater · Riverton", title: "Leaking 50-gallon tank swapped for a tankless heater in one day",
//   facts: [{ label: "Time on site", value: "5 hours" }, { label: "Price", value: "$3,450 — quoted before work" },
//   { label: "Warranty", value: "12 yrs parts · 1 yr labor" }],
//   quote: "Endless hot water and they left the room cleaner than they found it.", by: "Melissa R." }
export const featuredJob = null;

// Job photos beside the large tile (the first four show on the homepage). `label` is optional: "service · town".
// `services` lists the slugs (services.js) of the job: a service page shows its jobs first, then the others.
// `towns` lists the slugs (areas.js) of the town it was in: a town page shows its jobs first, then the others.
// The work page (/our-work/) shows every job as a card: the first service and town name it, then `title`,
// `problem`, `fix`, `time` and `price` (each optional). `before` (optional) is the same spot before the job: the
// card becomes a before/after slider. Jobs with a before photo show first. Prices and times are placeholders the
// client must confirm.
export const jobPhotos = [
    {
        photo: "work/water-heater-chatham",
        label: "Water heater · Chatham",
        towns: ["chatham"],
        services: ["water-heaters"],
        alt: "A plumber kneeling beside a new white water heater as he tightens a copper pipe fitting",
        before: "work/water-heater-chatham-before",
        beforeAlt: "The rusted, dented base of an old water heater tank in a damp basement",
        title: "Rusted 40-gallon tank replaced the same day",
        problem: "Tank leaking at the base, no hot water.",
        fix: "New 50-gallon gas heater, expansion tank, permit.",
        time: "4 hrs",
        price: "$1,890",
    },
    {
        photo: "work/faucet-riverton",
        label: "Faucet install · Riverton",
        towns: ["riverton"],
        services: ["toilets-faucets"],
        alt: "A plumber fitting a new chrome faucet on a marble bathroom vanity",
        title: "Dripping vanity faucet swapped for a new one",
        problem: "Old faucet dripping and the shut-off stuck open.",
        fix: "New faucet and two new shut-off valves.",
        time: "75 min",
        price: "$345",
    },
    {
        photo: "work/sewer-new-berlin",
        label: "Sewer line · New Berlin",
        towns: ["new-berlin"],
        services: ["sewer-lines"],
        alt: "A plumber feeding a sewer camera cable into a cleanout in a front-yard flower bed",
        before: "work/sewer-new-berlin-before",
        beforeAlt: "A basement floor under dirty water that came up through the floor drain",
        title: "Root-filled sewer line lined, no digging",
        problem: "Basement floor drain overflowing.",
        fix: "Roots cut, pipe lined from the cleanout.",
        time: "1 day",
        price: "$4,950",
    },
    {
        photo: "work/leak-detection",
        label: "",
        towns: ["leland-grove"],
        services: ["leak-detection"],
        alt: "A plumber scanning a hallway wall for a hidden leak with a thermal camera",
        title: "Hidden leak behind a hallway wall found",
        problem: "Water bill up $80 and a damp baseboard.",
        fix: "Thermal scan found it; one small opening to fix.",
        time: "40 min",
        price: "$249",
    },
    {
        photo: "work/tankless-riverton",
        label: "Tankless install · Riverton",
        towns: ["riverton"],
        services: ["water-heaters"],
        alt: "A plumber fitting a new wall-mounted tankless water heater in a utility room",
        title: "Tankless heater fitted in a utility room",
        problem: "Hot water ran out after one shower.",
        fix: "Wall-hung tankless heater, new gas line and venting.",
        time: "6 hrs",
        price: "$3,200",
    },
    {
        photo: "work/tank-repair-new-berlin",
        label: "Tank repair · New Berlin",
        towns: ["new-berlin"],
        services: ["water-heaters"],
        alt: "A plumber with a torch checking the rusted valve of an old water heater",
        title: "Leaking relief valve replaced on a 6-year-old tank",
        problem: "Water pooling under the heater.",
        fix: "New relief valve and drain valve; tank flushed.",
        time: "90 min",
        price: "$289",
    },
    {
        photo: "work/repipe-new-berlin",
        towns: ["new-berlin"],
        services: ["repiping"],
        alt: "New white PEX water lines and red and blue shut-off valves along a basement wall",
        before: "work/repipe-new-berlin-before",
        beforeAlt: "Old corroded galvanized pipes and a water meter on a crumbling basement wall",
        title: "Whole-house repipe from galvanized to PEX",
        problem: "Brown water and low pressure on every tap.",
        fix: "New PEX lines and shut-offs; walls patched.",
        time: "3 days",
        price: "$7,400",
    },
    {
        photo: "work/drain-springfield",
        towns: ["springfield"],
        services: ["drain-cleaning"],
        alt: "Clear water running down a clean kitchen sink drain",
        before: "work/drain-springfield-before",
        beforeAlt: "A kitchen sink full of standing greasy water and dirty dishes",
        title: "Grease-blocked kitchen drain cleared",
        problem: "Sink backing up into the dishwasher.",
        fix: "Line jetted, then camera-checked to the main.",
        time: "90 min",
        price: "$289",
    },
];

// Short job videos: `file` is in videos/, `poster` the still shown before it plays. `story: true` marks a
// customer telling their own story. These clips are stand-ins made from the posters until real ones arrive.
// The work page shows them first, as cards: `services` and `towns` as for photos, `text` one line on what it shows,
// `kind` the short word in the card's footer and `length` on the poster.
export const jobVideos = [
    {
        file: "tankless-install.mp4",
        poster: "work/video-tankless",
        title: "Tankless heater install, start to finish",
        meta: "Time-lapse · 0:45",
        services: ["water-heaters"],
        towns: ["riverton"],
        text: "Old tank out, new tankless heater in, filmed as a time-lapse.",
        kind: "Time-lapse",
        length: "0:45",
    },
    {
        file: "sewer-camera.mp4",
        poster: "work/video-sewer-camera",
        title: "Inside a sewer line: what roots look like",
        meta: "Camera inspection · 1:12",
        services: ["sewer-lines"],
        towns: ["chatham"],
        text: "Our camera inside a root-blocked line, before we cleared it.",
        kind: "Camera",
        length: "1:12",
    },
    {
        file: "customer-story.mp4",
        poster: "work/video-customer-story",
        title: "“They saved our hardwood floors”",
        meta: "Customer story · 0:58",
        story: true,
        services: ["leak-detection"],
        towns: ["springfield"],
        text: "Dana tells how we found a slab leak before it reached her floors.",
        kind: "Story",
        length: "0:58",
    },
    {
        file: "burst-pipe.mp4",
        poster: "work/video-burst-pipe",
        title: "Burst pipe at 11 p.m., fixed in 50 minutes",
        meta: "Emergency call · 0:38",
        services: ["emergency-plumbing"],
        towns: ["sherman"],
        text: "A night call, filmed from arrival to water back on.",
        kind: "Night call",
        length: "0:38",
    },
];
