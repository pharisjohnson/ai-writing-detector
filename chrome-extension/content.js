// Content script for highlighting AI patterns on web pages
// This runs on all pages and can highlight detected AI text

function highlightAIPatterns() {
    const patterns = [
        'delve', 'tapestry', 'landscape', 'navigate', 'robust', 'dynamic', 'seamless',
        'holistic', 'comprehensive', 'multifaceted', 'intricate', 'leverage', 'utilize',
        'facilitate', 'foster', 'cultivate', 'pivotal', 'crucial', 'paramount', 'integral'
    ];

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    const textNodes = [];
    let node;
    while (node = walker.nextNode()) {
        if (node.parentNode.tagName !== 'SCRIPT' && node.parentNode.tagName !== 'STYLE') {
            textNodes.push(node);
        }
    }

    textNodes.forEach(textNode => {
        const text = textNode.textContent;
        let hasPattern = false;
        let newText = text;

        patterns.forEach(pattern => {
            const regex = new RegExp(`\\b${pattern}\\b`, 'gi');
            if (regex.test(newText)) {
                hasPattern = true;
                newText = newText.replace(regex, `<span class="ai-pattern-highlight" title="AI filler word: ${pattern}" style="background: #ffeb3b; padding: 1px 3px; border-radius: 3px;">$&</span>`);
            }
        });

        if (hasPattern) {
            const span = document.createElement('span');
            span.innerHTML = newText;
            textNode.parentNode.replaceChild(span, textNode);
        }
    });
}

// Run when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightAIPatterns);
} else {
    highlightAIPatterns();
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getText') {
        const selection = window.getSelection().toString();
        if (selection) {
            sendResponse({ text: selection });
        } else {
            // Get main content text
            const article = document.querySelector('article') || document.querySelector('main') || document.body;
            const text = article.innerText.substring(0, 5000);
            sendResponse({ text });
        }
    }
    return true;
});
