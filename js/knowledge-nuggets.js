// Sprint 4: Knowledge Nuggets JavaScript

// ============================================
// NUGGET CREATION WIZARD
// ============================================

let selectedFormat = null;
let currentStep = 1;
let recordedAudio = null;
let recordingTimer = null;
let recordingDuration = 0;

function selectFormat(format) {
    selectedFormat = format;
    
    // Enable continue button
    const continueBtn = document.getElementById('continueBtn');
    if (continueBtn) {
        continueBtn.disabled = false;
    }
    
    // Highlight selected format
    document.querySelectorAll('.format-card').forEach(card => {
        card.style.borderColor = '#E0E0E0';
        card.style.background = 'white';
    });
    
    event.target.closest('.format-card').style.borderColor = '#00B5AD';
    event.target.closest('.format-card').style.background = '#F0FFFE';
}

function nextStep() {
    // Hide current step
    document.getElementById(`step${currentStep}`).style.display = 'none';
    
    // Move to next step
    currentStep++;
    
    // Show appropriate step based on selected format
    if (currentStep === 2) {
        if (selectedFormat === 'voice') {
            document.getElementById('step2-voice').style.display = 'block';
        } else if (selectedFormat === 'text') {
            document.getElementById('step2-text').style.display = 'block';
        } else {
            document.getElementById('step2-video').style.display = 'block';
        }
    } else {
        const stepElement = document.getElementById(`step${currentStep}`);
        if (stepElement) {
            stepElement.style.display = 'block';
        }
    }
    
    // Update wizard progress
    updateWizardProgress();
}

function prevStep() {
    // Hide current step
    if (currentStep === 2) {
        document.getElementById(`step2-${selectedFormat}`).style.display = 'none';
    } else {
        document.getElementById(`step${currentStep}`).style.display = 'none';
    }
    
    // Move to previous step
    currentStep--;
    
    // Show previous step
    document.getElementById(`step${currentStep}`).style.display = 'block';
    
    // Update wizard progress
    updateWizardProgress();
}

function updateWizardProgress() {
    document.querySelectorAll('.wizard-step').forEach((step, index) => {
        if (index < currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// ============================================
// VOICE RECORDING FUNCTIONS
// ============================================

let mediaRecorder = null;
let audioChunks = [];

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        
        mediaRecorder.ondataavailable = (event) => {
            audioChunks.push(event.data);
        };
        
        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
            recordedAudio = audioBlob;
            
            // Show transcription processing
            showAITranscription();
        };
        
        mediaRecorder.start();
        
        // Update UI
        document.getElementById('recordingStatus').textContent = 'Recording...';
        document.getElementById('recordBtn').style.display = 'none';
        document.getElementById('stopBtn').style.display = 'inline-block';
        
        // Start timer
        recordingDuration = 0;
        recordingTimer = setInterval(updateRecordingTimer, 1000);
        
    } catch (error) {
        alert('Microphone access denied. Please allow microphone access to record voice notes.');
    }
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        
        // Stop timer
        clearInterval(recordingTimer);
        
        // Update UI
        document.getElementById('recordingStatus').textContent = 'Recording Complete';
        document.getElementById('stopBtn').style.display = 'none';
        document.getElementById('playBtn').style.display = 'inline-block';
        
        // Enable next button
        document.getElementById('voiceNextBtn').disabled = false;
        
        // Stop all tracks
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
}

function playRecording() {
    if (recordedAudio) {
        const audio = new Audio(URL.createObjectURL(recordedAudio));
        audio.play();
    }
}

function resetRecording() {
    recordedAudio = null;
    audioChunks = [];
    recordingDuration = 0;
    
    // Reset UI
    document.getElementById('recordingStatus').textContent = 'Ready to Record';
    document.getElementById('recordingTimer').textContent = '00:00 / 01:30';
    document.getElementById('recordBtn').style.display = 'inline-block';
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('playBtn').style.display = 'none';
    document.getElementById('voiceNextBtn').disabled = true;
    
    // Hide transcription
    document.getElementById('transcriptionResult').style.display = 'none';
}

function updateRecordingTimer() {
    recordingDuration++;
    const minutes = Math.floor(recordingDuration / 60);
    const seconds = recordingDuration % 60;
    const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('recordingTimer').textContent = `${timeString} / 01:30`;
    
    // Auto-stop at 90 seconds
    if (recordingDuration >= 90) {
        stopRecording();
    }
}

function showAITranscription() {
    const transcriptionDiv = document.getElementById('transcriptionResult');
    if (transcriptionDiv) {
        transcriptionDiv.style.display = 'block';
        
        // Simulate AI processing
        setTimeout(() => {
            const outputDiv = document.getElementById('transcriptionText');
            if (outputDiv) {
                outputDiv.innerHTML = `
                    <h4>✨ AI-Refined Transcript</h4>
                    <p>The key to delivering constructive feedback is starting with empathy. I always begin by saying, "I want to see you succeed, and here's what I've observed." This shifts the conversation from confrontation to collaboration.</p>
                    <p>Frame feedback around growth, not criticism. Instead of "You did this wrong," try "Here's how we can improve this together." It maintains dignity while addressing the issue.</p>
                    <p>Finally, end with encouragement. Remind them why you're investing time in their development. This reinforces that feedback comes from a place of support, not judgment.</p>
                    <button class="btn btn-sm btn-outline" onclick="editTranscript()">Edit Transcript</button>
                `;
            }
        }, 3000);
    }
}

function editTranscript() {
    alert('In production, this would open an editor to refine the AI-generated transcript.');
}

// ============================================
// TEXT EDITOR FUNCTIONS
// ============================================

function enhanceText() {
    const textarea = document.getElementById('textContent');
    if (!textarea || !textarea.value) {
        alert('Please write some content first!');
        return;
    }
    
    // Simulate AI enhancement
    showProcessing('Enhancing your text with AI...');
    
    setTimeout(() => {
        hideProcessing();
        textarea.value = textarea.value + `\n\n[AI Enhanced Version]\nYour text has been polished for clarity, tone, and impact while preserving your authentic voice.`;
        updateWordCount();
    }, 2000);
}

function updateWordCount() {
    const textarea = document.getElementById('textContent');
    const wordCount = document.getElementById('wordCount');
    
    if (textarea && wordCount) {
        const text = textarea.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        wordCount.textContent = `${words} / 300 words`;
        
        if (words > 300) {
            wordCount.style.color = '#F44336';
        } else {
            wordCount.style.color = '#666';
        }
    }
}

// Listen for text changes
document.addEventListener('DOMContentLoaded', function() {
    const textarea = document.getElementById('textContent');
    if (textarea) {
        textarea.addEventListener('input', updateWordCount);
    }
});

// ============================================
// NUGGET PUBLISHING FUNCTIONS
// ============================================

function publishNugget() {
    // Show processing
    showProcessing('Publishing your knowledge nugget...');
    
    setTimeout(() => {
        hideProcessing();
        
        // Hide wizard
        document.querySelector('.creation-wizard').style.display = 'none';
        
        // Show success message
        const successMsg = document.getElementById('successMessage');
        if (successMsg) {
            successMsg.style.display = 'block';
        }
    }, 2000);
}

function resetWizard() {
    // Reset all steps
    currentStep = 1;
    selectedFormat = null;
    
    // Reset UI
    document.getElementById('step1').style.display = 'block';
    document.querySelectorAll('.wizard-content').forEach(content => {
        if (content.id !== 'step1') {
            content.style.display = 'none';
        }
    });
    
    // Hide success message
    document.getElementById('successMessage').style.display = 'none';
    
    // Show wizard
    document.querySelector('.creation-wizard').style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// SEARCH & FILTER FUNCTIONS
// ============================================

function searchNuggets() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase();
    console.log('Searching for:', query);
    
    // In production, this would filter nuggets in real-time
    // For now, just log the search
}

// Add search listener
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(searchNuggets, 300);
        });
    }
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showProcessing(message) {
    const processing = document.createElement('div');
    processing.id = 'aiProcessing';
    processing.className = 'ai-processing-overlay';
    processing.innerHTML = `
        <div class="processing-card">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(processing);
}

function hideProcessing() {
    const processing = document.getElementById('aiProcessing');
    if (processing) {
        processing.remove();
    }
}

// Add processing styles
const processingStyles = document.createElement('style');
processingStyles.textContent = `
    .ai-processing-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s;
    }
    
    .processing-card {
        background: white;
        border-radius: 12px;
        padding: 2rem 3rem;
        text-align: center;
    }
    
    .spinner {
        width: 50px;
        height: 50px;
        border: 4px solid #E0E0E0;
        border-top-color: #00B5AD;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .success-message {
        text-align: center;
        padding: 4rem 2rem;
    }
    
    .success-icon {
        font-size: 5rem;
        margin-bottom: 1rem;
    }
    
    .success-actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-top: 2rem;
    }
`;
document.head.appendChild(processingStyles);

console.log('Knowledge nuggets system initialized');
