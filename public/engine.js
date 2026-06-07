const AI_PATTERNS = [
  {
    category: 'hollow_intensifiers',
    description: 'Intensifiers that dont add meaning (very, really, quite)',
    severity: 'low',
    type: 'word_list',
    patterns: ['very', 'really', 'quite', 'rather', 'fairly', 'extremely', 'incredibly', 'remarkably', 'particularly', 'especially'],
    maxAllowed: 2
  },
  {
    category: 'formulaic_transitions',
    description: 'Overused transition phrases',
    severity: 'medium',
    type: 'word_list',
    patterns: ['in conclusion', 'furthermore', 'moreover', 'additionally', 'in addition', 'consequently', 'as a result', 'therefore', 'thus', 'hence'],
    maxAllowed: 1
  },
  {
    category: 'em_dash_overuse',
    description: 'More than 3 em dashes per 500 words',
    severity: 'medium',
    type: 'regex',
    regex: /\u2014/g,
    threshold: 3
  },
  {
    category: 'ai_fillers',
    description: 'Common AI-generated filler words',
    severity: 'high',
    type: 'word_list',
    patterns: ['delve', 'tapestry', 'landscape', 'navigate', 'robust', 'dynamic', 'seamless', 'holistic', 'comprehensive', 'multifaceted', 'intricate', 'leverage', 'utilize', 'facilitate', 'foster', 'cultivate', 'pivotal', 'crucial', 'paramount', 'integral'],
    maxAllowed: 0
  },
  {
    category: 'hedging_language',
    description: 'Hedging phrases that weaken writing',
    severity: 'medium',
    type: 'word_list',
    patterns: ['it is important to note', 'it should be noted', 'it is worth noting', 'it is essential to understand', 'it is crucial to recognize', 'one could argue', 'some might say'],
    maxAllowed: 0
  },
  {
    category: 'perfect_grammar',
    description: 'Suspiciously perfect grammar (no contractions)',
    severity: 'low',
    type: 'metric',
    threshold: 0.95
  },
  {
    category: 'repetitive_structure',
    description: 'Sentences start with similar patterns',
    severity: 'medium',
    type: 'metric',
    threshold: 0.4
  },
  {
    category: 'uniform_paragraphs',
    description: 'Paragraphs are too similar in length',
    severity: 'low',
    type: 'metric',
    threshold: 0.25
  },
  {
    category: 'buzzword_density',
    description: 'Corporate buzzwords and jargon',
    severity: 'medium',
    type: 'word_list',
    patterns: ['synergy', 'paradigm', 'ecosystem', 'stakeholder', 'deliverables', 'actionable', 'scalable', 'sustainable', 'innovative', 'disruptive', 'optimization', 'streamline', 'alignment', 'bandwidth', 'circle back', 'move the needle', 'boil the ocean'],
    maxAllowed: 2
  },
  {
    category: 'passive_voice',
    description: 'Excessive passive voice constructions',
    severity: 'low',
    type: 'regex',
    regex: /\b(is|are|was|were|been|being|has been|have been|had been)\s+\w+ed\b/gi,
    threshold: 5
  },
  {
    category: 'unnecessary_adverbs',
    description: 'Adverbs ending in -ly that add no value',
    severity: 'low',
    type: 'regex',
    regex: /\b\w+ly\b/g,
    threshold: 8
  },
  {
    category: 'generic_openers',
    description: 'Generic paragraph openers',
    severity: 'medium',
    type: 'word_list',
    patterns: ['in todays world', 'in recent years', 'with the advent of', 'in the modern era', 'as we know', 'it goes without saying', 'needless to say', 'at the end of the day'],
    maxAllowed: 0
  },
  {
    category: 'listicle_format',
    description: 'Excessive numbered lists or bullet points',
    severity: 'low',
    type: 'regex',
    regex: /^\s*(\d+\.|[-\*]\s)/gm,
    threshold: 10
  }
];

const REPLACEMENT_TABLE = [
  { ai: 'delve', human: 'explore' },
  { ai: 'delving', human: 'exploring' },
  { ai: 'tapestry', human: 'mix' },
  { ai: 'landscape', human: 'scene' },
  { ai: 'navigate', human: 'handle' },
  { ai: 'navigating', human: 'handling' },
  { ai: 'robust', human: 'strong' },
  { ai: 'dynamic', human: 'changing' },
  { ai: 'seamless', human: 'smooth' },
  { ai: 'holistic', human: 'full' },
  { ai: 'comprehensive', human: 'full' },
  { ai: 'exhaustive', human: 'full' },
  { ai: 'multifaceted', human: 'many-sided' },
  { ai: 'intricate', human: 'complex' },
  { ai: 'leverage', human: 'use' },
  { ai: 'leveraging', human: 'using' },
  { ai: 'utilize', human: 'use' },
  { ai: 'utilizing', human: 'using' },
  { ai: 'facilitate', human: 'help' },
  { ai: 'foster', human: 'grow' },
  { ai: 'cultivate', human: 'grow' },
  { ai: 'pivotal', human: 'key' },
  { ai: 'crucial', human: 'key' },
  { ai: 'paramount', human: 'key' },
  { ai: 'integral', human: 'key' },
  { ai: 'endeavor', human: 'try' },
  { ai: 'strive', human: 'try' },
  { ai: 'underscore', human: 'show' },
  { ai: 'highlight', human: 'show' },
  { ai: 'illustrate', human: 'show' },
  { ai: 'demonstrate', human: 'show' },
  { ai: 'elucidate', human: 'explain' },
  { ai: 'shed light on', human: 'explain' },
  { ai: 'in the realm of', human: 'in' },
  { ai: 'in the context of', human: 'in' },
  { ai: 'in terms of', human: 'in' },
  { ai: 'with regard to', human: 'about' },
  { ai: 'regarding', human: 'about' },
  { ai: 'concerning', human: 'about' },
  { ai: 'pertaining to', human: 'about' },
  { ai: 'notwithstanding', human: 'despite' },
  { ai: 'nevertheless', human: 'but' },
  { ai: 'nonetheless', human: 'but' },
  { ai: 'however', human: 'but' },
  { ai: 'conversely', human: 'but' },
  { ai: 'on the other hand', human: 'but' },
  { ai: 'in contrast', human: 'but' },
  { ai: 'whereas', human: 'while' },
  { ai: 'thus', human: 'so' },
  { ai: 'therefore', human: 'so' },
  { ai: 'hence', human: 'so' },
  { ai: 'consequently', human: 'so' },
  { ai: 'as a result', human: 'so' },
  { ai: 'accordingly', human: 'so' },
  { ai: 'subsequently', human: 'then' },
  { ai: 'thereafter', human: 'then' },
  { ai: 'previously', human: 'before' },
  { ai: 'aforementioned', human: 'that' },
  { ai: 'aforesaid', human: 'that' },
  { ai: 'the former', human: 'the first' },
  { ai: 'the latter', human: 'the second' },
  { ai: 'respectively', human: 'each' },
  { ai: 'collectively', human: 'together' },
  { ai: 'individually', human: 'each' },
  { ai: 'mutually', human: 'both' },
  { ai: 'reciprocally', human: 'both' },
  { ai: 'synergistically', human: 'together' },
  { ai: 'meticulously', human: 'carefully' },
  { ai: 'rigorously', human: 'strictly' },
  { ai: 'stringently', human: 'strictly' },
  { ai: 'diligently', human: 'carefully' },
  { ai: 'scrutinize', human: 'check' },
  { ai: 'examine', human: 'check' },
  { ai: 'assess', human: 'check' },
  { ai: 'evaluate', human: 'check' },
  { ai: 'appraise', human: 'check' },
  { ai: 'ascertain', human: 'find' },
  { ai: 'determine', human: 'find' },
  { ai: 'identify', human: 'find' },
  { ai: 'pinpoint', human: 'find' },
  { ai: 'discern', human: 'see' },
  { ai: 'perceive', human: 'see' },
  { ai: 'recognize', human: 'see' },
  { ai: 'comprehend', human: 'understand' },
  { ai: 'grasp', human: 'understand' },
  { ai: 'fathom', human: 'understand' },
  { ai: 'conceive', human: 'think' },
  { ai: 'envision', human: 'imagine' },
  { ai: 'contemplate', human: 'think' },
  { ai: 'ponder', human: 'think' },
  { ai: 'reflect', human: 'think' },
  { ai: 'deliberate', human: 'think' },
  { ai: 'muse', human: 'think' },
  { ai: 'ruminate', human: 'think' },
  { ai: 'meditate', human: 'think' },
  { ai: 'cogitate', human: 'think' },
  { ai: 'speculate', human: 'guess' },
  { ai: 'postulate', human: 'guess' },
  { ai: 'hypothesize', human: 'guess' },
  { ai: 'theorize', human: 'guess' },
  { ai: 'conjecture', human: 'guess' },
  { ai: 'surmise', human: 'guess' },
  { ai: 'presume', human: 'assume' },
  { ai: 'suppose', human: 'assume' },
  { ai: 'infer', human: 'guess' },
  { ai: 'deduce', human: 'figure' },
  { ai: 'extrapolate', human: 'guess' },
  { ai: 'extrapolating', human: 'guessing' },
  { ai: 'extrapolated', human: 'guessed' },
  { ai: 'implement', human: 'do' },
  { ai: 'implementing', human: 'doing' },
  { ai: 'implementation', human: 'doing' },
  { ai: 'optimize', human: 'improve' },
  { ai: 'optimizing', human: 'improving' },
  { ai: 'enhance', human: 'improve' },
  { ai: 'enhancing', human: 'improving' },
  { ai: 'augment', human: 'add' },
  { ai: 'augmenting', human: 'adding' },
  { ai: 'streamline', human: 'simplify' },
  { ai: 'streamlining', human: 'simplifying' },
  { ai: 'expedite', human: 'speed up' },
  { ai: 'expediting', human: 'speeding up' },
  { ai: 'ameliorate', human: 'improve' },
  { ai: 'ameliorating', human: 'improving' },
  { ai: 'mitigate', human: 'reduce' },
  { ai: 'mitigating', human: 'reducing' },
  { ai: 'remediate', human: 'fix' },
  { ai: 'remediating', human: 'fixing' },
  { ai: 'rectify', human: 'fix' },
  { ai: 'rectifying', human: 'fixing' },
  { ai: 'alleviate', human: 'ease' },
  { ai: 'alleviating', human: 'easing' },
  { ai: 'bolster', human: 'strengthen' },
  { ai: 'bolstering', human: 'strengthening' },
  { ai: 'fortify', human: 'strengthen' },
  { ai: 'fortifying', human: 'strengthening' },
  { ai: 'reinforce', human: 'strengthen' },
  { ai: 'reinforcing', human: 'strengthening' },
  { ai: 'consolidate', human: 'combine' },
  { ai: 'consolidating', human: 'combining' },
  { ai: 'synthesize', human: 'combine' },
  { ai: 'synthesizing', human: 'combining' },
  { ai: 'integrate', human: 'combine' },
  { ai: 'integrating', human: 'combining' },
  { ai: 'embed', human: 'put' },
  { ai: 'embedding', human: 'putting' },
  { ai: 'incorporate', human: 'include' },
  { ai: 'incorporating', human: 'including' },
  { ai: 'encompass', human: 'include' },
  { ai: 'encompassing', human: 'including' },
  { ai: 'encapsulate', human: 'capture' },
  { ai: 'encapsulating', human: 'capturing' },
  { ai: 'epitomize', human: 'show' },
  { ai: 'epitomizing', human: 'showing' },
  { ai: 'embody', human: 'show' },
  { ai: 'embodying', human: 'showing' },
  { ai: 'personify', human: 'show' },
  { ai: 'personifying', human: 'showing' },
  { ai: 'symbolize', human: 'show' },
  { ai: 'symbolizing', human: 'showing' },
  { ai: 'signify', human: 'show' },
  { ai: 'signifying', human: 'showing' },
  { ai: 'denote', human: 'show' },
  { ai: 'denoting', human: 'showing' },
  { ai: 'connote', human: 'suggest' },
  { ai: 'connoting', human: 'suggesting' },
  { ai: 'imply', human: 'suggest' },
  { ai: 'implying', human: 'suggesting' },
  { ai: 'allude', human: 'hint' },
  { ai: 'alluding', human: 'hinting' },
  { ai: 'intimate', human: 'hint' },
  { ai: 'intimating', human: 'hinting' },
  { ai: 'insinuate', human: 'hint' },
  { ai: 'insinuating', human: 'hinting' }
];

function patternScan(text) {
  const findings = [];
  const words = text.toLowerCase().split(/\s+/);
  const wordCount = words.length;
  
  for (const pattern of AI_PATTERNS) {
    if (pattern.type === 'word_list' && pattern.patterns) {
      const matches = [];
      
      for (const word of pattern.patterns) {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        const wordMatches = text.match(regex);
        if (wordMatches) {
          matches.push(...wordMatches);
        }
      }
      
      if (matches.length > 0) {
        const maxAllowed = pattern.maxAllowed || 0;
        const severity = matches.length > maxAllowed * 2 
          ? 'high' 
          : matches.length > maxAllowed 
            ? 'medium' 
            : 'low';
        
        findings.push({
          category: pattern.category,
          description: pattern.description,
          severity,
          matches: [...new Set(matches)],
          count: matches.length
        });
      }
    } else if (pattern.type === 'regex' && pattern.regex) {
      const matches = text.match(pattern.regex);
      if (matches && matches.length > (pattern.threshold || 0)) {
        findings.push({
          category: pattern.category,
          description: pattern.description,
          severity: pattern.severity,
          matches: matches.slice(0, 10),
          count: matches.length
        });
      }
    } else if (pattern.type === 'metric') {
      if (pattern.category === 'perfect_grammar') {
        const contractionCount = (text.match(/\b\w+n't\b/gi) || []).length;
        const grammarScore = 1 - (contractionCount / wordCount);
        
        if (grammarScore > (pattern.threshold || 0.95)) {
          findings.push({
            category: pattern.category,
            description: pattern.description,
            severity: 'low',
            matches: ['No contractions detected'],
            count: Math.round(grammarScore * 100)
          });
        }
      } else if (pattern.category === 'repetitive_structure') {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const starters = sentences.map(s => {
          const words = s.trim().split(/\s+/);
          return words[0]?.toLowerCase() || '';
        });
        
        const uniqueStarters = new Set(starters).size;
        const variety = uniqueStarters / starters.length;
        
        if (variety < (pattern.threshold || 0.4)) {
          findings.push({
            category: pattern.category,
            description: pattern.description,
            severity: 'medium',
            matches: starters.slice(0, 5),
            count: Math.round((1 - variety) * 100)
          });
        }
      } else if (pattern.category === 'uniform_paragraphs') {
        const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
        if (paragraphs.length > 2) {
          const lengths = paragraphs.map(p => p.split(/\s+/).length);
          const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
          const variance = lengths.reduce((sum, len) => sum + Math.pow(len - avg, 2), 0) / lengths.length;
          const cv = Math.sqrt(variance) / avg;
          
          if (cv < (pattern.threshold || 0.25)) {
            findings.push({
              category: pattern.category,
              description: pattern.description,
              severity: 'low',
              matches: lengths.map(l => `${l} words`),
              count: Math.round(cv * 100)
            });
          }
        }
      }
    }
  }
  
  return findings.sort((a, b) => {
    const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    return severityOrder[b.severity] - severityOrder[a.severity];
  });
}

function calculateScore(findings) {
  const severityWeights = { critical: 25, high: 15, medium: 8, low: 3 };
  let totalPenalty = 0;
  
  for (const finding of findings) {
    totalPenalty += severityWeights[finding.severity] * Math.min(finding.count, 10);
  }
  
  return Math.max(0, Math.min(100, 100 - totalPenalty));
}

function applyReplacements(text) {
  let result = text;
  const changes = [];
  
  const sorted = [...REPLACEMENT_TABLE].sort((a, b) => b.ai.length - a.ai.length);
  
  for (const entry of sorted) {
    const regex = new RegExp(`\\b${entry.ai}\\b`, 'gi');
    const matches = result.match(regex);
    
    if (matches) {
      result = result.replace(regex, entry.human);
      changes.push({
        original: entry.ai,
        replacement: entry.human,
        count: matches.length
      });
    }
  }
  
  return { text: result, changes };
}
