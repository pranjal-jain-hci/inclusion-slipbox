const pptxgen = require("pptxgenjs");

const THEME = {
  name: "Inclusion Slipbox Dark",
  headFontFace: "Lexend",
  bodyFontFace: "Lexend",
  colors: {
    dk1: "FBF7EE", lt1: "1F1D1A",      // dk1 is the TEXT colour on this dark deck
    dk2: "D2A33C", lt2: "2A2621",
    accent1: "D2A33C", accent2: "E3BE6B", accent3: "B8B0A4",
    accent4: "6B6458", accent5: "3A352E", accent6: "FBF7EE",
    hlink: "E3BE6B", folHlink: "D2A33C",
  },
};

const INK   = "FBF7EE";   // site cream: full attention
const MUTED = "B8B0A4";   // supporting
const FADE  = "6B6458";   // site gray: present, but not now
const GOLD  = "D2A33C";
const GOLDL = "E3BE6B";
const BG    = "1F1D1A";   // site dark mode background, warm
const PANEL = "2A2621";
const LINE  = "3A352E";

const STAGES = ["Introduction", "Background", "Problem", "Evidence", "Lessons", "Ask"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = "Pranjal Jain";
pres.title = "Who gets online? What Wales can learn from Ireland and Scotland";
const C = pres.SchemeColor;

/* ---------- layouts ---------- */
pres.defineSlideMaster({
  title: "COVER", background: { color: BG },
  objects: [
    { text: { text: "The Inclusion Slipbox  ·  Who gets online?", options: { x: 0.95, y: 7.18, w: 6.0, h: 0.24,
      fontSize: 8.5, color: FADE, isTextBox: true, margin: 0, valign: "middle", objectName: "footer project" } } },
    { text: { text: "CC BY 4.0", options: { x: 10.4, y: 7.18, w: 1.6, h: 0.24,
      fontSize: 8.5, color: FADE, align: "right", isTextBox: true, margin: 0, valign: "middle", objectName: "footer licence" } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.95, y: 2.5, w: 11.4, h: 1.7,
      fontSize: 44, bold: false, color: INK, valign: "bottom", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.95, y: 4.35, w: 11.4, h: 1.5,
      fontSize: 18, color: MUTED, valign: "top", align: "left" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "DIVIDER", background: { color: BG },
  objects: [
    { text: { text: "The Inclusion Slipbox  ·  Who gets online?", options: { x: 0.95, y: 7.18, w: 6.0, h: 0.24,
      fontSize: 8.5, color: FADE, isTextBox: true, margin: 0, valign: "middle", objectName: "footer project" } } },
    { text: { text: "CC BY 4.0", options: { x: 10.4, y: 7.18, w: 1.6, h: 0.24,
      fontSize: 8.5, color: FADE, align: "right", isTextBox: true, margin: 0, valign: "middle", objectName: "footer licence" } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.95, y: 2.8, w: 11.4, h: 1.1,
      fontSize: 36, bold: false, color: GOLD, valign: "middle", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.95, y: 3.95, w: 11.4, h: 1.0,
      fontSize: 17, color: MUTED, align: "left" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENT", background: { color: BG },
  objects: [
    { text: { text: "The Inclusion Slipbox  ·  Who gets online?", options: { x: 0.95, y: 7.18, w: 6.0, h: 0.24,
      fontSize: 8.5, color: FADE, isTextBox: true, margin: 0, valign: "middle", objectName: "footer project" } } },
    { text: { text: "CC BY 4.0", options: { x: 10.4, y: 7.18, w: 1.6, h: 0.24,
      fontSize: 8.5, color: FADE, align: "right", isTextBox: true, margin: 0, valign: "middle", objectName: "footer licence" } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.95, y: 0.55, w: 11.4, h: 0.8,
      fontSize: 27, bold: false, color: INK, valign: "middle", align: "left" }, text: "" } },
  ],
});

/* ---------- helpers ---------- */
function rail(s, activeIdx) {
  // Drawn as a rail line: the track already travelled is gold, the track ahead
  // is dim, and each stage is a station. Wales reads its own map this way.
  const y = 6.72, x0 = 1.45, step = 2.09, span = step * (STAGES.length - 1);
  s.addShape(pres.ShapeType.line, { x: x0, y: y + 0.05, w: span, h: 0,
    line: { color: LINE, width: 2.25 }, objectName: "line ahead" });
  if (activeIdx > 0) {
    s.addShape(pres.ShapeType.line, { x: x0, y: y + 0.05, w: step * activeIdx, h: 0,
      line: { color: GOLD, width: 2.25 }, objectName: "line travelled" });
  }
  STAGES.forEach((label, i) => {
    const cx = x0 + step * i, on = i === activeIdx, done = i < activeIdx;
    const r = on ? 0.095 : 0.062;
    s.addShape(pres.ShapeType.ellipse, { x: cx - r, y: y + 0.05 - r, w: r * 2, h: r * 2,
      fill: { color: on ? GOLD : BG },
      line: { color: on ? GOLD : (done ? GOLD : LINE), width: on ? 2 : 1.5 },
      objectName: "station " + label });
    s.addText(label, { x: cx - 0.95, y: y + 0.22, w: 1.9, h: 0.28,
      fontSize: on ? 10.5 : 9.5, color: on ? GOLD : (done ? MUTED : FADE), align: "center",
      isTextBox: true, margin: 0, objectName: "stage " + label });
  });
}

// A block of text where only the lines you name stay bright.
function focusText(s, x, y, w, h, lines, size = 15) {
  s.addText(lines.map((l, i) => ({
    text: l.t,
    options: {
      breakLine: i < lines.length - 1,
      paraSpaceAfter: l.gap === undefined ? 12 : l.gap,
      color: l.on ? INK : (l.gold ? GOLD : MUTED),
      fontSize: l.size || size,
      bold: false,
    },
  })), { x, y, w, h, isTextBox: true, margin: 0, valign: "top", lineSpacingMultiple: 1.25 });
}

function panel(s, x, y, w, h, head, lines, opts = {}) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06,
    fill: { color: opts.fill || PANEL }, line: { color: opts.border || LINE, width: 1 },
    objectName: head + " panel" });
  s.addText(head, { x: x + 0.32, y: y + 0.26, w: w - 0.64, h: 0.4, fontSize: 14.5,
    color: opts.headColor || GOLD, isTextBox: true, margin: 0, valign: "top" });
  s.addText(lines.map((t, i) => ({ text: t, options: { breakLine: i < lines.length - 1, paraSpaceAfter: 7 } })),
    { x: x + 0.32, y: y + 0.82, w: w - 0.64, h: h - 1.08, fontSize: 12.5,
      color: opts.bodyColor || MUTED, isTextBox: true, margin: 0, valign: "top", lineSpacingMultiple: 1.18 });
}

function stat(s, x, y, w, big, label, sub, bigSize = 50) {
  s.addText(big, { x, y, w, h: 1.0, fontSize: bigSize, color: GOLD, isTextBox: true, margin: 0, valign: "top" });
  s.addText(label, { x, y: y + 0.98, w, h: 0.42, fontSize: 13.5, color: INK, isTextBox: true, margin: 0, valign: "top" });
  s.addText(sub, { x, y: y + 1.42, w, h: 0.95, fontSize: 11.5, color: FADE, isTextBox: true, margin: 0,
    valign: "top", lineSpacingMultiple: 1.15 });
}

function src(s, t) {
  s.addText(t, { x: 0.95, y: 6.22, w: 11.4, h: 0.3, fontSize: 10, color: FADE,
    italic: true, isTextBox: true, margin: 0 });
}


/* Slide numbers drawn explicitly: the master placeholder does not render
   reliably outside PowerPoint, and the numbers have to be visible. */
let slideNo = 0;
function newSlide(masterName, sectionTitle) {
  const sl = pres.addSlide({ masterName, sectionTitle });
  slideNo += 1;
  sl.addText(String(slideNo), { x: 12.05, y: 7.18, w: 0.8, h: 0.24, fontSize: 8.5,
    color: FADE, align: "right", isTextBox: true, margin: 0, valign: "middle",
    objectName: "slide number" });
  return sl;
}


// A figure sized to the largest box that clears the title and the rail.
function figure(sl, file, aspect, opts = {}) {
  const boxW = opts.w || 7.95, boxTop = 1.45, boxH = 5.05;
  let w = boxW, h = w / aspect;
  if (h > boxH) { h = boxH; w = h * aspect; }
  sl.addImage({ path: "img/" + file, x: opts.x === undefined ? 0.95 : opts.x, y: boxTop, w, h });
  return { w, h };
}

/* ================= SLIDES ================= */
pres.addSection({ title: "Introduction" });

let s = newSlide("COVER", "Introduction");
s.addText("Who gets online?", { placeholder: "title" });
s.addText([
  { text: "What Wales can learn from Ireland and Scotland", options: { breakLine: true, fontSize: 19, color: GOLD } },
  { text: "A briefing for funders and policymakers  |  December 2026", options: { fontSize: 13, color: FADE } },
], { placeholder: "body" });
s.addShape(pres.ShapeType.line, { x: 0.95, y: 2.35, w: 1.6, h: 0, line: { color: GOLD, width: 2 }, objectName: "mark" });
s.addNotes("The argument: the evidence for what works already exists next door. Wales does not need to discover it.");

/* --- Introduction: who we are --- */
s = newSlide("CONTENT", "Introduction");
s.addText("Who is speaking, and from where", { placeholder: "title" });
panel(s, 0.95, 1.5, 5.6, 4.3, "Pranjal Jain", [
  "PhD researcher, Computational Foundry, Swansea University.",
  "",
  "Studies tacit knowledge: the expertise people hold but cannot easily explain. Fieldwork in community repair cafes across South Wales and Bristol.",
  "",
  "Earlier work on digital payments and privacy among low-income merchants in India, published at COMPASS.",
  "",
  "Volunteers at Dyfatty Junction, a hub in the National Digital Inclusion Network.",
]);
panel(s, 6.75, 1.5, 5.6, 4.3, "Fabio Caraffini", [
  "Associate Professor of Artificial Intelligence, Swansea University.",
  "",
  "Research in optimisation and machine learning, and their application to problems in other fields.",
  "",
  "Chair of the IEEE Region 8 Special Interest Group on Humanitarian Technology.",
  "",
  "Theme lead for Foundations and Methods for Modelling, Data Science and AI at the Zienkiewicz Institute.",
]);
src(s, "A third collaborator, Nervo, works on the project. Full records at pranjal-jain-hci.github.io and facaraff.github.io.");
rail(s, 0);
s.addNotes("One qualitative researcher, one quantitative. That pairing is the point, and the next slide says why it matters.");

/* --- Introduction: positionality --- */
s = newSlide("CONTENT", "Introduction");
s.addText("Where we are standing, and what that hides", { placeholder: "title" });
focusText(s, 0.95, 1.5, 6.4, 4.3, [
  { t: "Our method requires us to say this out loud.", on: true, size: 16 },
  { t: "Reflexive thematic analysis treats the researcher as the instrument. Themes are produced through our engagement with the material, not found lying in it. So you need to know who did the engaging.", on: false },
  { t: "All three of us are academics at one university.", on: true },
  { t: "None of us is a member of the population this research is about. We are researching people who are digitally excluded, and we are three people for whom digital technology is a profession.", on: false },
  { t: "Our instincts about what is hard online are the least reliable thing we bring.", gold: true },
], 13.5);
panel(s, 7.6, 1.5, 4.75, 4.3, "What we do about it", [
  "One of us argues the sceptical reading in every coding session, including the dull explanation.",
  "",
  "Where the three of us agree easily, we treat that as a signal to look harder rather than as a finding.",
  "",
  "Disagreements that survive discussion get published as disagreements.",
  "",
  "None of this neutralises anything. It lets you discount us where you think our position is doing the work.",
]);
rail(s, 0);
s.addNotes("Say this plainly. A policy audience trusts researchers who name their limits more than ones who do not.");

/* --- Introduction: what we are building --- */
s = newSlide("CONTENT", "Introduction");
s.addText("What we are building, and why it is open", { placeholder: "title" });
focusText(s, 0.95, 1.6, 11.4, 1.5, [
  { t: "The Inclusion Slipbox is a public research site on digital inclusion in Wales and the UK.", on: true, size: 17 },
  { t: "pranjal-jain-hci.github.io/inclusion-slipbox", gold: true, size: 14 },
], 15);
panel(s, 0.95, 3.25, 3.6, 2.5, "An open toolkit", [
  "Reusable, not just readable.",
  "",
  "Figures and tables carry citable identifiers, so a policy paper can reference them directly.",
]);
panel(s, 4.85, 3.25, 3.6, 2.5, "Checkable by anyone", [
  "Every claim is marked verified, partly verified, or reported only.",
  "",
  "The full source history is public, so you can see how a claim was reached.",
]);
panel(s, 8.75, 3.25, 3.6, 2.5, "Free to reuse", [
  "Content under CC BY 4.0.",
  "",
  "Take the figures, the decision table and the method into your own work. Attribution is all we ask.",
]);
src(s, "The site is live and still being built. Sections marked as stubs are stubs, and say so.");
rail(s, 0);
s.addNotes("The toolkit point matters to funders: this is infrastructure others can use, not a one-off report.");

/* --- Introduction: how to read this --- */
s = newSlide("CONTENT", "Introduction");
s.addText("How to read this briefing", { placeholder: "title" });
focusText(s, 0.95, 1.55, 6.6, 4.1, [
  { t: "Wales already reads a line map.", on: true, size: 17 },
  { t: "A network map tells you three things at once: where the line goes, which stations are on it, and where you are standing right now. Transport for Wales maps work this way, and so does every route map in the country.", on: false },
  { t: "The strip at the foot of every slide is this deck's line.", on: true },
  { t: "Gold track behind you is ground already covered. Dim track ahead is still to come. The filled station is where you are.", on: false },
  { t: "You can leave at any station and know what you missed.", gold: true },
], 14);
panel(s, 8.0, 1.55, 4.35, 4.1, "The six stations", [
  "Introduction  ·  who we are",
  "Background  ·  what the UK measures",
  "Problem  ·  why that gap matters here",
  "Evidence  ·  Ireland, Scotland, five more",
  "Lessons  ·  six decisions still open",
  "Ask  ·  what we want from you",
]);
rail(s, 0);
s.addNotes("The rail metaphor is not decoration. It tells a reader who joins late exactly where they are.");

pres.addSection({ title: "Background" });

s = newSlide("CONTENT", "Background");
s.addText("The question has moved on", { placeholder: "title" });
focusText(s, 0.95, 1.65, 7.1, 3.0, [
  { t: "Networks now reach almost everyone. Policy has largely solved the problem of laying cable." },
  { t: "Yet people are still shut out of benefits, appointments, banking and schooling." },
  { t: "The question is no longer whether a connection exists. It is who can get what they need, safely, with or without help they may not have.", on: true, size: 17 },
]);
panel(s, 8.4, 1.65, 3.95, 3.0, "Where this briefing comes from",
  ["An open research notebook on digital inclusion.", "Every claim traces to a numbered reference.", "", "pranjal-jain-hci.github.io/inclusion-slipbox"]);
rail(s, 1);
s.addNotes("Frame the briefing. The bright line is the only sentence that matters here.");

s = newSlide("CONTENT", "Background");
s.addText("What we can measure, and what we cannot", { placeholder: "title" });
stat(s, 0.95, 1.7, 3.5, "Strong", "Connection", "Connected Nations, ONS, National Survey for Wales. Countable from the supply side.");
stat(s, 5.0, 1.7, 3.5, "Partial", "Skills", "Essential Digital Skills covers doing tasks, but maps poorly onto setting up and maintaining.");
stat(s, 9.05, 1.7, 3.3, "Weak", "Judgement", "No UK source measures evaluating what to share, or digital wellbeing, at population scale.");
s.addText("The one thing you can count without asking anyone is the thing we measure best. Policy keeps mistaking it for the whole.",
  { x: 0.95, y: 4.5, w: 11.4, h: 0.8, fontSize: 17, color: GOLD, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 });
src(s, "Source: our mapping against the Minimum Digital Living Standard, December 2026. Figure IS-F-002.");
rail(s, 1);

s = newSlide("CONTENT", "Background");
s.addText("What the standard actually asks for", { placeholder: "title" });
figure(s, "mdls-contents.png", 840 / 500, { w: 8.0 });
panel(s, 9.25, 1.45, 3.1, 5.05, "Read this first", [
  "Four groups. A household needs all four.",
  "",
  "Missing any one puts the household below the standard.",
  "",
  "Internet connection is its own group, not part of digital goods and services. We had that wrong once and corrected it.",
  "",
  "Figure IS-F-001. Redrawn from the 2025 report tables. Layout ours, content theirs.",
]);
rail(s, 1);
s.addNotes("The standard is not vague. It is specific, and that specificity is what makes it testable.");

s = newSlide("CONTENT", "Background");
s.addText("What UK data can actually see", { placeholder: "title" });
figure(s, "mdls-evidence-gaps.png", 840 / 500, { w: 8.0 });
panel(s, 9.25, 1.45, 3.1, 5.05, "The gap", [
  "The standard asks about four groups. National datasets can see some of them well and others barely at all.",
  "",
  "Skills and confidence are the weakest. Support is weaker still, and is the part that was removed from the standard's wording.",
  "",
  "This is our reading of coverage, not the report's. Figure IS-F-002.",
], { headColor: GOLDL });
rail(s, 1);
s.addNotes("This is the central slide of the background. Policy cannot manage what the data cannot see.");

pres.addSection({ title: "Problem" });

s = newSlide("CONTENT", "Problem");
s.addText("Three findings that hold across six countries", { placeholder: "title" });
panel(s, 0.95, 1.65, 3.6, 3.9, "1. Human help is infrastructure",
  ["Italy funds it.", "India institutionalises it.", "New Zealand names it as a role of government.", "",
   "The UK's own standard dropped the word support from its definition in 2025."],
  { headColor: GOLDL });
panel(s, 4.85, 1.65, 3.6, 3.9, "2. Voluntary schemes do not reach",
  ["Canada's provider-funded scheme reached 85,000 households.", "",
   "Roughly three million are estimated to struggle to afford a connection."],
  { headColor: GOLDL });
panel(s, 8.75, 1.65, 3.6, 3.9, "3. Funding without duty is reversible",
  ["The United States connected 23 million households, then disconnected them in one budget cycle.", "",
   "No federal replacement has passed since."],
  { headColor: GOLDL });
src(s, "Sources: references 12 to 17.");
rail(s, 2);

pres.addSection({ title: "Evidence" });

s = newSlide("DIVIDER", "Evidence");
s.addText("Ireland", { placeholder: "title" });
s.addText("Name it as a risk before you write a strategy", { placeholder: "body" });
rail(s, 3);

s = newSlide("CONTENT", "Evidence");
s.addText("Ireland changed the sequence", { placeholder: "title" });
focusText(s, 0.95, 1.65, 7.1, 3.4, [
  { t: "Digital exclusion entered Ireland's National Risk Assessment for 2021 to 2022." },
  { t: "The national framework, Harnessing Digital, followed in 2022. The Digital Inclusion Roadmap followed in 2023." },
  { t: "Putting exclusion in the national risk register makes it everyone's problem rather than the technology department's.", on: true, size: 17 },
  { t: "That is a sequencing choice, and it costs nothing.", gold: true, size: 15 },
]);
panel(s, 8.4, 1.65, 3.95, 3.4, "Who Irish evidence says is excluded",
  ["Older people, by a distance.", "Then people with literacy difficulties.", "Then rural residents.",
   "Then non-native English speakers.", "", "50% of people aged 65 to 74 had never used the internet (2018)."]);
src(s, "Sources: references 22, 23 and 24.");
rail(s, 3);

s = newSlide("DIVIDER", "Evidence");
s.addText("Scotland", { placeholder: "title" });
s.addText("Deliver at scale, then evaluate four times", { placeholder: "body" });
rail(s, 3);

s = newSlide("CONTENT", "Evidence");
s.addText("Connecting Scotland", { placeholder: "title" });
focusText(s, 0.95, 1.6, 11.4, 1.1, [
  { t: "Devices, connectivity and skills support for people on low incomes. More than 60,000 households across three phases." },
  { t: "It was evaluated at every phase and published. That is what makes it worth more to Wales than a larger programme nobody measured.", on: true, size: 16 },
], 15);
stat(s, 0.95, 3.1, 3.5, "60,000+", "households reached", "Across three phases, with a digital champion attached to each.");
stat(s, 5.0, 3.1, 3.5, "50%", "said it was essential to a job", "Of phase 3 users in work. A further 44 per cent said it helped.");
stat(s, 9.05, 3.1, 3.3, "4", "published evaluations", "Three phases plus a qualitative study with delivery organisations.");
src(s, "Sources: references 18, 19, 20 and 21.");
rail(s, 3);

s = newSlide("CONTENT", "Evidence");
s.addText("The finding that changes how you measure", { placeholder: "title" });
s.addShape(pres.ShapeType.roundRect, { x: 0.95, y: 1.65, w: 5.5, h: 3.9, rectRadius: 0.06,
  fill: { color: PANEL }, line: { color: GOLD, width: 1.5 }, objectName: "headline stat" });
s.addText("80%", { x: 1.35, y: 2.1, w: 4.7, h: 1.4, fontSize: 78, color: GOLD, isTextBox: true, margin: 0, valign: "top" });
s.addText("of Connecting Scotland households with children were sharing one device",
  { x: 1.35, y: 3.65, w: 4.7, h: 1.4, fontSize: 16, color: INK, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2, valign: "top" });
focusText(s, 6.85, 1.65, 5.5, 3.9, [
  { t: "62 per cent were sharing with their children. A further 18 per cent with children and other adults." },
  { t: "A device issued to a household is a device shared by a household. Any measure counting devices per person overstates what each person has.", on: true },
  { t: "The UK's Minimum Digital Living Standard is defined per household, while almost every UK data source measures individuals. Nothing measures the unit the standard is written in." },
], 14);
src(s, "Source: reference 19, Connecting Scotland phase 2 evaluation.");
rail(s, 3);
s.addNotes("The most quotable number in the deck. Pause here.");

s = newSlide("CONTENT", "Evidence");
s.addText("The cliff at the end of a device programme", { placeholder: "title" });
focusText(s, 0.95, 1.65, 7.1, 3.2, [
  { t: "While on the programme, only 15 per cent of phase 1 users reported cost as a concern." },
  { t: "Almost 30 per cent said they could not afford their own connection once support ended.", on: true, size: 17 },
  { t: "Delivery organisations put it plainly: devices can be found, recycled or donated. Free data cannot." },
  { t: "No evaluation participant felt demand had been met.", gold: true, size: 16 },
]);
panel(s, 8.4, 1.65, 3.95, 3.2, "The design lesson",
  ["Fund the connection, not only the hardware.", "", "A device without sustained data moves the problem rather than solving it."],
  { headColor: GOLDL, border: GOLD });
src(s, "Sources: references 18 and 21.");
rail(s, 3);

s = newSlide("CONTENT", "Evidence");
s.addText("Is England behind? Partly, and not as usually claimed", { placeholder: "title" });
focusText(s, 0.95, 1.65, 7.3, 3.9, [
  { t: "What is true", gold: true, size: 14, gap: 5 },
  { t: "Westminster came later to a dedicated plan. Scotland was delivering devices at scale from 2020. Ireland had exclusion in its risk register by 2021. The UK plan arrived in 2025.", on: true, size: 14 },
  { t: "There is also no England-specific delivery programme comparable to Connecting Scotland.", on: true, size: 14 },
  { t: "What is not true", gold: true, size: 14, gap: 5 },
  { t: "England has not been left alone. There is a plan, a dedicated unit in DSIT, a responsible minister, and Lords scrutiny.", size: 14 },
]);
panel(s, 8.55, 1.65, 3.8, 3.3, "An open question we have not answered",
  ["Whether any of these governments frames digital access as a right rather than a service or an economic good.", "",
   "We have not verified that framing, so we do not claim it."],
  { headColor: "C98A4B" });
src(s, "Sources: references 4, 5 and 7.");
rail(s, 3);
s.addNotes("Hold the line here. Timing and delivery gap, not absence. The rights framing is unverified and flagged.");

pres.addSection({ title: "Lessons" });

s = newSlide("CONTENT", "Lessons");
s.addText("Four things Wales can adopt", { placeholder: "title" });
panel(s, 0.95, 1.65, 5.5, 2.0, "1. Put it in the risk register",
  ["Follow Ireland. Classify digital exclusion as a social risk, not only a digital policy objective. Cost: nothing."],
  { headColor: GOLDL });
panel(s, 6.85, 1.65, 5.5, 2.0, "2. Fund the connection, not just the device",
  ["Follow Scotland's evidence. Sustained data is the part that fails when a programme ends."],
  { headColor: GOLDL });
panel(s, 0.95, 3.85, 5.5, 2.0, "3. Measure the household",
  ["Eighty per cent of households with children shared one device. Counting by individual overstates access."],
  { headColor: GOLDL });
panel(s, 6.85, 3.85, 5.5, 2.0, "4. Fund the human help",
  ["Italy pays facilitators in libraries and job centres. Wales already has the venues and the staff."],
  { headColor: GOLDL });
rail(s, 4);

s = newSlide("CONTENT", "Lessons");
s.addText("Six decisions still open for Wales", { placeholder: "title" });
s.addText("Each has been settled somewhere else. The gold option is where the published evidence points, not our recommendation.",
  { x: 0.95, y: 1.32, w: 11.4, h: 0.32, fontSize: 12, color: FADE, isTextBox: true, margin: 0 });
const DEC = [
  ["Is exclusion a risk or a programme?", "A national risk, owned across government", "A digital policy objective", "Ireland [22]"],
  ["What is the unit of measurement?", "The household, as the standard defines it", "The individual, as surveys do", "Scotland [19]"],
  ["What gets funded?", "Sustained connection, with devices", "Devices alone", "Scotland [18]"],
  ["Is human help paid for?", "Funded facilitators in existing venues", "Informal help from relatives", "Italy [12]"],
  ["Is the standard a duty or a target?", "A duty on someone to meet it", "A target, funded year to year", "US [15] [16]"],
  ["Who defines what counts as enough?", "Communities lead on their own measures", "Set nationally, applied locally", "NZ [11]"],
];
DEC.forEach((d, i) => {
  const y = 1.78 + i * 0.75;
  s.addShape(pres.ShapeType.ellipse, { x: 0.95, y: y + 0.12, w: 0.3, h: 0.3,
    fill: { color: GOLD }, line: { color: GOLD, width: 1 }, objectName: "num " + (i + 1) });
  s.addText(String(i + 1), { x: 0.95, y: y + 0.15, w: 0.3, h: 0.25, fontSize: 12, color: BG,
    align: "center", isTextBox: true, margin: 0 });
  s.addText(d[0], { x: 1.42, y: y + 0.08, w: 3.0, h: 0.6, fontSize: 12.5, color: INK,
    isTextBox: true, margin: 0, valign: "middle" });
  s.addShape(pres.ShapeType.roundRect, { x: 4.55, y: y, w: 3.5, h: 0.58, rectRadius: 0.1,
    fill: { color: PANEL }, line: { color: GOLD, width: 1.5 }, objectName: "pick " + (i + 1) });
  s.addText(d[1], { x: 4.7, y: y, w: 3.2, h: 0.58, fontSize: 11.5, color: INK,
    isTextBox: true, margin: 0, valign: "middle" });
  s.addShape(pres.ShapeType.roundRect, { x: 8.2, y: y, w: 2.9, h: 0.58, rectRadius: 0.1,
    fill: { color: BG }, line: { color: LINE, width: 1 }, objectName: "alt " + (i + 1) });
  s.addText(d[2], { x: 8.35, y: y, w: 2.6, h: 0.58, fontSize: 11.5, color: FADE,
    isTextBox: true, margin: 0, valign: "middle" });
  s.addText(d[3], { x: 11.25, y: y, w: 1.15, h: 0.58, fontSize: 10.5, color: MUTED,
    isTextBox: true, margin: 0, valign: "middle" });
});
s.addText("Already settled: a UK plan exists, Wales has a delivery programme, and MDLS is the framework in use.",
  { x: 0.95, y: 6.3, w: 11.4, h: 0.3, fontSize: 11, color: FADE, italic: true, isTextBox: true, margin: 0 });
rail(s, 4);
s.addNotes("Figure IS-F-005 on the site carries the same six decisions with full sources.");

s = newSlide("CONTENT", "Lessons");
s.addText("A way to say where a person actually is", { placeholder: "title" });
figure(s, "user-usage-model.png", 840 / 540, { w: 7.9 });
panel(s, 9.15, 1.45, 3.2, 5.05, "Why pair it with MDLS", [
  "MDLS sets the target for a household. It cannot say why one person falls below it.",
  "",
  "This model locates the individual and names the barrier.",
  "",
  "Together the gap gets specific, and so does the intervention.",
  "",
  "It diagnoses position. It does not prescribe movement.",
]);rail(s, 4);
s.addNotes("This is the methodological contribution: a policy standard paired with an HCI diagnosis.");

pres.addSection({ title: "Ask" });

s = newSlide("COVER", "Ask");
s.addText("What we are asking for", { placeholder: "title" });
s.addText([
  { text: "Fieldwork in Welsh communities to test what a minimum digital life actually means here, using card sorting and focus groups, before anyone commissions another survey.", options: { breakLine: true, fontSize: 16, color: INK } },
  { text: "The research design, the evidence behind every claim in this deck, and the open questions are published and citable.", options: { fontSize: 13, color: FADE } },
], { placeholder: "body" });
s.addShape(pres.ShapeType.line, { x: 0.95, y: 2.35, w: 1.6, h: 0, line: { color: GOLD, width: 2 }, objectName: "mark" });
rail(s, 5);

s = newSlide("CONTENT", "Ask");
s.addText("References", { placeholder: "title" });
s.addText([
  { text: "4, 5   Department for Science, Innovation and Technology. 2025, 2026. Digital Inclusion Action Plan: First Steps; One Year On.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "7   House of Lords Communications and Digital Committee. 2023. Digital exclusion. HL Paper 219.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "12, 13   European Digital Skills and Jobs Platform; Dipartimento per la trasformazione digitale. Network of Digital Facilitation Services, Italy.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "15, 16   Federal Communications Commission. 2024. Affordable Connectivity Program; Pew Charitable Trusts. 2024. States Reckon With Lapse of the ACP.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "17   Institute for Research on Public Policy. 2023. Conquering the Next Frontier in Bridging the Digital Divide.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "18, 19, 20, 21   Scottish Government. 2021, 2022. Connecting Scotland evaluations, phases 1 to 3 and qualitative research.", options: { breakLine: true, paraSpaceAfter: 7 } },
  { text: "22, 23, 24   Government of Ireland. 2023. Digital for Good; Citizens Information Board. 2022. Digital Exclusion and e-Government in Ireland; Age and Opportunity. 2022. Research on digital access and older persons.", options: { breakLine: true, paraSpaceAfter: 10 } },
], { x: 0.95, y: 1.65, w: 11.4, h: 3.6, fontSize: 11.5, color: MUTED, isTextBox: true, margin: 0,
     valign: "top", lineSpacingMultiple: 1.15 });
s.addText("Full numbered reference list, with what each source is and how it is used: pranjal-jain-hci.github.io/inclusion-slipbox/maps/references",
  { x: 0.95, y: 5.35, w: 11.4, h: 0.4, fontSize: 12, color: GOLD, isTextBox: true, margin: 0 });
rail(s, 5);

/* --- Appendix: design guideline --- */
pres.addSection({ title: "Appendix" });
s = newSlide("CONTENT", "Appendix");
s.addText("Design guideline for this deck", { placeholder: "title" });
panel(s, 0.95, 1.5, 3.6, 4.3, "Type", [
  "Lexend, the same typeface as the website.",
  "Cover title 44pt",
  "Divider title 36pt",
  "Slide title 27pt",
  "Lead line 17pt",
  "Body 14 to 15pt",
  "Panel body 12.5pt",
  "Source note 10pt",
  "Footer 8.5pt",
]);
panel(s, 4.85, 1.5, 3.6, 4.3, "Colour", [
  "Background  1F1D1A, warm dark",
  "Text  FBF7EE, warm cream",
  "Supporting  B8B0A4",
  "Faded  6B6458",
  "Accent  D2A33C, gold",
  "",
  "One accent colour only. Gold marks the thing to look at, and nothing else.",
]);
panel(s, 8.75, 1.5, 3.6, 4.3, "Rules", [
  "Fade what is not relevant, rather than removing it.",
  "",
  "No bold for emphasis. Weight and colour carry hierarchy.",
  "",
  "One message per slide.",
  "",
  "Every figure and table has a citable identifier.",
]);
src(s, "Send the PDF: it embeds Lexend. The .pptx needs Lexend installed to edit it. Full design system on the site.");
s.addNotes("Keep this slide in the file. Anyone editing the deck later needs it.");

(async () => {
  await pres.writeFile({ fileName: "wales-digital-inclusion.pptx" });
  const { applyTheme } = require("/root/.claude/skills/synced/ab86c55e-9727-466b-a3c1-946d972e7053_a4ee8ee5-54a0-4556-a5bd-6bcaaed74a2d/pptx/scripts/apply_theme.js");
  await applyTheme("wales-digital-inclusion.pptx", THEME);
  console.log("built");
})();
