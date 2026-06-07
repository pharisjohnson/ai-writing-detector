import { NextRequest, NextResponse } from 'next/server';
import { patternScan, calculateScore, PatternFinding } from '@/lib/patterns';
import { applyReplacements } from '@/lib/replacements';

export interface AuditResult {
  original: string;
  rewritten: string;
  findings: PatternFinding[];
  score: number;
  wordCount: number;
  changes: Array<{ original: string; replacement: string; count: number }>;
  diff: Array<{
    type: 'removed' | 'added' | 'unchanged';
    text: string;
  }>;
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    
    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'No text provided' },
        { status: 400 }
      );
    }
    
    const wordCount = text.split(/\s+/).length;
    
    if (wordCount > 5000) {
      return NextResponse.json(
        { error: 'Text exceeds 5000 word limit' },
        { status: 400 }
      );
    }
    
    // Pass 1: Pattern scan
    const findings = patternScan(text);
    
    // Pass 2: Apply replacements
    const { text: rewritten, changes } = applyReplacements(text);
    
    // Pass 3: Re-scan rewritten text
    const survivors = patternScan(rewritten);
    
    // Generate diff
    const diff = generateDiff(text, rewritten);
    
    // Calculate score
    const score = calculateScore(findings);
    
    const result: AuditResult = {
      original: text,
      rewritten,
      findings,
      score,
      wordCount,
      changes,
      diff,
      timestamp: new Date().toISOString()
    };
    
    return NextResponse.json(result);
    
  } catch (error) {
    console.error('Audit error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateDiff(original: string, rewritten: string): Array<{ type: 'removed' | 'added' | 'unchanged'; text: string }> {
  const originalWords = original.split(/\s+/);
  const rewrittenWords = rewritten.split(/\s+/);
  const diff: Array<{ type: 'removed' | 'added' | 'unchanged'; text: string }> = [];
  
  let i = 0;
  let j = 0;
  
  while (i < originalWords.length || j < rewrittenWords.length) {
    if (i >= originalWords.length) {
      diff.push({ type: 'added', text: rewrittenWords[j] });
      j++;
    } else if (j >= rewrittenWords.length) {
      diff.push({ type: 'removed', text: originalWords[i] });
      i++;
    } else if (originalWords[i].toLowerCase() === rewrittenWords[j].toLowerCase()) {
      diff.push({ type: 'unchanged', text: originalWords[i] });
      i++;
      j++;
    } else {
      // Find next matching word
      let found = false;
      for (let k = 1; k < 5 && i + k < originalWords.length; k++) {
        if (originalWords[i + k].toLowerCase() === rewrittenWords[j].toLowerCase()) {
          for (let m = 0; m < k; m++) {
            diff.push({ type: 'removed', text: originalWords[i + m] });
          }
          i += k;
          found = true;
          break;
        }
      }
      
      if (!found) {
        for (let k = 1; k < 5 && j + k < rewrittenWords.length; k++) {
          if (rewrittenWords[j + k].toLowerCase() === originalWords[i].toLowerCase()) {
            for (let m = 0; m < k; m++) {
              diff.push({ type: 'added', text: rewrittenWords[j + m] });
            }
            j += k;
            found = true;
            break;
          }
        }
      }
      
      if (!found) {
        diff.push({ type: 'removed', text: originalWords[i] });
        i++;
      }
    }
  }
  
  return diff;
}
