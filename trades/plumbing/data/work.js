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
export const jobPhotos = [
    {
        photo: "work/water-heater-chatham",
        label: "Water heater · Chatham",
        towns: ["chatham"],
        services: ["water-heaters"],
        alt: "A plumber kneeling beside a new white water heater as he tightens a copper pipe fitting",
    },
    {
        photo: "work/faucet-riverton",
        label: "Faucet install · Riverton",
        towns: ["riverton"],
        alt: "A plumber fitting a new chrome faucet on a marble bathroom vanity",
    },
    {
        photo: "work/sewer-new-berlin",
        label: "Sewer line · New Berlin",
        towns: ["new-berlin"],
        alt: "A plumber feeding a sewer camera cable into a cleanout in a front-yard flower bed",
    },
    {
        photo: "work/leak-detection",
        label: "",
        alt: "A plumber scanning a hallway wall for a hidden leak with a thermal camera",
    },
    {
        photo: "work/tankless-riverton",
        label: "Tankless install · Riverton",
        towns: ["riverton"],
        services: ["water-heaters"],
        alt: "A plumber fitting a new wall-mounted tankless water heater in a utility room",
    },
    {
        photo: "work/tank-repair-new-berlin",
        label: "Tank repair · New Berlin",
        towns: ["new-berlin"],
        services: ["water-heaters"],
        alt: "A plumber with a torch checking the rusted valve of an old water heater",
    },
];

// Short job videos: `file` is in videos/, `poster` the still shown before it plays. `story: true` marks a
// customer telling their own story. These clips are stand-ins made from the posters until real ones arrive.
export const jobVideos = [
    {
        file: "tankless-install.mp4",
        poster: "work/video-tankless",
        title: "Tankless heater install, start to finish",
        meta: "Time-lapse · 0:45",
    },
    {
        file: "sewer-camera.mp4",
        poster: "work/video-sewer-camera",
        title: "Inside a sewer line: what roots look like",
        meta: "Camera inspection · 1:12",
    },
    {
        file: "customer-story.mp4",
        poster: "work/video-customer-story",
        title: "“They saved our hardwood floors”",
        meta: "Customer story · 0:58",
        story: true,
    },
    {
        file: "burst-pipe.mp4",
        poster: "work/video-burst-pipe",
        title: "Burst pipe at 11 p.m., fixed in 50 minutes",
        meta: "Emergency call · 0:38",
    },
];
