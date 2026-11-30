/**
 * questions.js (plumbing trade)
 * Frequently asked questions: the homepage FAQ shows them in this order, the first one open, and adds them to
 * the page's structured data (FAQPage). Keep 6–8. Every answer is a placeholder until the client confirms it.
 * `emergency: true` drops the question when client.js has `emergency: false`; `financing: true` drops it when
 * offers.js has no financing.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

export const questions = [
    {
        question: "How much does a plumber cost?",
        answer: "Most repairs land between $150 and $450. Your plumber gives you a flat price after diagnosing the problem, and that is what you pay — even if the job takes longer than planned.",
    },
    {
        question: "Do you charge extra for nights or weekends?",
        answer: `Our regular hours are ${publicSite.hours.text}. Outside them we add one flat after-hours fee, and we tell you what it is on the phone, before anyone drives out.`,
        emergency: true,
    },
    {
        question: "How fast can you get here in an emergency?",
        answer: `For burst pipes, flooding and gas smells we aim to be at your door within about 60 minutes anywhere in ${publicSite.areaName}, day or night. Call rather than text so we can send the nearest plumber.`,
        emergency: true,
    },
    {
        question: "Are your plumbers licensed and insured?",
        answer: `Yes. Every plumber on our team is licensed in ${publicSite.state}, and we carry full liability insurance and workers' compensation. Ask and we will send you the certificates before your visit.`,
    },
    {
        question: "Do you guarantee your work?",
        answer: "Every repair comes with a 1-year warranty on labor. If our fix fails in that time, we come back and put it right at no charge. New fixtures and water heaters also keep their maker's warranty.",
    },
    {
        question: "Which payment methods do you accept?",
        answer: "Card, cash and check. You pay when the job is done and you are happy with it, and the receipt and job photos arrive by text.",
    },
    {
        question: "Can I spread the cost of a bigger job?",
        answer: "Yes. For jobs like a new water heater or repiping you can pay in monthly installments, subject to approval. Checking your rate takes two minutes and does not affect your credit score.",
        financing: true,
    },
];
