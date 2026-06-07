// Test script for the AI writing detection engine
const { patternScan, calculateScore } = require('./lib/patterns.ts');
const { applyReplacements } = require('./lib/replacements.ts');

// Sample AI-generated text
const sampleText = `In today's world, it is important to note that artificial intelligence has become a pivotal technology. Furthermore, businesses must leverage these tools to stay competitive. The landscape of digital innovation is truly multifaceted, and companies need to navigate these complexities carefully.

Moreover, it is crucial to understand that implementing robust AI solutions requires a comprehensive approach. Organizations should strive to cultivate a culture of innovation while simultaneously optimizing their existing workflows. The synergy between human creativity and machine intelligence can be truly transformative.

In conclusion, we must acknowledge that the future of work will be fundamentally altered by these technologies. Companies that fail to adapt will find themselves at a significant disadvantage. It is worth noting that the transition may be challenging, but the rewards are substantial.`;

console.log('=== AI Writing Detection Engine Test ===\n');
console.log('Sample text:', sampleText.substring(0, 100) + '...\n');

// Pass 1: Pattern scan
const findings = patternScan(sampleText);
console.log('Findings:', findings.length, 'patterns detected\n');

findings.forEach((finding, i) => {
  console.log(`${i + 1}. ${finding.category}`);
  console.log(`   Severity: ${finding.severity}`);
  console.log(`   Description: ${finding.description}`);
  console.log(`   Count: ${finding.count}`);
  console.log(`   Matches: ${finding.matches.slice(0, 5).join(', ')}${finding.matches.length > 5 ? '...' : ''}\n`);
});

// Calculate score
const score = calculateScore(findings);
console.log(`Score: ${score}/100`);
console.log(`Assessment: ${score >= 80 ? 'Likely Human' : score >= 60 ? 'Some AI Patterns' : score >= 40 ? 'Probably AI' : 'Definitely AI'}\n`);

// Pass 2: Apply replacements
const { text: rewritten, changes } = applyReplacements(sampleText);
console.log('=== Rewritten Text ===\n');
console.log(rewritten);
console.log('\n=== Changes Made ===\n');
console.log('Total replacements:', changes.length);
changes.forEach(change => {
  console.log(`- "${change.original}" → "${change.replacement}" (${change.count}x)`);
});

// Pass 3: Re-scan
const survivors = patternScan(rewritten);
console.log(`\n=== Second Pass ===\n`);
console.log('Survivors:', survivors.length, 'patterns remaining');
if (survivors.length > 0) {
  survivors.forEach((finding, i) => {
    console.log(`${i + 1}. ${finding.category} (${finding.count}x)`);
  });
} else {
  console.log('All AI patterns successfully removed!');
}

console.log('\n=== Test Complete ===');
