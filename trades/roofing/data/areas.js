/**
 * areas.js
 * The towns the business serves: the header's Areas menu, the footer, the homepage's Service areas section and one
 * page per town (/areas/<slug>/). The first town is where the business is based.
 * `pin` puts the town on the Service areas map (images/home/service-map.jpg): `x` and `y` are the pin's centre in
 * percent of the map's width and height; `label` also shows the town's name beside it. The first town's pin is the
 * office (HQ). Phones show only the office pin (and, on a town page, that town's). Towns without `pin` are listed
 * but not on the map.
 *
 * `page` is the town page's own content. Every town needs its own `text`: pages that differ only in the town's
 * name read to Google as doorway pages. Copy every town page shares is in town-page.js.
 * - `driveMinutes`, `jobs`, `reviewCount`, `nearby`: the hero band and the local section (25, "140+", 41, 2).
 *   `reviewCount` is the Google reviews that name the town; leave it out and the band shows the overall rating.
 * - `neighbourhoods` and `zips`; `tripFee` and its `tripFeeTitle` (default "No extra trip fee"); `fixMost`.
 * - `plumber`: the plumber who covers the town; `photo` is a name under images/ ("areas/dave-miller").
 * - `photo`: the hero photo (default images/areas/hero.jpg); `photoAlt` describes it.
 * - `questions`: the town's FAQ; leave it out to show the site's questions (questions.js).
 * Reviews (reviews.js `town`) and jobs (work.js `towns`) are matched to the town by name and slug.
 * Every fact is a placeholder the client must confirm.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const areas = [
    {
        slug: "springfield",
        name: "Springfield",
        pin: { x: 49.3, y: 47.7 },
        page: {
            driveMinutes: 15,
            jobs: "6,200+",
            reviewCount: 812,
            nearby: 4,
            text: "Our shop is on Main St, so Springfield gets the shortest wait. Older homes near downtown still have cast-iron drains and clay sewer lines, and we carry the parts for them on every van.",
            neighbourhoods: ["Downtown", "Enos Park", "Washington Park", "Westchester", "Southern View"],
            zips: ["62701", "62702", "62703", "62704"],
            tripFee: "Springfield is home: there is never a trip fee.",
            fixMost: "Cast-iron drain clogs, sewer line repairs and water heater swaps.",
            plumber: { name: "Tom Becker", photo: "about/tom-becker", line: "Lead plumber · 16 years with us." },
        },
    },
    {
        slug: "chatham",
        name: "Chatham",
        pin: { x: 56.6, y: 86.2, label: true },
        page: {
            driveMinutes: 25,
            jobs: "140+",
            reviewCount: 41,
            nearby: 2,
            text: "Chatham mixes 1970s ranch homes, many still on their original galvanized pipes, with new builds south of Route 4. The water here is hard, so we check every water heater for scale.",
            neighbourhoods: ["Chatham Village", "Lake Victoria", "Breckenridge", "Walnut Hills", "Elm Haven"],
            zips: ["62629"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Water heaters worn by hard water, sump pumps and galvanized pipe swaps.",
            plumber: {
                name: "Dave Miller",
                photo: "areas/dave-miller",
                line: "Lives in Chatham · 9 years with us.",
                photoAlt: "Dave Miller, a smiling plumber in a green work shirt, standing in a Chatham driveway beside the company van",
            },
            photoAlt: "A quiet tree-lined street of family homes in Chatham",
            questions: [
                {
                    question: "How fast can you get to Chatham?",
                    answer: "Our shop in Springfield is about 25 minutes away, and a plumber is often already nearby. Most Chatham calls get a plumber the same day, and emergencies within the hour.",
                },
                {
                    question: "Do you charge extra to come out to Chatham?",
                    answer: "No. Chatham pays the same flat prices as Springfield, with no trip fee. You get the price before any work starts.",
                },
                {
                    question: "Do you work in the new builds south of Route 4?",
                    answer: "Yes. We install and repair PEX, water softeners and tankless heaters in the newer homes, and we can work alongside your builder's warranty.",
                },
                {
                    question: "Does Chatham's hard water damage my plumbing?",
                    answer: "Over time, yes. Scale builds up in water heaters and fixtures. Flushing the heater once a year and a water softener for older homes help them last much longer.",
                },
                {
                    question: "Can you replace old galvanized pipes?",
                    answer: "Yes. Most 1970s Chatham homes can be repiped in one or two days. We patch every hole we open and give you a flat price before we start.",
                },
                {
                    question: "Do you pull permits with the Village of Chatham?",
                    answer: "Yes. We pull the permits the village asks for, such as for water heaters and repipes, and book the inspection for you.",
                },
                {
                    question: "Are you open on weekends in Chatham?",
                    answer: "Yes. Emergencies are answered 24/7, and we book regular visits on Saturdays too.",
                },
            ],
        },
    },
    {
        slug: "rochester",
        name: "Rochester",
        pin: { x: 76.3, y: 69.5 },
        page: {
            driveMinutes: 20,
            jobs: "120+",
            nearby: 2,
            text: "Rochester homes sit on wide lots, many on private wells. We test well pumps and pressure tanks, and fit softeners and filters to keep iron out of your fixtures.",
            neighbourhoods: ["Rochester Village", "Walnut Street", "Lake Springfield East"],
            zips: ["62563"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Well pumps and pressure tanks, water softeners and sump pumps.",
            plumber: { name: "David Chen", photo: "about/david-chen", line: "Covers Rochester · 7 years with us." },
        },
    },
    {
        slug: "sherman",
        name: "Sherman",
        pin: { x: 24.5, y: 27.8, label: true },
        page: {
            driveMinutes: 20,
            jobs: "110+",
            nearby: 2,
            text: "Sherman grew fast in the 1990s, and many of its homes now have their first water heaters wearing out and polybutylene lines that are due to go.",
            neighbourhoods: ["Sherman Village", "Lake Sherman", "Northfield"],
            zips: ["62684"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Water heater replacements, polybutylene repipes and slow drains.",
            plumber: { name: "Mateo Flores", photo: "about/mateo-flores", line: "Covers Sherman · 10 years with us." },
        },
    },
    {
        slug: "riverton",
        name: "Riverton",
        pin: { x: 74.5, y: 26.2, label: true },
        page: {
            driveMinutes: 20,
            jobs: "130+",
            nearby: 2,
            text: "Riverton sits by the Sangamon River, so its basements take on water after heavy rain. We fit sump pumps with battery backups and check every one we pass.",
            neighbourhoods: ["Old Riverton", "Riverside", "East Lincoln"],
            zips: ["62561"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Sump pumps, tankless water heaters and faucet installs.",
            plumber: { name: "Tom Becker", photo: "about/tom-becker", line: "Covers Riverton · 16 years with us." },
        },
    },
    {
        slug: "new-berlin",
        name: "New Berlin",
        pin: { x: 28, y: 72.8, label: true },
        page: {
            driveMinutes: 30,
            jobs: "90+",
            nearby: 1,
            text: "New Berlin's farmhouses and older homes run long sewer lines out to the street. We camera-check them before we quote, so you know exactly where the problem is.",
            neighbourhoods: ["New Berlin Village", "Island Grove", "Old Route 36"],
            zips: ["62670"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Sewer line repairs, water heater tank repairs and frozen pipes.",
            plumber: { name: "Mateo Flores", photo: "about/mateo-flores", line: "Covers New Berlin · 10 years with us." },
        },
    },
    {
        slug: "leland-grove",
        name: "Leland Grove",
        pin: { x: 85.2, y: 49.5 },
        page: {
            driveMinutes: 15,
            jobs: "80+",
            nearby: 3,
            text: "Leland Grove's homes from the 1930s to the 1950s have plaster walls and original fixtures. We find leaks with thermal cameras, so we open as little wall as we can.",
            neighbourhoods: ["Leland Grove", "Chatham Road", "Washington Park edge"],
            zips: ["62704"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Hidden leaks, old fixture replacements and clay sewer lines.",
            plumber: { name: "David Chen", photo: "about/david-chen", line: "Covers Leland Grove · 7 years with us." },
        },
    },
    {
        slug: "grandview",
        name: "Grandview",
        page: {
            driveMinutes: 15,
            jobs: "70+",
            nearby: 3,
            text: "Grandview's small post-war homes have tight crawl spaces and older supply lines. Our plumbers work in them every week and carry the short fittings they need.",
            neighbourhoods: ["Grandview Village", "Peoria Road", "Converse"],
            zips: ["62702"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Supply line repairs, toilet replacements and drain cleaning.",
            plumber: { name: "David Chen", photo: "about/david-chen", line: "Covers Grandview · 7 years with us." },
        },
    },
    {
        slug: "pleasant-plains",
        name: "Pleasant Plains",
        page: {
            driveMinutes: 30,
            jobs: "60+",
            nearby: 1,
            text: "Pleasant Plains homes are spread out, many on wells and septic systems. We know how to keep both working, and we plan the visit so you are not left waiting.",
            neighbourhoods: ["Pleasant Plains Village", "Farmingdale", "Salisbury"],
            zips: ["62677"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Well pumps, leak detection and water heater replacements.",
            plumber: { name: "Tom Becker", photo: "about/tom-becker", line: "Covers Pleasant Plains · 16 years with us." },
        },
    },
    {
        slug: "jerome",
        name: "Jerome",
        page: {
            driveMinutes: 15,
            jobs: "50+",
            nearby: 3,
            text: "Jerome is a small village of 1950s homes right next to Springfield. Their original water lines and cast-iron drains are reaching the end of their lives.",
            neighbourhoods: ["Jerome Village", "Wabash Avenue", "West Iles"],
            zips: ["62704"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Cast-iron drain repairs, water line replacements and faucets.",
            plumber: { name: "Mateo Flores", photo: "about/mateo-flores", line: "Covers Jerome · 10 years with us." },
        },
    },
    {
        slug: "petersburg",
        name: "Petersburg",
        page: {
            driveMinutes: 35,
            jobs: "40+",
            nearby: 1,
            text: "Petersburg's historic homes near the square have old pipes behind brick and plaster. We plan the work around them and leave the old character as we found it.",
            neighbourhoods: ["Historic Square", "Oakland Cemetery side", "Route 97"],
            zips: ["62675"],
            tripFeeTitle: "Small trip fee",
            tripFee: "One flat $35 trip fee, told to you on the phone before we drive out.",
            fixMost: "Repipes in older homes, sewer lines and water heaters.",
            plumber: { name: "Tom Becker", photo: "about/tom-becker", line: "Covers Petersburg · 16 years with us." },
        },
    },
    {
        slug: "auburn",
        name: "Auburn",
        page: {
            driveMinutes: 30,
            jobs: "50+",
            nearby: 1,
            text: "Auburn's homes run from century-old houses near downtown to new subdivisions on the edge of town. Its hard water wears out heaters and softeners early.",
            neighbourhoods: ["Downtown Auburn", "Hillcrest", "Panther Creek"],
            zips: ["62615"],
            tripFee: "The same flat prices you'd pay in Springfield.",
            fixMost: "Water heaters, water softeners and sump pumps.",
            plumber: { name: "David Chen", photo: "about/david-chen", line: "Covers Auburn · 7 years with us." },
        },
    },
];
