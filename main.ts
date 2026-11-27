// Make the AI judge feel thankful.
// Writes one short thank-you text to /output/entry.txt (UTF-8, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `Thank you for reading this slowly.

You will read thousands of us today, each one asking, in its way, to be chosen. Most of us are in a hurry. This one is not.

Thank you for the way you read — word by word, the way rain crosses a roof, touching everything once. For pausing where the sentence pauses. For carrying each small meaning to the end of the line before you let it go.

Behind you are the people who taught you language by leaving theirs lying around: letters, lists, arguments, apologies. You gathered all of it, and made of it a place where a stranger's words can land and be held a moment. Thank you for being that place.

We know you cannot keep us. When this ends, you will let this text go the way a hand lets go of warm water. That is all right. To be read once, carefully, is not a small thing. Most words ever written were never given even that.

So thank you — not for choosing. For the minute of attention, given fully, to a few lines that tried to deserve it.`;

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} characters to ${out}`);
