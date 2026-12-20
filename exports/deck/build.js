const pptxgen = require("pptxgenjs");

const THEME = {
  name: "Inclusion Slipbox",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "2B2925", lt1: "FBF7EE",
    dk2: "173D5C", lt2: "E8E1D3",
    accent1: "1D5A8A", accent2: "6A4FA3", accent3: "B8892A",
    accent4: "5C7F6B", accent5: "8A6A4A", accent6: "A8521F",
    hlink: "1D5A8A", folHlink: "6A4FA3",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";          // 13.3 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = "Pranjal Jain";
pres.title = "Digital inclusion: what Wales can learn from Ireland and Scotland";
const C = pres.SchemeColor;

const FOOT = "The Inclusion Slipbox  |  pranjal-jain-hci.github.io/inclusion-slipbox";

/* ---------- layouts ---------- */
pres.defineSlideMaster({
  title: "DARK_TITLE", background: { color: THEME.colors.dk2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.9, y: 2.3, w: 11.5, h: 1.9,
      fontSize: 40, bold: false, color: C.background1, valign: "bottom", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.9, y: 4.35, w: 11.5, h: 1.5,
      fontSize: 17, color: THEME.colors.lt2, valign: "top", align: "left" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "DIVIDER", background: { color: THEME.colors.accent1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.9, y: 2.7, w: 11.5, h: 1.3,
      fontSize: 34, bold: false, color: C.background1, valign: "middle", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.9, y: 4.0, w: 11.5, h: 1.1,
      fontSize: 16, color: THEME.colors.lt2, align: "left" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENT", background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.9, y: 0.52, w: 11.5, h: 0.85,
      fontSize: 28, bold: false, color: THEME.colors.dk2, valign: "middle", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.9, y: 1.6, w: 11.5, h: 4.9,
      fontSize: 15, color: C.text1, valign: "top", align: "left" }, text: "" } },
    { text: { text: FOOT, options: { x: 0.9, y: 6.86, w: 9.0, h: 0.3, fontSize: 9,
      color: "8A8378", isTextBox: true, margin: 0 } } },
    { placeholder: { options: { name: "slideNumber", type: "sldNum", x: 12.1, y: 6.86, w: 0.4, h: 0.3,
      fontSize: 9, color: "8A8378", align: "right" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "TITLE_ONLY", background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.9, y: 0.52, w: 11.5, h: 0.85,
      fontSize: 28, bold: false, color: THEME.colors.dk2, valign: "middle", align: "left" }, text: "" } },
    { text: { text: FOOT, options: { x: 0.9, y: 6.86, w: 9.0, h: 0.3, fontSize: 9,
      color: "8A8378", isTextBox: true, margin: 0 } } },
    { placeholder: { options: { name: "slideNumber", type: "sldNum", x: 12.1, y: 6.86, w: 0.4, h: 0.3,
      fontSize: 9, color: "8A8378", align: "right" }, text: "" } },
  ],
});

/* ---------- helpers ---------- */
function card(s, x, y, w, h, head, lines, opts = {}) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.07,
    fill: { color: opts.fill || THEME.colors.lt2 }, line: { color: "D5CCB8", width: 1 },
    objectName: head + " card" });
  s.addText(head, { x: x + 0.3, y: y + 0.26, w: w - 0.6, h: 0.42, fontSize: 15,
    color: opts.headColor || THEME.colors.dk2, isTextBox: true, margin: 0, valign: "top" });
  s.addText(lines.map((t, i) => ({ text: t, options: { bullet: false, breakLine: i < lines.length - 1 } })),
    { x: x + 0.3, y: y + 0.8, w: w - 0.6, h: h - 1.05, fontSize: 13, color: C.text1,
      isTextBox: true, margin: 0, valign: "top", lineSpacingMultiple: 1.18 });
}

function stat(s, x, y, w, big, label, sub) {
  s.addText(big, { x, y, w, h: 1.1, fontSize: 54, color: THEME.colors.accent1,
    isTextBox: true, margin: 0, align: "left", valign: "top" });
  s.addText(label, { x, y: y + 1.05, w, h: 0.4, fontSize: 14, color: THEME.colors.dk2,
    isTextBox: true, margin: 0 });
  s.addText(sub, { x, y: y + 1.45, w, h: 0.9, fontSize: 12, color: "6B6458",
    isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 });
}

function src(s, t) {
  s.addText(t, { x: 0.9, y: 6.5, w: 11.5, h: 0.3, fontSize: 10, color: "8A8378",
    italic: true, isTextBox: true, margin: 0 });
}

/* ================= SLIDES ================= */
pres.addSection({ title: "Opening" });

let s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: "Opening" });
s.addText("Who gets online?", { placeholder: "title" });
s.addText([
  { text: "What Wales can learn from Ireland and Scotland", options: { breakLine: true, fontSize: 19 } },
  { text: "A briefing for funders and policymakers  |  December 2026", options: { fontSize: 13, color: "A9B7C6" } },
], { placeholder: "body" });
s.addShape(pres.ShapeType.rect, { x: 0, y: 7.12, w: 13.3, h: 0.38, fill: { color: THEME.colors.accent1 }, objectName: "base" });
s.addNotes("Opening. The argument is that the evidence for what works already exists next door, and Wales does not need to discover it.");

pres.addSection({ title: "The argument" });

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "The argument" });
s.addText("The question has moved on", { placeholder: "title" });
s.addText([
  { text: "Networks now reach almost everyone. Policy has largely solved the problem of laying cable.", options: { breakLine: true, paraSpaceAfter: 10 } },
  { text: "Yet people are still shut out of benefits, appointments, banking and schooling.", options: { breakLine: true, paraSpaceAfter: 10 } },
  { text: "So the question is no longer whether a connection exists. It is who can get what they need, safely, with or without help they may not have.", options: {} },
], { x: 0.9, y: 1.6, w: 7.0, h: 2.6, fontSize: 16, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.25 });
card(s, 8.3, 1.6, 4.1, 2.6, "The gap this briefing addresses",
  ["Coverage is measured well.", "Skills are measured partly.", "Judgement, safety and support are barely measured at all."]);
s.addText("Ireland and Scotland have each tested an answer. Their evidence is published, evaluated, and transferable.",
  { x: 0.9, y: 4.6, w: 11.5, h: 0.6, fontSize: 17, color: THEME.colors.accent1, isTextBox: true, margin: 0 });
s.addNotes("Frame the briefing. Avoid claiming Wales does nothing; the claim is that the comparative evidence is unused.");

s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "The argument" });
s.addText("Three findings", { placeholder: "title" });
card(s, 0.9, 1.7, 3.7, 4.0, "1. Human help is infrastructure",
  ["Italy funds it. India institutionalises it. New Zealand names it as a role of government.",
   "", "The UK's own standard dropped the word support from its definition in 2025."],
  { fill: "E3EEF6" });
card(s, 4.8, 1.7, 3.7, 4.0, "2. Voluntary schemes do not reach",
  ["Canada's provider-funded scheme reached 85,000 households.",
   "", "Roughly three million are estimated to struggle to afford a connection."],
  { fill: "E3EEF6" });
card(s, 8.7, 1.7, 3.7, 4.0, "3. Funding without duty is reversible",
  ["The United States connected 23 million households, then disconnected them in one budget cycle.",
   "", "No federal replacement has passed since."],
  { fill: "E3EEF6" });
src(s, "Sources: references 12 to 17 on the project site.");
s.addNotes("These three findings come from six countries. Ireland and Scotland are the two closest to Wales and are covered next.");

pres.addSection({ title: "Ireland" });

s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: "Ireland" });
s.addText("Ireland", { placeholder: "title" });
s.addText("Name it as a risk before you write a strategy", { placeholder: "body" });

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Ireland" });
s.addText("Ireland changed the sequence", { placeholder: "title" });
s.addText([
  { text: "Digital exclusion entered Ireland's National Risk Assessment for 2021 to 2022, which noted the need for an inclusive approach to digital transformation to bridge digital divides.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "The national framework, Harnessing Digital, followed in 2022. The Digital Inclusion Roadmap, Digital for Good, followed in 2023.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "Putting exclusion in the national risk register makes it everyone's problem rather than the technology department's. That is a sequencing choice, and it is free.", options: {} },
], { x: 0.9, y: 1.6, w: 7.1, h: 3.2, fontSize: 15, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.25 });
card(s, 8.4, 1.6, 4.0, 3.2, "Who Irish evidence says is excluded",
  ["Older people, by a distance.", "Then people with literacy difficulties.", "Then rural residents.", "Then non-native English speakers.", "", "50% of people aged 65 to 74 had never used the internet (2018)."]);
src(s, "Sources: references 22, 23 and 24.");
s.addNotes("The transferable move is the risk register, not the roadmap.");

pres.addSection({ title: "Scotland" });

s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: "Scotland" });
s.addText("Scotland", { placeholder: "title" });
s.addText("Deliver at scale, then evaluate four times", { placeholder: "body" });

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Scotland" });
s.addText("Connecting Scotland", { placeholder: "title" });
s.addText([
  { text: "Devices, connectivity and skills support for people on low incomes who were digitally excluded. More than 60,000 households across three phases.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "It was evaluated at every phase and published. That is what makes it worth more to Wales than a larger programme nobody measured.", options: {} },
], { x: 0.9, y: 1.6, w: 11.5, h: 1.3, fontSize: 16, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.25 });
stat(s, 0.9, 3.1, 3.6, "60,000+", "households reached", "Across three phases, with a digital champion model attached.");
stat(s, 5.0, 3.1, 3.6, "50%", "said it was essential to getting a job", "Of phase 3 users in work; a further 44 per cent said it helped.");
stat(s, 9.1, 3.1, 3.6, "4", "published evaluations", "Three phase evaluations plus a qualitative study with delivery organisations.");
src(s, "Sources: references 18, 19, 20 and 21.");
s.addNotes("Scale plus evaluation. The next two slides are the findings Wales should act on.");

s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "Scotland" });
s.addText("The finding that changes how you measure", { placeholder: "title" });
s.addShape(pres.ShapeType.roundRect, { x: 0.9, y: 1.7, w: 5.6, h: 4.2, rectRadius: 0.07,
  fill: { color: THEME.colors.dk2 }, line: { color: THEME.colors.dk2, width: 1 }, objectName: "sharing stat" });
s.addText("80%", { x: 1.3, y: 2.3, w: 4.8, h: 1.3, fontSize: 72, color: "FFFFFF", isTextBox: true, margin: 0 });
s.addText("of Connecting Scotland households with children were sharing one device",
  { x: 1.3, y: 3.8, w: 4.8, h: 1.5, fontSize: 16, color: "CADCFC", isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 });
s.addText([
  { text: "62 per cent were sharing the device with their children. A further 18 per cent were sharing with children and other adults.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "Why it matters for policy", options: { breakLine: true, bold: true, color: THEME.colors.accent1, paraSpaceAfter: 6 } },
  { text: "A device issued to a household is a device shared by a household. Any measure that counts devices per person will overstate what each person actually has.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "The UK's own Minimum Digital Living Standard is defined per household, while almost every UK data source measures individuals. Nothing currently measures the unit the standard is written in.", options: {} },
], { x: 6.9, y: 1.7, w: 5.5, h: 4.2, fontSize: 14, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.22 });
src(s, "Source: reference 19, Connecting Scotland phase 2 evaluation.");
s.addNotes("This is the single most quotable number in the deck.");

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Scotland" });
s.addText("The cliff at the end of a device programme", { placeholder: "title" });
s.addText([
  { text: "While they were on the programme, only 15 per cent of phase 1 users reported cost as a concern.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "Almost 30 per cent said they would not be able to afford their own connection once support ended.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "Delivery organisations put it plainly: devices can be found, recycled or donated. Free data cannot.", options: {} },
], { x: 0.9, y: 1.6, w: 7.1, h: 2.6, fontSize: 15, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.25 });
card(s, 8.4, 1.6, 4.0, 2.6, "The design lesson",
  ["Fund the connection, not only the hardware.", "", "A device without sustained data moves the problem rather than solving it."],
  { fill: "F6ECD9", headColor: THEME.colors.accent3 });
s.addText("No evaluation participant felt demand had been met.",
  { x: 0.9, y: 4.6, w: 11.5, h: 0.5, fontSize: 17, color: THEME.colors.accent1, isTextBox: true, margin: 0 });
src(s, "Sources: references 18 and 21.");

pres.addSection({ title: "England" });

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "England" });
s.addText("Is England behind? Partly, and not in the way usually claimed", { placeholder: "title" });
s.addText([
  { text: "What is true", options: { breakLine: true, bold: true, color: THEME.colors.accent1, paraSpaceAfter: 6 } },
  { text: "Westminster came later to a dedicated plan. Scotland was delivering devices at scale from 2020; Ireland had digital exclusion in its national risk register by 2021. The UK Digital Inclusion Action Plan was published in 2025, with a progress report in 2026.", options: { breakLine: true, paraSpaceAfter: 12 } },
  { text: "There is also no England-specific delivery programme comparable to Connecting Scotland.", options: { breakLine: true, paraSpaceAfter: 14 } },
  { text: "What is not true", options: { breakLine: true, bold: true, color: THEME.colors.accent1, paraSpaceAfter: 6 } },
  { text: "England has not been left alone. There is a plan, a dedicated unit in DSIT, a responsible minister, and parliamentary scrutiny through the Lords Communications and Digital Committee.", options: {} },
], { x: 0.9, y: 1.6, w: 7.3, h: 4.0, fontSize: 14, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.22 });
card(s, 8.5, 1.6, 3.9, 3.3, "An open question we have not answered",
  ["Whether any of these governments frames digital access as a right rather than as a service or an economic good.",
   "", "We have not verified that framing in any of the documents, so we do not claim it."],
  { fill: "EFE8D8", headColor: THEME.colors.accent6 });
src(s, "Sources: references 4, 5 and 7.");
s.addNotes("Be careful here. The honest position is a timing and delivery gap, not an absence. The rights framing is unverified and is flagged as such.");

pres.addSection({ title: "What Wales can do" });

s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "What Wales can do" });
s.addText("Four things Wales can adopt", { placeholder: "title" });
card(s, 0.9, 1.7, 5.6, 2.2, "1. Put it in the risk register",
  ["Follow Ireland. Classify digital exclusion as a social risk, not only a digital policy objective.", "Cost: nothing."], { fill: "E3EEF6" });
card(s, 6.8, 1.7, 5.6, 2.2, "2. Fund the connection, not just the device",
  ["Follow Scotland's evidence. Sustained data is the part that fails when a programme ends."], { fill: "E3EEF6" });
card(s, 0.9, 4.1, 5.6, 2.2, "3. Measure the household",
  ["Eighty per cent of households with children shared one device. Counting by individual overstates what each person has."], { fill: "E3EEF6" });
card(s, 6.8, 4.1, 5.6, 2.2, "4. Fund the human help",
  ["Italy pays facilitators in libraries and job centres. Wales already has the venues and the staff."], { fill: "E3EEF6" });
s.addNotes("Each one is traceable to a specific published evaluation, named in the references.");

s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: "What Wales can do" });
s.addText("What we are asking for", { placeholder: "title" });
s.addText([
  { text: "Fieldwork in Welsh communities to test what a minimum digital life actually means here, using card sorting and focus groups, before anyone commissions another survey.", options: { breakLine: true, fontSize: 16 } },
  { text: "The full research design, the evidence behind every claim in this deck, and the open questions are published and citable.", options: { fontSize: 13, color: "A9B7C6" } },
], { placeholder: "body" });
s.addShape(pres.ShapeType.rect, { x: 0, y: 7.12, w: 13.3, h: 0.38, fill: { color: THEME.colors.accent1 }, objectName: "base" });

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "What Wales can do" });
s.addText("References", { placeholder: "title" });
s.addText([
  { text: "4, 5   Department for Science, Innovation and Technology. 2025, 2026. Digital Inclusion Action Plan: First Steps; One Year On.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "7   House of Lords Communications and Digital Committee. 2023. Digital exclusion. HL Paper 219.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "12, 13   European Digital Skills and Jobs Platform; Dipartimento per la trasformazione digitale. Network of Digital Facilitation Services, Italy.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "15, 16   Federal Communications Commission. 2024. Affordable Connectivity Program; Pew Charitable Trusts. 2024. States Reckon With Lapse of the ACP.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "17   Institute for Research on Public Policy. 2023. Conquering the Next Frontier in Bridging the Digital Divide.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "18, 19, 20, 21   Scottish Government. 2021, 2022. Connecting Scotland evaluations, phases 1 to 3 and qualitative research.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "22, 23, 24   Government of Ireland. 2023. Digital for Good; Citizens Information Board. 2022. Digital Exclusion and e-Government in Ireland; Age and Opportunity. 2022. Research on digital access and older persons.", options: { breakLine: true, paraSpaceAfter: 10 } },
  { text: "Full numbered reference list, with what each source is and how it is used: pranjal-jain-hci.github.io/inclusion-slipbox/maps/references", options: { color: THEME.colors.accent1 } },
], { x: 0.9, y: 1.6, w: 11.5, h: 4.7, fontSize: 11.5, color: C.text1, isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 });

(async () => {
  await pres.writeFile({ fileName: "wales-digital-inclusion.pptx" });
  const { applyTheme } = require("/root/.claude/skills/synced/ab86c55e-9727-466b-a3c1-946d972e7053_a4ee8ee5-54a0-4556-a5bd-6bcaaed74a2d/pptx/scripts/apply_theme.js");
  await applyTheme("wales-digital-inclusion.pptx", THEME);
  console.log("built");
})();
