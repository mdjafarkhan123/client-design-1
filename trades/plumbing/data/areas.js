/**
 * areas.js
 * The towns the business serves: the header's Areas menu, the footer, the homepage's Service areas section and,
 * later, one page per town (/areas/<slug>/). The first town is where the business is based.
 * `pin` puts the town on the Service areas map (images/home/service-map.jpg): `x` and `y` are the pin's centre in
 * percent of the map's width and height; `label` also shows the town's name beside it. The first town's pin is the
 * office (HQ). Phones show only the office pin. Towns without `pin` are listed but not on the map.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const areas = [
    { slug: "springfield", name: "Springfield", pin: { x: 49.3, y: 47.7 } },
    { slug: "chatham", name: "Chatham", pin: { x: 56.6, y: 86.2, label: true } },
    { slug: "rochester", name: "Rochester", pin: { x: 76.3, y: 69.5 } },
    { slug: "sherman", name: "Sherman", pin: { x: 24.5, y: 27.8, label: true } },
    { slug: "riverton", name: "Riverton", pin: { x: 74.5, y: 26.2, label: true } },
    { slug: "new-berlin", name: "New Berlin", pin: { x: 28, y: 72.8, label: true } },
    { slug: "leland-grove", name: "Leland Grove", pin: { x: 85.2, y: 49.5 } },
    { slug: "grandview", name: "Grandview" },
    { slug: "pleasant-plains", name: "Pleasant Plains" },
    { slug: "jerome", name: "Jerome" },
    { slug: "petersburg", name: "Petersburg" },
    { slug: "auburn", name: "Auburn" },
];
