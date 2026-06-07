export interface AIPattern {
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'word_list' | 'regex' | 'metric';
  patterns?: string[];
  regex?: RegExp;
  threshold?: number;
  maxAllowed?: number;
}

export const AI_PATTERNS: AIPattern[] = [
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

export interface PatternFinding {
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  matches: string[];
  count: number;
  context?: string[];
}

export function patternScan(text: string): PatternFinding[] {
  const findings: PatternFinding[] = [];
  const words = text.toLowerCase().split(/\s+/);
  const wordCount = words.length;
  
  for (const pattern of AI_PATTERNS) {
    if (pattern.type === 'word_list' && pattern.patterns) {
      const matches: string[] = [];
      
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
      // Calculate metric-based patterns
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

export function calculateScore(findings: PatternFinding[]): number {
  const severityWeights = { critical: 25, high: 15, medium: 8, low: 3 };
  let totalPenalty = 0;
  
  for (const finding of findings) {
    totalPenalty += severityWeights[finding.severity] * Math.min(finding.count, 10);
  }
  
  return Math.max(0, Math.min(100, 100 - totalPenalty));
}
