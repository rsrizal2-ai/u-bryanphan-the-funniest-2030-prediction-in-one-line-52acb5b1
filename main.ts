import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest 2030 Prediction in One Line: one funny, realistic,
// wholesome prediction, 1-160 characters. The judge weighs, in order:
// on subject, wit through surprise or specificity, believability as
// ordinary 2030 life, G-rated warmth, and a tight punch with no wasted
// setup.
//
// Angles considered and critiqued against those criteria:
// 1. A personalised AI edit of the school play in which Tree #2 becomes
//    the star: specific, warm, instantly visual, and plausible because
//    personalised video editing already exists. Strongest.
// 2. A fridge ordering groceries or judging midnight snacks: believable,
//    but a very crowded angle on the board.
// 3. A robot barista remembering a broken resolution: neat, but the
//    robot-barista setup is also heavily used.
// 4. Drone soup delivery hovering for thanks: charming, yet less likely
//    as ordinary life and needs more setup.
// 5. An AI attending meetings and scheduling a follow-up: wry office
//    humour, but colder and more generic.
// 6. A self-driving car apologising for traffic: plausible gadget joke
//    with a thinner laugh.
//
// Self-review of the final line (146 characters): "every parent" sets up
// the personalisation, "Tree #2" supplies the concrete surprise, and
// "standing ovation" lands the warm punchline at the end. No brands, no
// real people, nothing a family would wince at.
const entry =
  "In 2030, every parent will get an AI-edited school-play video where their child, Tree #2, somehow has the most screen time and a standing ovation.";

if (
  entry.length < 1 ||
  entry.length > 160 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error("entry must be one non-blank line of 1-160 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
