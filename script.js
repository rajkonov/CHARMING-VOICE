/* ===================================
   CHARMING VOICE - INTERACTIVE FEATURES
   =================================== */

// Smooth scrolling to VoiceScan section
function scrollToVoiceScan() {
    const voiceScanSection = document.getElementById('voicescan');
    voiceScanSection.scrollIntoView({ behavior: 'smooth' });
}

// Trigger VoiceScan animation
function triggerVoiceScan() {
    const charmScore = document.getElementById('charmScore');
    const toneFill = document.getElementById('toneFill');
    const clarityFill = document.getElementById('clarityFill');
    const confidenceFill = document.getElementById('confidenceFill');

    // Animate score from 0 to random value
    animateScore(charmScore, 0, 78, 2000);
    
    // Animate progress bars
    animateProgress(toneFill, 85, 1500);
    animateProgress(clarityFill, 72, 1700);
    animateProgress(confidenceFill, 80, 1900);

    // Show notification
    showNotification('VoiceScan analysis starting...', 'Your voice profile is being analyzed.');
}

// Animate score counter
function animateScore(element, start, end, duration) {
    let current = start;
    const increment = (end - start) / (duration / 16);
    const interval = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(interval);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// Animate progress bars
function animateProgress(element, targetWidth, duration) {
    let current = 0;
    const increment = targetWidth / (duration / 16);
    const interval = setInterval(() => {
        current += increment;
        if (current >= targetWidth) {
            current = targetWidth;
            clearInterval(interval);
        }
        element.style.width = current + '%';
    }, 16);
}

// Play sample audio (fake)
function playSample(type) {
    const button = event.target;
    
    // Simple feedback - in real app, would play actual audio
    button.textContent = '⏸';
    button.style.opacity = '0.7';
    
    // Simulate audio playing for 3 seconds
    setTimeout(() => {
        button.textContent = '▶';
        button.style.opacity = '1';
    }, 3000);

    showNotification('Playing audio sample...', `${type.charAt(0).toUpperCase() + type.slice(1)} sample (simulated)`);
}

// Select pricing plan
function selectPlan(planName) {
    showNotification('Plan Selected!', `You selected the ${planName} plan. Redirecting to checkout...`);
    
    // Simulate redirect after 2 seconds
    setTimeout(() => {
        // In a real app, this would redirect to checkout
        console.log(`User selected: ${planName} plan`);
    }, 2000);
}

// Start VoiceScan action
function startVoiceScan() {
    scrollToVoiceScan();
    setTimeout(() => {
        triggerVoiceScan();
    }, 500);
}

// Notification system
function showNotification(title, message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add notification styles dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: white;
        border-left: 4px solid #d4af8e;
        padding: 1.25rem;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        max-width: 350px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
    }

    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    .notification-content h4 {
        margin: 0 0 0.5rem 0;
        font-family: 'Playfair Display', serif;
        color: #3a3a38;
    }

    .notification-content p {
        margin: 0;
        color: #6b6b69;
        font-size: 0.9rem;
    }

    .notification-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: #d4af8e;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
        transition: color 0.3s ease;
    }

    .notification-close:hover {
        color: #c99a74;
    }

    @media (max-width: 480px) {
        .notification {
            left: 10px;
            right: 10px;
            max-width: none;
            bottom: 10px;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Smooth scroll polyfill and navigation enhancement
document.addEventListener('DOMContentLoaded', function() {
    // Enhance navigation links with active state
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.style.color = '');
            // Add active style to clicked link
            this.style.color = '#d4af8e';
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    const cards = document.querySelectorAll('.overview-card, .training-card, .sample-card, .pricing-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Initialize hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle');
    heroElements.forEach(el => {
        el.style.opacity = '1';
    });

    // Add scroll event for navbar styling
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
        }
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(n => n.remove());
    }
});

// Performance: Lazy load animations for buttons
const buttons = document.querySelectorAll('.cta-button, .secondary-button, .pricing-button');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        // Add visual feedback
        this.style.cursor = 'pointer';
    });
});

// Track user interactions (analytics placeholder)
function trackEvent(eventName, details) {
    console.log(`Event: ${eventName}`, details);
    // In a real app, this would send data to an analytics service
}

// Initialize analytics
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-button') || 
        e.target.classList.contains('secondary-button') ||
        e.target.classList.contains('pricing-button')) {
        trackEvent('button_click', {
            buttonText: e.target.textContent,
            timestamp: new Date().toISOString()
        });
    }
});

// Scroll indicator effect
window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Could be used for scroll progress indicator if added to HTML
    document.documentElement.style.setProperty('--scroll-percent', scrollPercent + '%');
});
