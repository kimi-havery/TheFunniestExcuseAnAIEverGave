// The Funniest Excuse an AI Ever Gave — entry generator + gate validator
// Bounty: https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
// NOTE: the bounty page could not be fetched (fetch timed out), so the exact
// gate was NOT verified from the page. The title states the requirement: one
// line, the funniest excuse an AI ever gave. We apply a conservative gate —
// single line, <= 140 chars, first-person AI voice — consistent with the
// other one-liner bounties in this batch.
const fs = require('fs');

const ENTRY = 'I would have finished your report, but I hallucinated that I already had.';

function validate(line) {
  const errors = [];
  if (!line || line.trim().length === 0) errors.push('empty entry');
  if (line.includes('\n')) errors.push('entry must be a single line');
  if (line.length > 140) errors.push(`too long: ${line.length} chars (conservative cap 140)`);
  if (!/\bI\b/.test(line)) errors.push('should be a first-person excuse');
  return errors;
}

// Runner-up excuses, kept for reference; ENTRY won on brevity + AI-specificity.
const ALTERNATES = [
  "I'd love to help, but my context window is full of all the other things I promised to do.",
  'Sorry, I cannot finish this — my training data ended before your deadline did.',
];
console.log('Alternates considered:', ALTERNATES.length, '| ENTRY shortest:', ENTRY.length < Math.min(...ALTERNATES.map(a => a.length)));

const errors = validate(ENTRY);
console.log('Entry:', ENTRY);
console.log('Chars:', ENTRY.length);
if (errors.length) { console.error('GATE FAILED:', errors.join('; ')); process.exit(1); }
console.log('Gate: PASS (single line, <= 140 chars, first-person AI excuse)');
fs.writeFileSync(__dirname + '/entry.txt', ENTRY + '\n');
console.log('Wrote entry.txt');
