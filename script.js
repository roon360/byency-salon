/**
 * ============================================
 * BYENCY DREADLOCKS & BEAUTY SALON
 * Premium Booking Sales Funnel - JavaScript
 * ============================================
 * 
 * VIDEO FILE NOTE:
 * Please place your review video file in the /videos folder
 * Expected filename: reviews.mp4 (or reviews.webm as fallback)
 * If using a different filename, update the <source> tags in index.html
 */

// ============================================
// DOM Elements
// ============================================

const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const stickyMobileCTA = document.getElementById('stickyMobileCTA');
const bookingForm = document.getElementById('bookingForm');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// ============================================
// Analytics Tracking Functions
// ============================================
// These functions are placeholders for analytics integration
// Replace console.log with your analytics code (Meta Pixel, Google Analytics, etc.)

function trackWhatsAppClick(source) {
    console.log('WhatsApp Click Tracked:', {
        source: source,
        timestamp: new Date().toISOString(),
        url: window.location.href
    });
    // TODO: Replace with analytics tracking
    // Example: fbq('track', 'Contact', {source: source});
    // Example: gtag('event', 'whatsapp_click', {source: source});
}

function trackCallClick() {
    console.log('Call Click Tracked:', {
        timestamp: new Date().toISOString(),
        url: window.location.href
    });
    // TODO: Replace with analytics tracking
}

function trackFormSubmit(formData) {
    console.log('Form Submit Tracked:', {
        data: formData,
        timestamp: new Date().toISOString(),
        url: window.location.href
    });
    // TODO: Replace with analytics tracking
    // Example: fbq('track', 'Lead', {service: formData.service});
    // Example: gtag('event', 'form_submit', {service: formData.service});
}

function trackVideoPlay() {
    console.log('Video Play Tracked:', {
        timestamp: new Date().toISOString()
    });
    // TODO: Replace with analytics tracking
}

function trackGalleryView(imageSrc) {
    console.log('Gallery View Tracked:', {
        image: imageSrc,
        timestamp: new Date().toISOString()
    });
    // TODO: Replace with analytics tracking
}

// ============================================
// Header Scroll Effect
// ============================================

let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Mobile Menu Toggle
// ============================================

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// ============================================
// Scroll Reveal Animation
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// ============================================
// Sticky Mobile CTA Visibility
// ============================================

function handleStickyCTA() {
    if (window.innerWidth >= 768) {
        stickyMobileCTA.style.display = 'none';
    } else {
        stickyMobileCTA.style.display = 'flex';
    }
}

window.addEventListener('resize', handleStickyCTA);
handleStickyCTA();

// ============================================
// Gallery Lightbox
// ============================================

const galleryItems = document.querySelectorAll('.gallery-item');
let currentImageIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => 
    item.getAttribute('data-image')
);

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImage.src = galleryImages[currentImageIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    trackGalleryView(galleryImages[currentImageIndex]);
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
    trackGalleryView(galleryImages[currentImageIndex]);
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
    trackGalleryView(galleryImages[currentImageIndex]);
}

// Add click handlers to gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
});

// Lightbox controls
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
});

// ============================================
// Booking Service Function
// ============================================

function bookService(serviceName) {
    const message = `Hi Byency Salon, I want to book an appointment. My name is ____ and I'm interested in ${serviceName} on ____ (date).`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/254718454437?text=${encodedMessage}`;
    
    trackWhatsAppClick(`service-${serviceName.replace(/\s+/g, '-').toLowerCase()}`);
    window.open(whatsappUrl, '_blank');
}

// ============================================
// Quick Booking Functions
// ============================================

function quickBook(type) {
    let message = '';
    
    switch(type) {
        case 'today':
            const today = new Date().toLocaleDateString('en-GB');
            message = `Hi Byency Salon, I want to book an appointment for today (${today}). My name is ____ and I'm interested in ____.`;
            break;
        case 'weekend':
            message = `Hi Byency Salon, I want to book an appointment for this weekend. My name is ____ and I'm interested in ____.`;
            break;
        case 'price':
            message = `Hi Byency Salon, I would like to know the prices for your services. My name is ____.`;
            break;
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/254718454437?text=${encodedMessage}`;
    
    trackWhatsAppClick(`quick-${type}`);
    window.open(whatsappUrl, '_blank');
}

// ============================================
// Form Validation
// ============================================

function validatePhone(phone) {
    // Kenyan phone number validation (0712345678 or +254712345678)
    const phoneRegex = /^(\+?254|0)[17]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
}

function validateDate(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}Error`);
    
    if (input) {
        input.style.borderColor = 'var(--error)';
    }
    
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}Error`);
    
    if (input) {
        input.style.borderColor = '';
    }
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

// Real-time validation
const formInputs = {
    name: { validate: (val) => val.trim().length >= 2, error: 'Please enter your full name' },
    phone: { validate: validatePhone, error: 'Please enter a valid Kenyan phone number (e.g., 0712345678)' },
    service: { validate: (val) => val.trim().length > 0, error: 'Please select a service' },
    date: { validate: validateDate, error: 'Please select a valid future date' },
    time: { validate: (val) => val.trim().length > 0, error: 'Please select a time' }
};

Object.keys(formInputs).forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
        input.addEventListener('blur', () => {
            const value = input.value;
            const { validate, error } = formInputs[inputId];
            
            if (value.trim() && !validate(value)) {
                showError(inputId, error);
            } else {
                clearError(inputId);
            }
        });
        
        input.addEventListener('input', () => {
            if (input.value.trim()) {
                clearError(inputId);
            }
        });
    }
});

// ============================================
// Form Submission
// ============================================

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            notes: document.getElementById('notes').value.trim()
        };
        
        // Validate all fields
        let isValid = true;
        
        if (!formInputs.name.validate(formData.name)) {
            showError('name', formInputs.name.error);
            isValid = false;
        }
        
        if (!formInputs.phone.validate(formData.phone)) {
            showError('phone', formInputs.phone.error);
            isValid = false;
        }
        
        if (!formInputs.service.validate(formData.service)) {
            showError('service', formInputs.service.error);
            isValid = false;
        }
        
        if (!formInputs.date.validate(formData.date)) {
            showError('date', formInputs.date.error);
            isValid = false;
        }
        
        if (!formInputs.time.validate(formData.time)) {
            showError('time', formInputs.time.error);
            isValid = false;
        }
        
        if (!isValid) {
            // Scroll to first error
            const firstError = document.querySelector('.error-message:not(:empty)');
            if (firstError) {
                firstError.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Format date for display
        const dateObj = new Date(formData.date);
        const formattedDate = dateObj.toLocaleDateString('en-GB', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Format time for display
        const timeObj = new Date(`2000-01-01T${formData.time}`);
        const formattedTime = timeObj.toLocaleTimeString('en-GB', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        // Create WhatsApp message
        let message = `Hi Byency Salon, I want to book an appointment.\n\n`;
        message += `*My Details:*\n`;
        message += `Name: ${formData.name}\n`;
        message += `Phone: ${formData.phone}\n`;
        message += `Service: ${formData.service}\n`;
        message += `Preferred Date: ${formattedDate}\n`;
        message += `Preferred Time: ${formattedTime}\n`;
        
        if (formData.notes) {
            message += `\n*Additional Notes:*\n${formData.notes}`;
        }
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/254718454437?text=${encodedMessage}`;
        
        // Track form submission
        trackFormSubmit(formData);
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Reset form after a short delay
        setTimeout(() => {
            bookingForm.reset();
            // Clear any errors
            Object.keys(formInputs).forEach(inputId => clearError(inputId));
        }, 500);
    });
}

// ============================================
// Video Tracking
// ============================================

const reviewsVideo = document.getElementById('reviewsVideo');
if (reviewsVideo) {
    reviewsVideo.addEventListener('play', () => {
        trackVideoPlay();
    });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Set Minimum Date for Date Input
// ============================================

const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ============================================
// Initialize on DOM Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Byency Salon website loaded successfully');
    
    // Initialize scroll reveal
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
    
    // Handle initial sticky CTA state
    handleStickyCTA();
});

// ============================================
// Performance Optimization
// ============================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
