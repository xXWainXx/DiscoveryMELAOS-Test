// AI Digital Twin Assistant JavaScript
// Sprint 1-4 Context-Aware AI Assistant

// Toggle AI Twin Chat
function toggleAITwin() {
    const chatBox = document.getElementById('aiChat');
    if (chatBox) {
        chatBox.classList.toggle('active');
    }
}

// Initialize AI Twin on click
document.addEventListener('DOMContentLoaded', function() {
    const aiAvatar = document.querySelector('.ai-twin-avatar');
    if (aiAvatar) {
        aiAvatar.addEventListener('click', toggleAITwin);
    }
    
    // Auto-show AI twin on first visit (simulate)
    setTimeout(() => {
        showAIWelcome();
    }, 2000);
});

// Show AI welcome message
function showAIWelcome() {
    const aiAvatar = document.querySelector('.ai-twin-avatar');
    if (aiAvatar && !sessionStorage.getItem('aiWelcomeShown')) {
        // Add context indicator
        const indicator = document.createElement('div');
        indicator.className = 'ai-context-indicator';
        indicator.textContent = '1';
        aiAvatar.appendChild(indicator);
        
        // Mark as shown
        sessionStorage.setItem('aiWelcomeShown', 'true');
        
        // Remove indicator after 5 seconds
        setTimeout(() => {
            indicator.remove();
        }, 5000);
    }
}

// Send message to AI
function sendAIMessage() {
    const input = document.querySelector('.ai-twin-input input');
    const messagesContainer = document.getElementById('aiMessages');
    
    if (!input || !messagesContainer) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'ai-message user-message';
    userMessage.innerHTML = `<p><strong>You:</strong> ${message}</p>`;
    messagesContainer.appendChild(userMessage);
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'ai-typing';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    messagesContainer.appendChild(typingIndicator);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        typingIndicator.remove();
        
        const aiResponse = document.createElement('div');
        aiResponse.className = 'ai-message';
        aiResponse.innerHTML = `<p>I understand you're asking about "${message}". Let me help you with that!</p>`;
        messagesContainer.appendChild(aiResponse);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

// Handle Enter key in AI input
document.addEventListener('DOMContentLoaded', function() {
    const aiInput = document.querySelector('.ai-twin-input input');
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
    
    // Send button click
    const sendButton = document.querySelector('.ai-twin-input button');
    if (sendButton) {
        sendButton.addEventListener('click', sendAIMessage);
    }
});

// Context-aware AI messages based on current page
function getContextAwareMessage() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('knowledge-library')) {
        return {
            message: "👋 Welcome to the Knowledge Library! I can help you discover wisdom from our community.",
            suggestions: [
                "📝 Show me leadership tips",
                "💼 Find career advice",
                "🎯 Search for goal-setting strategies"
            ]
        };
    }
    
    if (currentPage.includes('credentials')) {
        return {
            message: "🏆 Ready to recognize someone's skill? I can guide you through the credentialing process!",
            suggestions: [
                "How do I issue a credential?",
                "What skills can I credential?",
                "Show me my credibility score"
            ]
        };
    }
    
    if (currentPage.includes('cpd-tracker')) {
        return {
            message: "📊 You're 8 hours short of your annual CPD goal. Want me to help you plan how to reach it?",
            suggestions: [
                "Generate CPD Report",
                "Show me activities I can log",
                "How do I set new goals?"
            ]
        };
    }
    
    if (currentPage.includes('create-nugget')) {
        return {
            message: "🎤 Ready to share your wisdom? I'll help you create a professional knowledge nugget!",
            suggestions: [
                "Tips for great nuggets",
                "How does AI refinement work?",
                "What makes content actionable?"
            ]
        };
    }
    
    // Default message
    return {
        message: "👋 Hi! I'm your AI assistant. How can I help you today?",
        suggestions: [
            "Show me around",
            "What can you do?",
            "Help me get started"
        ]
    };
}

// Update AI messages based on context
function updateAIContext() {
    const messagesContainer = document.getElementById('aiMessages');
    if (!messagesContainer) return;
    
    const context = getContextAwareMessage();
    
    // Update first message
    const firstMessage = messagesContainer.querySelector('.ai-message');
    if (firstMessage) {
        firstMessage.innerHTML = `
            <p>${context.message}</p>
            ${context.suggestions ? `
                <div class="ai-suggestions">
                    ${context.suggestions.map(s => `<button class="ai-suggestion-btn">${s}</button>`).join('')}
                </div>
            ` : ''}
        `;
        
        // Add click handlers to suggestion buttons
        firstMessage.querySelectorAll('.ai-suggestion-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const input = document.querySelector('.ai-twin-input input');
                if (input) {
                    input.value = this.textContent;
                    sendAIMessage();
                }
            });
        });
    }
}

// Initialize context on page load
document.addEventListener('DOMContentLoaded', updateAIContext);

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleAITwin,
        sendAIMessage,
        getContextAwareMessage
    };
}
