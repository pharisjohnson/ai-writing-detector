// Chrome extension popup script
const API_URL = 'https://your-api.com/api/audit'; // Update this

document.getElementById('auditBtn').addEventListener('click', async () => {
    const input = document.getElementById('input');
    const text = input.value.trim();
    
    if (!text) {
        showStatus('Please paste some text');
        return;
    }
    
    const btn = document.getElementById('auditBtn');
    btn.disabled = true;
    btn.textContent = 'Analyzing...';
    showStatus('');
    
    try {
        // For local testing, use the built-in engine
        // In production, call your API
        const findings = patternScan(text);
        const score = calculateScore(findings);
        
        displayResults(score, findings);
        
    } catch (error) {
        showStatus('Error: ' + error.message);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Analyze';
    }
});

function displayResults(score, findings) {
    const results = document.getElementById('results');
    const scoreEl = document.getElementById('score');
    const scoreLabel = document.getElementById('scoreLabel');
    const findingsEl = document.getElementById('findings');
    
    scoreEl.textContent = score;
    scoreEl.style.color = score >= 80 ? '#22c55e' : 
                          score >= 60 ? '#eab308' : 
                          score >= 40 ? '#f97316' : '#ef4444';
    
    scoreLabel.textContent = score >= 80 ? 'Likely Human' :
                             score >= 60 ? 'Some AI Patterns' :
                             score >= 40 ? 'Probably AI' : 'Definitely AI';
    
    findingsEl.innerHTML = findings.map(f => `
        <div class="finding">
            <span class="finding-severity severity-${f.severity}">${f.severity}</span>
            <div>${f.category.replace(/_/g, ' ')}</div>
            <div style="font-size: 12px; color: #666;">${f.description}</div>
            <div style="font-size: 12px; color: #999; margin-top: 4px;">
                ${f.count} instance${f.count !== 1 ? 's' : ''}
            </div>
        </div>
    `).join('');
    
    results.classList.add('active');
}

function showStatus(msg) {
    document.getElementById('status').textContent = msg;
}

// Include the engine functions (simplified for extension)
const AI_PATTERNS = [
    {
        category: 'hollow_intensifiers',
        severity: 'low',
        patterns: ['very', 'really', 'quite', 'rather', 'fairly', 'extremely', 'incredibly', 'remarkably', 'particularly', 'especially']
    },
    {
        category: 'formulaic_transitions',
        severity: 'medium',
        patterns: ['in conclusion', 'furthermore', 'moreover', 'additionally', 'in addition', 'consequently', 'as a result', 'therefore', 'thus', 'hence']
    },
    {
        category: 'ai_fillers',
        severity: 'high',
        patterns: ['delve', 'tapestry', 'landscape', 'navigate', 'robust', 'dynamic', 'seamless', 'holistic', 'comprehensive', 'multifaceted', 'intricate', 'leverage', 'utilize', 'facilitate', 'foster', 'cultivate', 'pivotal', 'crucial', 'paramount', 'integral']
    },
    {
        category: 'hedging_language',
        severity: 'medium',
        patterns: ['it is important to note', 'it should be noted', 'it is worth noting', 'it is essential to understand', 'it is crucial to recognize', 'one could argue', 'some might say']
    },
    {
        category: 'buzzword_density',
        severity: 'low',
        patterns: ['synergy', 'paradigm', 'ecosystem', 'stakeholder', 'deliverables', 'actionable', 'scalable', 'sustainable', 'innovative', 'disruptive', 'optimization', 'streamline', 'alignment', 'bandwidth', 'circle back', 'move the needle', 'boil the ocean']
    },
    {
        category: 'generic_openers',
        severity: 'medium',
        patterns: ['in todays world', 'in recent years', 'with the advent of', 'in the modern era', 'as we know', 'it goes without saying', 'needless to say', 'at the end of the day']
    }
];

function patternScan(text) {
    const findings = [];
    
    for (const pattern of AI_PATTERNS) {
        const matches = [];
        
        for (const word of pattern.patterns) {
            const regex = new RegExp(`\\b${word}\\b`, 'gi');
            const wordMatches = text.match(regex);
            if (wordMatches) {
                matches.push(...wordMatches);
            }
        }
        
        if (matches.length > 0) {
            const maxAllowed = 0;
            const severity = matches.length > 2 ? 'high' : matches.length > 0 ? 'medium' : 'low';
            
            findings.push({
                category: pattern.category,
                description: getDescription(pattern.category),
                severity: pattern.severity,
                matches: [...new Set(matches)],
                count: matches.length
            });
        }
    }
    
    return findings.sort((a, b) => {
        const order = { critical: 4, high: 3, medium: 2, low: 1 };
        return order[b.severity] - order[a.severity];
    });
}

function getDescription(category) {
    const descriptions = {
        hollow_intensifiers: 'Intensifiers that dont add meaning',
        formulaic_transitions: 'Overused transition phrases',
        ai_fillers: 'Common AI-generated filler words',
        hedging_language: 'Hedging phrases that weaken writing',
        buzzword_density: 'Corporate buzzwords and jargon',
        generic_openers: 'Generic paragraph openers'
    };
    return descriptions[category] || 'AI pattern detected';
}

function calculateScore(findings) {
    const weights = { critical: 25, high: 15, medium: 8, low: 3 };
    let penalty = 0;
    
    for (const f of findings) {
        penalty += weights[f.severity] * Math.min(f.count, 10);
    }
    
    return Math.max(0, Math.min(100, 100 - penalty));
}
