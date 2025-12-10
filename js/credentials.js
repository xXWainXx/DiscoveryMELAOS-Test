// Sprint 4: Credentials & Knowledge Nuggets JavaScript

// ============================================
// CREDENTIAL ISSUANCE FUNCTIONS
// ============================================

let currentCredentialStep = 1;
let selectedPerson = null;
let selectedSkill = null;
let selectedProficiency = null;

function openCredentialWizard(personId = null) {
    const modal = document.getElementById('credentialModal');
    if (modal) {
        modal.style.display = 'block';
        currentCredentialStep = 1;
        if (personId) {
            selectedPerson = personId;
            // Auto-advance to next step
            nextCredentialStep();
        }
    }
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

function nextCredentialStep() {
    // Hide current step
    document.getElementById(`credStep${currentCredentialStep}`)?.classList.remove('active');
    
    // Move to next step
    currentCredentialStep++;
    
    // Show next step
    document.getElementById(`credStep${currentCredentialStep}`)?.classList.add('active');
    
    // Update button visibility
    if (currentCredentialStep === 5) {
        document.getElementById('nextCredBtn').style.display = 'none';
        document.getElementById('submitCredBtn').style.display = 'block';
    }
}

function prevCredentialStep() {
    // Hide current step
    document.getElementById(`credStep${currentCredentialStep}`)?.classList.remove('active');
    
    // Move to previous step
    currentCredentialStep--;
    
    // Show previous step
    document.getElementById(`credStep${currentCredentialStep}`)?.classList.add('active');
    
    // Update button visibility
    document.getElementById('nextCredBtn').style.display = 'block';
    document.getElementById('submitCredBtn').style.display = 'none';
}

function selectPerson(personId) {
    selectedPerson = personId;
    // Highlight selected person
    document.querySelectorAll('.person-item').forEach(item => {
        item.style.borderColor = '#E0E0E0';
    });
    event.target.closest('.person-item').style.borderColor = '#00B5AD';
    
    // Enable next button
    document.getElementById('nextCredBtn').disabled = false;
    
    // Auto-advance after selection
    setTimeout(() => nextCredentialStep(), 300);
}

function selectSkill(skill) {
    selectedSkill = skill;
    // Highlight selected skill
    event.target.classList.add('active');
    
    // Auto-advance
    setTimeout(() => nextCredentialStep(), 300);
}

function selectProficiency(level) {
    selectedProficiency = level;
    // Highlight selected proficiency
    document.querySelectorAll('.proficiency-card').forEach(card => {
        card.style.borderColor = '#E0E0E0';
    });
    event.target.closest('.proficiency-card').style.borderColor = '#00B5AD';
    
    // Auto-advance
    setTimeout(() => nextCredentialStep(), 300);
}

function submitCredential() {
    // Simulate blockchain transaction
    showBlockchainProcessing();
    
    setTimeout(() => {
        hideBlockchainProcessing();
        showSuccess('Credential issued successfully! Blockchain transaction recorded.');
        closeModal();
        
        // Refresh the credentials list
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    }, 3000);
}

function showBlockchainProcessing() {
    const processing = document.createElement('div');
    processing.id = 'blockchainProcessing';
    processing.className = 'blockchain-processing';
    processing.innerHTML = `
        <div class="processing-overlay">
            <div class="processing-card">
                <div class="spinner-large"></div>
                <h3>Recording to Blockchain...</h3>
                <p>Generating cryptographic proof</p>
                <div class="processing-steps">
                    <div class="step active">✓ Hashing credential data</div>
                    <div class="step">⏳ Broadcasting transaction</div>
                    <div class="step">⏳ Confirming on blockchain</div>
                    <div class="step">⏳ Generating QR code</div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(processing);
}

function hideBlockchainProcessing() {
    const processing = document.getElementById('blockchainProcessing');
    if (processing) {
        processing.remove();
    }
}

function issueCredential(personId, skill, level) {
    selectedPerson = personId;
    selectedSkill = skill;
    selectedProficiency = level;
    openCredentialWizard(personId);
}

// ============================================
// CREDENTIAL PORTFOLIO FUNCTIONS
// ============================================

function viewCredentialDetail(credentialId) {
    const modal = document.getElementById('credentialDetailModal');
    if (modal) {
        modal.style.display = 'block';
        // In production, fetch credential details from API
        console.log('Loading credential:', credentialId);
    }
}

function shareToLinkedIn(credentialId = null) {
    const credential = credentialId || 'default';
    const text = encodeURIComponent('🎓 Excited to share that I\'ve been credentialed for Public Speaking (Advanced) through the DiscoveryMELAOS Mentorship Programme! #ProfessionalDevelopment #Mentorship');
    const url = encodeURIComponent('https://discoverymelaos.com/verify/0x8f4a2b9c');
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}&text=${text}`;
    window.open(linkedInUrl, '_blank');
}

function downloadCredential(credentialId) {
    showSuccess('Generating PDF certificate...');
    // Simulate PDF generation
    setTimeout(() => {
        alert('PDF download would start here. In production, this generates a professional certificate.');
    }, 1000);
}

function verifyCredential(credentialId) {
    window.open(`verify.html?id=${credentialId}`, '_blank');
}

function sharePortfolio() {
    const portfolioUrl = `${window.location.origin}/my-credentials.html?user=john-mentor`;
    copyToClipboard(portfolioUrl);
    showSuccess('Portfolio link copied to clipboard!');
}

function downloadPortfolio() {
    showSuccess('Generating portfolio PDF...');
    setTimeout(() => {
        alert('PDF portfolio download would start here.');
    }, 1000);
}

function switchView(view) {
    const gridView = document.getElementById('credentialsGrid');
    const listView = document.getElementById('credentialsList');
    
    if (view === 'grid') {
        if (gridView) gridView.style.display = 'grid';
        if (listView) listView.style.display = 'none';
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.closest('.view-btn').classList.add('active');
    } else {
        if (gridView) gridView.style.display = 'none';
        if (listView) listView.style.display = 'flex';
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.closest('.view-btn').classList.add('active');
    }
}

function switchTab(tab) {
    // Hide all tab content
    document.querySelectorAll('.activity-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(`${tab}Tab`);
    if (selectedTab) {
        selectedTab.style.display = 'block';
    }
    
    // Update button states
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function copyVerificationLink() {
    const link = 'https://discoverymelaos.com/verify/0x8f4a2b9c';
    copyToClipboard(link);
    showSuccess('Verification link copied to clipboard!');
}

// ============================================
// VERIFICATION FUNCTIONS
// ============================================

function switchMethod(method) {
    // Hide all methods
    document.querySelectorAll('.method-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected method
    const selectedMethod = document.getElementById(`${method}Method`);
    if (selectedMethod) {
        selectedMethod.classList.add('active');
    }
    
    // Update button states
    document.querySelectorAll('.method-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
}

function useCamera() {
    alert('Camera access would be requested here. In production, this uses device camera to scan QR codes.');
}

function verifyByTxId() {
    const txId = document.getElementById('txId').value;
    if (!txId) {
        showError('Please enter a transaction ID');
        return;
    }
    
    // Simulate verification
    showVerificationProcessing();
    
    setTimeout(() => {
        hideVerificationProcessing();
        showVerificationResult('verified');
    }, 2000);
}

function verifyByLink() {
    const link = document.getElementById('verifyLink').value;
    if (!link) {
        showError('Please paste a verification link');
        return;
    }
    
    // Simulate verification
    showVerificationProcessing();
    
    setTimeout(() => {
        hideVerificationProcessing();
        showVerificationResult('verified');
    }, 2000);
}

function showVerificationProcessing() {
    // Show loading state
    console.log('Verifying on blockchain...');
}

function hideVerificationProcessing() {
    console.log('Verification complete');
}

function showVerificationResult(status) {
    const resultSection = document.getElementById('verificationResult');
    if (resultSection) {
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function viewOnBlockchain() {
    window.open('https://etherscan.io/tx/0x8f4a2b9c3d7e1f5a6b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0', '_blank');
}

function printVerification() {
    window.print();
}

function downloadPDF() {
    showSuccess('Generating verification PDF...');
}

function shareVerification() {
    const url = window.location.href;
    copyToClipboard(url);
    showSuccess('Verification link copied to clipboard!');
}

function contactIssuer() {
    alert('In production, this would open a contact form to reach out to the credential issuer.');
}

// ============================================
// CPD TRACKER FUNCTIONS
// ============================================

function generateReport() {
    showSuccess('Generating CPD report...');
    setTimeout(() => {
        alert('CPD report PDF would be downloaded here. Report includes all activities, credentials, and CPD hours.');
    }, 1500);
}

// ============================================
// B-BBEE REPORTING FUNCTIONS
// ============================================

function generateBBEEReport() {
    showSuccess('Generating B-BBEE compliance report...');
    setTimeout(() => {
        alert('B-BBEE report would be downloaded here. Formatted for DTI submission with blockchain verification links.');
    }, 1500);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
}

function showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function showError(message) {
    const toast = document.createElement('div');
    toast.className = 'toast toast-error';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add toast styles dynamically
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s;
        z-index: 10000;
    }
    
    .toast.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .toast-success {
        border-left: 4px solid #4CAF50;
    }
    
    .toast-error {
        border-left: 4px solid #F44336;
    }
    
    .blockchain-processing {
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
    }
    
    .processing-overlay {
        animation: fadeIn 0.3s;
    }
    
    .processing-card {
        background: white;
        border-radius: 12px;
        padding: 3rem;
        text-align: center;
        max-width: 400px;
    }
    
    .spinner-large {
        width: 60px;
        height: 60px;
        border: 4px solid #E0E0E0;
        border-top-color: #00B5AD;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1.5rem;
    }
    
    .processing-steps {
        text-align: left;
        margin-top: 2rem;
    }
    
    .processing-steps .step {
        padding: 0.5rem 0;
        color: #999;
    }
    
    .processing-steps .step.active {
        color: #00B5AD;
        font-weight: 600;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(toastStyles);

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Credentials system initialized');
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModal();
        }
    });
});
