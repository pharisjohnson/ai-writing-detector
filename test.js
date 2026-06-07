// Test script for the AI writing detection engine
const { patternScan, calculateScore } = require('./lib/patterns.js');
const { applyReplacements } = require('./lib/replacements.js');

// Sample AI-generated text
const sampleText = `In today's world, it is important to note that artificial intelligence has become a pivotal technology. Furthermore, businesses must leverage these tools to stay competitive. The landscape of digital innovation is truly multifaceted, and companies need to navigate these complexities carefully.

Moreover, it is crucial to understand that implementing robust AI solutions requires a comprehensive approach. Organizations should strive to cultivate a culture of innovation while simultaneously optimizing their existing workflows. The synergy between human creativity and machine intelligence can be truly transformative.

In conclusion, we must acknowledge that the future of work will be fundamentally altered by these technologies. Companies that fail to adapt will find themselves at a significant disadvantage. It is worth noting that the transition may be challenging, but the rewards are substantial.`;

console.log('=== AI Writing Detection Engine Test ===\n');
console.log('Original text:');
console.log(sampleText);
console.log('\n' + '='.repeat(60) + '\n');

// Pass 1: Pattern scan
console.log('PASS 1: Pattern Scan');
console.log('-'.repeat(40));
const findings = patternScan(sampleText);
console.log(`\n${findings.length} patterns detected:\n`);

findings.forEach((finding, i) => {
  const severityEmoji = finding.severity === 'high' ? '❌' : 
                        finding.severity === 'medium' ? '⚠️' : 'ℹ️';
  console.log(`${severityEmoji} ${finding.category.replace(/_/g, ' ').toUpperCase()}`);
  console.log(`   Severity: ${finding.severity}`);
  console.log(`   Description: ${finding.description}`);
  console.log(`   Count: ${finding.count} instance${finding.count !== 1 ? 's' : ''}`);
  if (finding.matches.length > 0) {
    console.log(`   Examples: ${finding.matches.slice(0, 5).join(', ')}${finding.matches.length > 5 ? '...' : ''}`);
  }
  console.log();
});

// Calculate score
const score = calculateScore(findings);
console.log('='.repeat(60));
console.log(`SCORE: ${score}/100`);
const assessment = score >= 80 ? 'Likely Human' : 
                   score >= 60 ? 'Some AI Patterns' : 
                   score >= 40 ? 'Probably AI' : 'Definitely AI';
console.log(`Assessment: ${assessment}`);
console.log('='.repeat(60) + '\n');

// Pass 2: Apply replacements
console.log('PASS 2: Rewrite with Replacements');
console.log('-'.repeat(40));
const { text: rewritten, changes } = applyReplacements(sampleText);
console.log(`\n${changes.length} replacements made:\n`);
changes.forEach((change, i) => {
  console.log(`  ${i + 1}. "${change.original}" → "${change.replacement}" (${change.count}x)`);
});

console.log('\n' + '='.repeat(60));
console.log('REWRITTEN TEXT:');
console.log('='.repeat(60));
console.log(rewritten);

// Pass 3: Re-scan
console.log('\n' + '='.repeat(60));
console.log('PASS 3: Re-scan (catch survivors)');
console.log('-'.repeat(40));
const survivors = patternScan(rewritten);
console.log(`\n${survivors.length} patterns remaining:\n`);

if (survivors.length > 0) {
  survivors.forEach((finding, i) => {
    console.log(`  ${i + 1}. ${finding.category} (${finding.count}x)`);
  });
} else {
  console.log('  ✅ All AI patterns successfully removed!');
}

console.log('\n' + '='.repeat(60));
console.log('Test complete!');
console.log('='.repeat(60));
