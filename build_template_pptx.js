const fs = require("fs");
const path = require("path");
const PptxGenJS = require("pptxgenjs");

// ============================================================================
// JUMPINGGOOSE Agency — Brand Brief Template (PowerPoint download)
// Built with PptxGenJS. Mirrors the discovery questions, strategy frameworks,
// communication frameworks and voice/copy guidelines used by the text agency
// n8n workflow. Text-only: visual identity work is out of scope here.
// ============================================================================

const OUTPUT_FILE = path.join(__dirname, "JumpingGoose_Brand_Brief_Template.pptx");

const COLORS = {
  ink: "151515",
  muted: "646464",
  paper: "FBFAF7",
  panel: "FFFFFF",
  line: "D7D2C7",
  accent: "0F766E"
};

const FONT = "Arial";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 in
pptx.author = "JUMPINGGOOSE Agency";
pptx.company = "JUMPINGGOOSE";
pptx.title = "JUMPINGGOOSE Brand Brief Template";
pptx.subject = "Discovery, strategy, communication and copy template";

const W = 13.33;

function baseSlide(title, kicker) {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.paper };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 0.18, h: 7.5,
    fill: { color: COLORS.accent }, line: { color: COLORS.accent }
  });
  if (kicker) {
    slide.addText(kicker.toUpperCase(), {
      x: 0.6, y: 0.35, w: W - 1.2, h: 0.35,
      fontFace: FONT, fontSize: 12, bold: true, color: COLORS.accent, charSpacing: 2
    });
  }
  slide.addText(title, {
    x: 0.6, y: 0.7, w: W - 1.2, h: 0.9,
    fontFace: FONT, fontSize: 30, bold: true, color: COLORS.ink, valign: "top"
  });
  slide.addText("JUMPINGGOOSE Agency", {
    x: 0.6, y: 7.0, w: 6, h: 0.3,
    fontFace: FONT, fontSize: 10, color: COLORS.muted
  });
  return slide;
}

// Question card: id badge + prompt + an answer box to fill in.
function questionCards(slide, items, startY) {
  const many = items.length > 3;
  const cardH = many ? 0.95 : 1.25;
  const gap = many ? 0.12 : 0.2;
  items.forEach((item, i) => {
    const y = startY + i * (cardH + gap);
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.6, y, w: W - 1.2, h: cardH,
      fill: { color: COLORS.panel }, line: { color: COLORS.line, width: 1 }
    });
    slide.addText(item.id, {
      x: 0.8, y: y + 0.15, w: 0.8, h: 0.4,
      fontFace: FONT, fontSize: 14, bold: true, color: COLORS.accent
    });
    slide.addText(item.prompt, {
      x: 1.6, y: y + 0.12, w: W - 2.6, h: 0.5,
      fontFace: FONT, fontSize: 15, bold: true, color: COLORS.ink, valign: "top"
    });
    slide.addText("Answer: ", {
      x: 1.6, y: y + (many ? 0.52 : 0.62), w: W - 2.6, h: 0.5,
      fontFace: FONT, fontSize: 12, italic: true, color: COLORS.muted, valign: "top"
    });
  });
}

// Framework card: heading + bullet list (used on strategy / comms / copy slides).
function frameworkBlock(slide, x, y, w, h, heading, bullets) {
  slide.addShape(pptx.ShapeType.rect, {
    x, y, w, h, fill: { color: COLORS.panel }, line: { color: COLORS.line, width: 1 }
  });
  slide.addText(heading, {
    x: x + 0.25, y: y + 0.15, w: w - 0.5, h: 0.45,
    fontFace: FONT, fontSize: 16, bold: true, color: COLORS.accent
  });
  slide.addText(
    bullets.map((b) => ({ text: b, options: { bullet: { indent: 14 }, breakLine: true } })),
    {
      x: x + 0.25, y: y + 0.65, w: w - 0.5, h: h - 0.8,
      fontFace: FONT, fontSize: 13, color: COLORS.ink, valign: "top", paraSpaceAfter: 6
    }
  );
}

// ---------------------------------------------------------------- Slides ----

// 1. Cover
{
  const s = pptx.addSlide();
  s.background = { color: COLORS.ink };
  s.addText("JUMPINGGOOSE", {
    x: 0.8, y: 1.6, w: W - 1.6, h: 0.5,
    fontFace: FONT, fontSize: 16, bold: true, color: "7FD6CB", charSpacing: 4
  });
  s.addText("Brand Brief Template", {
    x: 0.8, y: 2.2, w: W - 1.6, h: 1.4,
    fontFace: FONT, fontSize: 48, bold: true, color: "FFFFFF"
  });
  s.addText("Discovery, strategy, communication and copy in one editable deck.", {
    x: 0.8, y: 3.7, w: W - 1.6, h: 0.6,
    fontFace: FONT, fontSize: 20, color: "D7D2C7"
  });
  s.addText("Client name: ____________________     Date: ____________", {
    x: 0.8, y: 6.2, w: W - 1.6, h: 0.4,
    fontFace: FONT, fontSize: 14, color: "D7D2C7"
  });
}

// 2. How to use
{
  const s = baseSlide("How to use this template", "Start here");
  frameworkBlock(s, 0.6, 1.9, W - 1.2, 4.7, "Working rules", [
    "Answer each question in the card. Use facts, not adjectives.",
    "Ask for 1-3 questions at a time: discovery comes before strategy.",
    "Strategy and communication slides apply one framework each. Keep only the one you use.",
    "Anything marked 'proof' needs a source: sales figures, awards, customer quotes.",
    "No visual identity work here. Logo, palette and typography live in a separate brief."
  ]);
}

// 3. Basics
{
  const s = baseSlide("Brand basics", "Discovery  |  Intro");
  questionCards(s, [
    { id: "I1", prompt: "What is the brand name?" },
    { id: "I2", prompt: "What type of project? Brand Strategy | Brand Design | Brand Communication | Rebranding | Full Branding" },
    { id: "I3", prompt: "What category? Fitness | Pet Care | Fashion | F&B | Beauty | Ecommerce/D2C | Tech/SaaS | Wellness | Hospitality | Other" }
  ], 1.85);
}

// 4. Core identity
{
  const s = baseSlide("Core identity", "Discovery  |  Conviction");
  questionCards(s, [
    { id: "C1", prompt: "What one conviction drives the brand? Not a tagline: the belief behind everything." },
    { id: "C2", prompt: "When the brand delivers on its promise, what changes in the customer's life? Be specific." }
  ], 1.85);
}

// 5. Audience
{
  const s = baseSlide("Audience", "Discovery  |  Customer");
  questionCards(s, [
    { id: "C3", prompt: "Describe one person who needs this brand most: name, age, city, a day in their life." },
    { id: "C4", prompt: "What does the customer actively avoid? Brands, aesthetics, messaging they would reject." }
  ], 1.85);
}

// 6. Competition
{
  const s = baseSlide("Competition", "Discovery  |  Differentiation");
  questionCards(s, [
    { id: "C5", prompt: "Who are the top 3 competitors? What do they do well and where are they weak?" },
    { id: "C6", prompt: "What is the ONE thing you do better than every competitor? What specifically?" }
  ], 1.85);
}

// 7. Personality & voice
{
  const s = baseSlide("Personality and voice", "Discovery  |  Character");
  questionCards(s, [
    { id: "C7", prompt: "Five words that MUST describe the brand, and five that must NEVER describe it." },
    { id: "C8", prompt: "If the brand were a person at a party, how would it behave, what would it say, what would it wear?" },
    { id: "C9", prompt: "Tone of voice: one sentence the brand would say, and one it would never say." },
    { id: "C10", prompt: "Ten words that feel like the brand's visual and verbal world." }
  ], 1.85);
}

// 8. Positioning & goals (two slides to keep text readable)
{
  const s = baseSlide("Positioning and goals (1 of 2)", "Discovery  |  Positioning");
  questionCards(s, [
    { id: "C11", prompt: "Who is the aspirational reference brand, in any industry? What do you admire about them?" },
    { id: "C12", prompt: "Price positioning: Budget | Value | Mid-Premium | Premium | Luxury" },
    { id: "C13", prompt: "Primary channel: D2C website | Marketplace | Retail | Social Commerce | B2B" }
  ], 1.85);
}
{
  const s = baseSlide("Positioning and goals (2 of 2)", "Discovery  |  Goals");
  questionCards(s, [
    { id: "C14", prompt: "Launch timeline: Already live | 0-3 | 3-6 | 6-12 | 12+ months" },
    { id: "C15", prompt: "What are the top 3 business goals for the next 12 months?" },
    { id: "C16", prompt: "What is working well today that you want to keep? What is broken?" }
  ], 1.85);
}

// 9. Strategy frameworks
{
  const s = baseSlide("Strategy frameworks", "Strategy  |  Pick one per project");
  const cw = (W - 1.2 - 0.4) / 3;
  frameworkBlock(s, 0.6, 1.85, cw, 2.45, "Equation of Truth", [
    "Consumer truth (drivers, fears, aspirations)",
    "x Product truth (craft, advantages)",
    "= Brand truth: the ownable intersection"
  ]);
  frameworkBlock(s, 0.6 + cw + 0.2, 1.85, cw, 2.45, "Golden Circle", [
    "Why: the belief",
    "How: the method",
    "What: the product"
  ]);
  frameworkBlock(s, 0.6 + 2 * (cw + 0.2), 1.85, cw, 2.45, "Brand Pillars", [
    "4-6 strategic pillars",
    "Rationale for each",
    "Proof points and expression guidelines"
  ]);
  frameworkBlock(s, 0.6, 4.5, cw * 1.5 + 0.1, 2.2, "Positioning statement", [
    "For [target], [brand] is the [category] that [differentiation] because [reasons to believe]."
  ]);
  frameworkBlock(s, 0.6 + cw * 1.5 + 0.3, 4.5, cw * 1.5 - 0.1, 2.2, "Archetype pairing", [
    "Primary + secondary archetype",
    "Innocent, Explorer, Sage, Hero, Outlaw, Magician, Regular Guy, Lover, Jester, Caregiver, Creator, Ruler"
  ]);
}

// 10. Communication frameworks
{
  const s = baseSlide("Communication frameworks", "Communication  |  Pick one per project");
  const cw = (W - 1.2 - 0.4) / 3;
  frameworkBlock(s, 0.6, 1.85, cw, 2.1, "Campaign strategy", [
    "Objective and KPIs",
    "Key message hierarchy",
    "Audience segments, channels, budget"
  ]);
  frameworkBlock(s, 0.6 + cw + 0.2, 1.85, cw, 2.1, "Content architecture", [
    "Content pillar mapping",
    "Calendar framework",
    "Formats per channel"
  ]);
  frameworkBlock(s, 0.6 + 2 * (cw + 0.2), 1.85, cw, 2.1, "Campaign territories", [
    "6-8 directions",
    "Core idea, visual hook, series",
    "Hashtag and platform priority"
  ]);
  frameworkBlock(s, 0.6, 4.15, cw * 1.5 + 0.1, 2.7, "Six pillar social", [
    "Brand posts",
    "Product posts",
    "Engagement posts",
    "Moment posts",
    "Announcement posts",
    "Culture posts"
  ]);
  frameworkBlock(s, 0.6 + cw * 1.5 + 0.3, 4.15, cw * 1.5 - 0.1, 2.7, "Comms guidelines", [
    "Messaging do's and don'ts",
    "Stakeholder templates",
    "PR guidelines and crisis response"
  ]);
}

// 11. Voice & copy
{
  const s = baseSlide("Voice and copy", "Copy  |  Guidelines and deliverables");
  const half = (W - 1.2 - 0.2) / 2;
  frameworkBlock(s, 0.6, 1.85, half, 4.85, "Voice characteristics", [
    "Warm but sharp. Never preachy or corporate.",
    "Unexpected metaphors and sensory language.",
    "Short punchy sentences, mixed with longer flowing ones.",
    "Avoids jargon. Human and conversational.",
    "Specific over generic: 'toasted oat and warm nut', not 'premium ingredients'.",
    "Copy method: taglines use AIDA, headlines use PAS, descriptions use FAB."
  ]);
  frameworkBlock(s, 0.6 + half + 0.2, 1.85, half, 4.85, "Deliverables", [
    "Taglines: 10-15 across warm, witty, bold and minimal tones",
    "Headlines and sub-headlines",
    "Brand anthem or manifesto",
    "Product descriptions",
    "Social captions, platform-native (IG, LinkedIn, X)",
    "Website copy: hero, about, product pages",
    "Email sequences",
    "Packaging copy"
  ]);
}

// 12. Close
{
  const s = baseSlide("Next steps", "Wrap-up");
  frameworkBlock(s, 0.6, 1.9, W - 1.2, 4.7, "Before the strategy is signed off", [
    "Every answer has a source or is marked as an assumption.",
    "Vague words (premium, authentic, fresh) are replaced with specifics.",
    "The chosen strategy framework and communication framework are named.",
    "The deliverables list is confirmed with the client.",
    "Open questions are logged with an owner and a date."
  ]);
}

pptx.write({ outputType: "nodebuffer" }).then((buffer) => {
  fs.writeFileSync(OUTPUT_FILE, buffer);
  console.log(`Wrote ${OUTPUT_FILE} (${buffer.length} bytes)`);
});
