// ============================================
// HerDefense - Emergency Button JavaScript
// Emergency Panic Button & Modal
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initEmergencyButton();
});

// ============================================
// EMERGENCY BUTTON INITIALIZATION
// ============================================
function initEmergencyButton() {
    const emergencyBtn = document.querySelector('.emergency-button');

    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', showEmergencyModal);
    }
}

// ============================================
// SHOW EMERGENCY MODAL
// ============================================
function showEmergencyModal() {
    const modalId = 'emergency-modal';
    let modal = document.getElementById(modalId);

    // Create modal if it doesn't exist
    if (!modal) {
        modal = createEmergencyModal();
        document.body.appendChild(modal);
    }

    // Show modal
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    document.body.style.overflow = 'hidden';
}

// ============================================
// CREATE EMERGENCY MODAL
// ============================================
function createEmergencyModal() {
    const modal = document.createElement('div');
    modal.id = 'emergency-modal';
    modal.className = 'modal-overlay';

    modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title" style="color: var(--color-emergency-red);">🚨 Emergency Help</h2>
        <button class="modal-close" onclick="closeEmergencyModal()" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body">
        <div style="margin-bottom: var(--space-lg);">
          <p style="font-size: var(--text-lg); margin-bottom: var(--space-md);">
            <strong>If you're in immediate danger, call emergency services:</strong>
          </p>
          <div style="display: grid; gap: var(--space-md);">
            <a href="tel:911" class="btn btn-emergency btn-lg" style="text-decoration: none;">
              📞 Call 911 (Emergency)
            </a>
            <a href="tel:1800" class="btn btn-emergency btn-lg" style="text-decoration: none;">
              📞 Women's Helpline: 1800-XXX-XXXX
            </a>
          </div>
        </div>
        
        <div style="background: rgba(255, 51, 102, 0.1); border: 1px solid rgba(255, 51, 102, 0.3); border-radius: var(--radius-lg); padding: var(--space-md); margin-bottom: var(--space-lg);">
          <h3 style="color: var(--color-emergency-red); margin-bottom: var(--space-sm);">Quick Safety Tips:</h3>
          <ul style="color: var(--color-text-secondary); margin-left: var(--space-lg);">
            <li>Get to a safe location if possible</li>
            <li>Call emergency services immediately</li>
            <li>Share your location with trusted contacts</li>
            <li>Document everything (photos, messages, incidents)</li>
            <li>Don't confront the aggressor alone</li>
          </ul>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-md);">
          <a href="emergency-guide.html" class="btn btn-secondary" style="text-decoration: none;">
            📖 Emergency Guide
          </a>
          <a href="legal-rights.html" class="btn btn-secondary" style="text-decoration: none;">
            ⚖️ Legal Rights
          </a>
          <a href="contact.html" class="btn btn-secondary" style="text-decoration: none;">
            💬 Get Support
          </a>
        </div>
      </div>
    </div>
  `;

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeEmergencyModal();
        }
    });

    return modal;
}

// ============================================
// CLOSE EMERGENCY MODAL
// ============================================
function closeEmergencyModal() {
    const modal = document.getElementById('emergency-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeEmergencyModal();
    }
});

// Make function globally available
window.closeEmergencyModal = closeEmergencyModal;
