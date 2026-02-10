/* ============================================
   ZOOMLINE ENGINEERING WEBSITE JAVASCRIPT
   Slideshow Functionality & Interactive Features
   ============================================ */

// ============================================
// CACHE BUSTING - Force fresh content load
// ============================================
(function() {
    // Prevent caching of this script and related resources
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function(registrations) {
            for(let registration of registrations) {
                registration.unregister();
            }
        });
    }
    
    // Clear browser cache on page load (if possible)
    if ('caches' in window) {
        caches.keys().then(function(names) {
            for (let name of names) {
                caches.delete(name);
            }
        });
    }
})();

// ============================================
// SLIDESHOW FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    initializeSlideshow();
    initializeContactForm();
    initializeEquipmentFilter();
    initializeQuoteButtons();
    initializeMobileNav();
    initializeQuoteModal();
});

/**
 * Initialize the auto-rotating slideshow
 * Features:
 * - Auto-rotation every 5-7 seconds
 * - Manual navigation with arrow buttons
 * - Slide indicators (dots)
 * - Smooth transitions
 */
function initializeSlideshow() {
    const slides = Array.from(document.querySelectorAll('.slide')).sort((a, b) => {
        const orderA = Number(a.dataset.order) || 0;
        const orderB = Number(b.dataset.order) || 0;
        return orderA - orderB;
    });
    const indicators = Array.from(document.querySelectorAll('.indicator')).sort((a, b) => {
        const orderA = Number(a.dataset.slide) || 0;
        const orderB = Number(b.dataset.slide) || 0;
        return orderA - orderB;
    });
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Only initialize if slideshow exists on the page
    if (slides.length === 0) {
        return;
    }

    let currentSlide = 1; // default to second slide
    let slideInterval;
    const slideIntervalTime = 8000;
    const autoRotate = false;

    /**
     * Show a specific slide
     * @param {number} index - The index of the slide to show
     */
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Ensure index is within valid range
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Add active class to current slide and indicator
        slides[currentSlide].classList.add('active');
        if (indicators[currentSlide]) {
            indicators[currentSlide].classList.add('active');
        }
    }

    /**
     * Move to next slide
     */
    function nextSlide() {
        showSlide(currentSlide + 1);
        if (autoRotate) {
            resetSlideInterval();
        }
    }

    /**
     * Move to previous slide
     */
    function prevSlide() {
        showSlide(currentSlide - 1);
        if (autoRotate) {
            resetSlideInterval();
        }
    }

    /**
     * Start auto-rotation
     */
    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    /**
     * Reset auto-rotation timer
     */
    function resetSlideInterval() {
        clearInterval(slideInterval);
        startSlideInterval();
    }

    /**
     * Stop auto-rotation (useful when user interacts manually)
     */
    function stopSlideInterval() {
        clearInterval(slideInterval);
    }

    // Event Listeners for Navigation Arrows
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            nextSlide();
            if (autoRotate) {
                stopSlideInterval();
                setTimeout(startSlideInterval, slideIntervalTime);
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            prevSlide();
            if (autoRotate) {
                stopSlideInterval();
                setTimeout(startSlideInterval, slideIntervalTime);
            }
        });
    }

    // Event Listeners for Slide Indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function () {
            showSlide(index);
            if (autoRotate) {
                stopSlideInterval();
                setTimeout(startSlideInterval, slideIntervalTime);
            }
        });
    });

    // Pause slideshow on hover (optional enhancement)
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer && autoRotate) {
        slideshowContainer.addEventListener('mouseenter', stopSlideInterval);
        slideshowContainer.addEventListener('mouseleave', startSlideInterval);
    }

    // Keyboard navigation support
    document.addEventListener('keydown', function (e) {
        if (slides.length === 0) return;

        if (e.key === 'ArrowLeft') {
            prevSlide();
            if (autoRotate) {
                stopSlideInterval();
                setTimeout(startSlideInterval, slideIntervalTime);
            }
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            if (autoRotate) {
                stopSlideInterval();
                setTimeout(startSlideInterval, slideIntervalTime);
            }
        }
    });

    // Initialize: Show first slide and start auto-rotation
    showSlide(currentSlide);
    if (autoRotate) {
        startSlideInterval();
    }

    // Handle images that fail to load (for placeholder images)
    const slideImages = document.querySelectorAll('.slide-image');
    slideImages.forEach(img => {
        img.addEventListener('error', function () {
            // Create a placeholder if image fails to load
            this.style.backgroundColor = '#4a7c59';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.alt = 'Image placeholder';
        });
    });
}

// ============================================
// CONTACT FORM FUNCTIONALITY
// ============================================

/**
 * Initialize contact form with validation and submission handling
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (validateForm(formData)) {
            // Simulate form submission (in a real application, this would send to a server)
            submitForm(formData);
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.copy-email').forEach(button => {
        button.addEventListener('click', () => {
            const email = button.dataset.email;
            navigator.clipboard.writeText(email).then(() => {
                button.classList.add('copied');
                setTimeout(() => {
                    button.classList.remove('copied');
                }, 1500);
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const modalButtons = document.querySelectorAll('.ghost-inline');
    const modalCloseEls = document.querySelectorAll('[data-modal-close]');
    const fullscreenBtn = document.querySelector('.brochure-modal-fullscreen');
    const modalContent = document.querySelector('.brochure-modal-content');

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalSelector = button.dataset.modal;
            const modal = document.querySelector(modalSelector);
            if (modal) {
                modal.classList.add('open');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (fullscreenBtn && modalContent) {
        fullscreenBtn.addEventListener('click', () => {
            modalContent.classList.toggle('fullscreen');
            fullscreenBtn.classList.toggle('active');
        });
    }

    modalCloseEls.forEach(el => {
        el.addEventListener('click', () => closeModal(el.closest('.brochure-modal')));
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.brochure-modal.open').forEach(modal => closeModal(modal));
        }
    });

    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            modalContent && modalContent.classList.remove('fullscreen');
            fullscreenBtn && fullscreenBtn.classList.remove('active');
        }
    }
});

/**
 * Validate contact form data
 * @param {Object} formData - The form data to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateForm(formData) {
    // Reset any previous error styles
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });

    let isValid = true;

    // Validate name
    if (!formData.name || formData.name.trim().length < 2) {
        showFieldError('name', 'Please enter a valid name');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate subject
    if (!formData.subject || formData.subject.trim().length < 3) {
        showFieldError('subject', 'Please enter a subject');
        isValid = false;
    }

    // Validate message
    if (!formData.message || formData.message.trim().length < 10) {
        showFieldError('message', 'Please enter a message (at least 10 characters)');
        isValid = false;
    }

    return isValid;
}

/**
 * Show error for a specific form field
 * @param {string} fieldId - The ID of the field
 * @param {string} message - The error message
 */
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '#d32f2f';
        // You could also show a message here if desired
    }
}

/**
 * Submit the contact form
 * @param {Object} formData - The form data to submit
 */
function submitForm(formData) {
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;

    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate API call (replace with actual API call in production)
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Show success message
        showFormMessage('success', 'Thank you! Your message has been sent successfully. We will get back to you soon.');

        // Reset form
        document.getElementById('contactForm').reset();
    }, 1500);
}

/**
 * Show a message to the user (success or error)
 * @param {string} type - 'success' or 'error'
 * @param {string} message - The message to display
 */
function showFormMessage(type, message) {
    // Remove any existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.padding = '1rem';
    messageDiv.style.marginTop = '1rem';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.color = type === 'success' ? '#2d5f3f' : '#d32f2f';
    messageDiv.style.backgroundColor = type === 'success' ? '#e8f5e9' : '#ffebee';
    messageDiv.style.border = `2px solid ${type === 'success' ? '#4a7c59' : '#d32f2f'}`;

    // Insert message after form
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// ============================================
// EQUIPMENT FILTERING (Machines page)
// ============================================

function initializeEquipmentFilter() {
    const filterButtons = document.querySelectorAll('.filter-button');
    const filterSelects = document.querySelectorAll('.filter-select');
    const capacityMin = document.getElementById('capacityMin');
    const capacityMax = document.getElementById('capacityMax');
    const weightMin = document.getElementById('weightMin');
    const weightMax = document.getElementById('weightMax');
    const capacityMinValue = document.getElementById('capacityMinValue');
    const capacityMaxValue = document.getElementById('capacityMaxValue');
    const weightMinValue = document.getElementById('weightMinValue');
    const weightMaxValue = document.getElementById('weightMaxValue');
    const equipmentCards = document.querySelectorAll('.equipment-card');
    const categorySelect = document.querySelector('select[data-filter-type=\"category\"]');
    const treeButtons = document.querySelectorAll('.tree-node, .tree-leaf');

    if (!equipmentCards.length) {
        return;
    }

    const filters = {
        category: categorySelect ? categorySelect.value || 'all' : 'all',
        power: 'all',
        height: 'all',
        capacityMin: capacityMin ? Number(capacityMin.value) : 0,
        capacityMax: capacityMax ? Number(capacityMax.value) : Infinity,
        weightMin: weightMin ? Number(weightMin.value) : 0,
        weightMax: weightMax ? Number(weightMax.value) : Infinity
    };

    // Initialize from selects if present
    filterSelects.forEach(select => {
        const type = select.dataset.filterType;
        if (type && filters.hasOwnProperty(type)) {
            filters[type] = select.value || filters[type];
        }
    });

    function matchesHeight(cardHeight, filterValue) {
        const heightNum = Number(cardHeight);
        if (!heightNum) return true;
        if (filterValue === 'low') return heightNum <= 12;
        if (filterValue === 'mid') return heightNum > 12 && heightNum <= 25;
        if (filterValue === 'high') return heightNum > 25;
        return true;
    }

    function applyFilters() {
        equipmentCards.forEach(card => {
            const cardCategory = card.dataset.category || 'all';
            const cardPower = card.dataset.power || 'all';
            const cardHeight = card.dataset.height || '';
            const cardCapacity = Number(card.dataset.capacity) || 0;
            const cardMass = Number(card.dataset.mass) || 0;

            const categoryMatch = filters.category === 'all' || cardCategory === filters.category;
            const powerMatch = filters.power === 'all' || cardPower === filters.power;
            const heightMatch = matchesHeight(cardHeight, filters.height);
            const capacityMatch = cardCapacity >= filters.capacityMin && cardCapacity <= filters.capacityMax;
            const weightMatch = cardMass === 0 || (cardMass >= filters.weightMin && cardMass <= filters.weightMax);

            const isMatch = categoryMatch && powerMatch && heightMatch && capacityMatch && weightMatch;
            card.classList.toggle('is-hidden', !isMatch);
        });

        // update filled track for dual sliders
        const percentCapMin = capacityMin ? Math.max(0, Math.min(100, ((filters.capacityMin - Number(capacityMin.min)) / (Number(capacityMin.max) - Number(capacityMin.min))) * 100)) : 0;
        const percentCapMax = capacityMax ? Math.max(0, Math.min(100, ((filters.capacityMax - Number(capacityMax.min)) / (Number(capacityMax.max) - Number(capacityMax.min))) * 100)) : 100;
        const percentWtMin = weightMin ? Math.max(0, Math.min(100, ((filters.weightMin - Number(weightMin.min)) / (Number(weightMin.max) - Number(weightMin.min))) * 100)) : 0;
        const percentWtMax = weightMax ? Math.max(0, Math.min(100, ((filters.weightMax - Number(weightMax.min)) / (Number(weightMax.max) - Number(weightMax.min))) * 100)) : 100;

        const sliderContainers = document.querySelectorAll('.dual-slider');
        sliderContainers.forEach(container => {
            if (container.contains(capacityMin)) {
                container.style.setProperty('--range-min', `${percentCapMin}%`);
                container.style.setProperty('--range-max', `${percentCapMax}%`);
            }
            if (container.contains(weightMin)) {
                container.style.setProperty('--range-min', `${percentWtMin}%`);
                container.style.setProperty('--range-max', `${percentWtMax}%`);
            }
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const type = button.dataset.filterType || 'category';
            const value = button.dataset.filter || 'all';

            // set active state within same type group
            document.querySelectorAll(`.filter-button[data-filter-type="${type}"]`).forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');

            filters[type] = value;
            applyFilters();
        });
    });

    filterSelects.forEach(select => {
        select.addEventListener('change', () => {
            const type = select.dataset.filterType || 'category';
            const value = select.value || 'all';
            if (filters.hasOwnProperty(type)) {
                filters[type] = value;
                applyFilters();
            }
        });
    });

    // Tree navigation: set category and optionally scroll to a specific model
    treeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category || 'all';
            if (categorySelect) {
                categorySelect.value = category;
                categorySelect.dispatchEvent(new Event('change', { bubbles: true }));
            }
            const targetId = btn.dataset.target;
            if (targetId) {
                const card = document.getElementById(targetId);
                if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    if (capacityMin && capacityMax) {
        const syncCapacity = () => {
            if (filters.capacityMin > filters.capacityMax) {
                filters.capacityMin = filters.capacityMax;
                capacityMin.value = filters.capacityMin;
            }
            if (filters.capacityMax < filters.capacityMin) {
                filters.capacityMax = filters.capacityMin;
                capacityMax.value = filters.capacityMax;
            }
            if (capacityMinValue && capacityMaxValue) {
                capacityMinValue.textContent = `${filters.capacityMin} kg`;
                capacityMaxValue.textContent = `${filters.capacityMax} kg`;
            }
            applyFilters();
        };
        capacityMin.addEventListener('input', () => {
            filters.capacityMin = Number(capacityMin.value);
            syncCapacity();
        });
        capacityMax.addEventListener('input', () => {
            filters.capacityMax = Number(capacityMax.value);
            syncCapacity();
        });
        syncCapacity();
    }

    if (weightMin && weightMax) {
        const syncWeight = () => {
            if (filters.weightMin > filters.weightMax) {
                filters.weightMin = filters.weightMax;
                weightMin.value = filters.weightMin;
            }
            if (filters.weightMax < filters.weightMin) {
                filters.weightMax = filters.weightMin;
                weightMax.value = filters.weightMax;
            }
            if (weightMinValue && weightMaxValue) {
                weightMinValue.textContent = `${filters.weightMin} kg`;
                weightMaxValue.textContent = `${filters.weightMax} kg`;
            }
            applyFilters();
        };
        weightMin.addEventListener('input', () => {
            filters.weightMin = Number(weightMin.value);
            syncWeight();
        });
        weightMax.addEventListener('input', () => {
            filters.weightMax = Number(weightMax.value);
            syncWeight();
        });
        syncWeight();
    }

    applyFilters();

    // Z-index management for sliders
    const sliders = document.querySelectorAll('.dual-slider input[type="range"]');
    sliders.forEach(slider => {
        // Handle input events (works for both mouse and touch)
        slider.addEventListener('input', function () {
            // Reset z-index for all sliders in this container
            const container = this.parentElement;
            const siblings = container.querySelectorAll('input[type="range"]');
            siblings.forEach(sib => sib.style.zIndex = 2);
            // Bring current to front
            this.style.zIndex = 3;
        });
        
        // Ensure touch events work properly on mobile
        slider.addEventListener('touchstart', function(e) {
            // Prevent default to avoid scrolling while dragging
            e.stopPropagation();
            const container = this.parentElement;
            const siblings = container.querySelectorAll('input[type="range"]');
            siblings.forEach(sib => sib.style.zIndex = 2);
            this.style.zIndex = 3;
        }, { passive: false });
        
        slider.addEventListener('touchmove', function(e) {
            // Allow the slider to update during touch move
            e.stopPropagation();
        }, { passive: true });
        
        slider.addEventListener('touchend', function(e) {
            e.stopPropagation();
        }, { passive: true });
    });
}

// ============================================
// WHATSAPP QUOTE CTA (Machines page)
// ============================================

function initializeQuoteButtons() {
    const quoteButtons = document.querySelectorAll('.quote-btn');
    if (!quoteButtons.length) return;

    const phone = '971547082719';

    quoteButtons.forEach(btn => {
        btn.addEventListener('click', e => {
            const card = btn.closest('.equipment-card');
            const model = card ? (card.querySelector('h3')?.textContent || '').trim() : '';
            const category = card?.dataset.category || '';
            const power = card?.dataset.power || '';
            const height = card?.dataset.height || '';
            const capacity = card?.dataset.capacity || '';

            const text = `Hello, I'd like a quote for Model: ${model}\nPlease share price, availability, and delivery options.`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        });
    });
}

// ============================================
// QUOTE REQUEST MODAL
// ============================================

function initializeQuoteModal() {
    const quoteBtn = document.getElementById('requestQuoteBtn');
    const quoteModal = document.getElementById('quoteModal');
    const quoteForm = document.getElementById('quoteForm');
    
    if (!quoteBtn || !quoteModal || !quoteForm) {
        return;
    }

    // Open modal
    quoteBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openQuoteModal();
    });

    // Close modal handlers
    const closeButtons = quoteModal.querySelectorAll('[data-modal-close]');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            closeQuoteModal();
        });
    });

    // Close on overlay click
    const overlay = quoteModal.querySelector('.quote-modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeQuoteModal();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && quoteModal.getAttribute('aria-hidden') === 'false') {
            closeQuoteModal();
        }
    });

    // Form submission
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleQuoteSubmission();
    });
}

function openQuoteModal() {
    const quoteModal = document.getElementById('quoteModal');
    if (quoteModal) {
        quoteModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

function closeQuoteModal() {
    const quoteModal = document.getElementById('quoteModal');
    if (quoteModal) {
        quoteModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        // Reset form
        const form = document.getElementById('quoteForm');
        if (form) {
            form.reset();
        }
    }
}

function handleQuoteSubmission() {
    const form = document.getElementById('quoteForm');
    const submitBtn = form.querySelector('.quote-submit-btn');
    const formData = {
        name: document.getElementById('quoteName').value.trim(),
        email: document.getElementById('quoteEmail').value.trim(),
        phone: document.getElementById('quotePhone').value.trim(),
        equipment: document.getElementById('quoteEquipment').value,
        message: document.getElementById('quoteMessage').value.trim()
    };

    // Validate form
    if (!formData.name || formData.name.length < 2) {
        alert('Please enter a valid name');
        return;
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (!formData.phone || formData.phone.length < 8) {
        alert('Please enter a valid phone number');
        return;
    }

    if (!formData.message || formData.message.length < 10) {
        alert('Please provide project details (at least 10 characters)');
        return;
    }

    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Prepare WhatsApp message
    const phone = '971547082719';
    let whatsappMessage = `Hello, I'd like to request a quote.\n\n`;
    whatsappMessage += `Name: ${formData.name}\n`;
    whatsappMessage += `Email: ${formData.email}\n`;
    whatsappMessage += `Phone: ${formData.phone}\n`;
    if (formData.equipment) {
        whatsappMessage += `Equipment: ${formData.equipment}\n`;
    }
    whatsappMessage += `\nProject Details:\n${formData.message}`;

    // Simulate form submission (in production, send to server)
    setTimeout(() => {
        // Open WhatsApp with pre-filled message
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');

        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Show success message
        alert('Thank you! Your quote request has been sent. We will contact you soon.');

        // Close modal and reset form
        closeQuoteModal();
    }, 500);
}

// ============================================
// MOBILE FILTER SIDEBAR TOGGLE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const filterToggle = document.getElementById('mobileFilterToggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    const closeBtn = document.getElementById('closeFilterSidebar');
    
    // Only initialize if filter sidebar exists (equipment category pages)
    if (!filterSidebar || !filterToggle) return;

    // Ensure filter button stays visible on mobile - static position
    function ensureFilterButtonVisible() {
        if (window.innerWidth <= 900 && filterToggle) {
            filterToggle.style.setProperty('display', 'flex', 'important');
            filterToggle.style.setProperty('visibility', 'visible', 'important');
            filterToggle.style.setProperty('opacity', '1', 'important');
            filterToggle.style.setProperty('z-index', '9999', 'important');
            filterToggle.style.setProperty('pointer-events', 'auto', 'important');
            filterToggle.style.setProperty('position', 'fixed', 'important');
        }
    }

    function toggleFilters(e) {
        if (e) e.stopPropagation();
        const isActive = filterSidebar.classList.contains('active');
        filterSidebar.classList.toggle('active');
        document.body.style.overflow = isActive ? '' : 'hidden';
        ensureFilterButtonVisible();
    }

    // Initialize button visibility
    ensureFilterButtonVisible();
    
    // Set up event listeners
    filterToggle.addEventListener('click', toggleFilters);
    
    if (closeBtn) {
        closeBtn.addEventListener('click', toggleFilters);
    }
    
    // Ensure button stays visible on resize
    window.addEventListener('resize', () => {
        ensureFilterButtonVisible();
    });
    
    // Ensure button stays visible when menu state changes
    const bodyObserver = new MutationObserver(() => {
        ensureFilterButtonVisible();
    });
    
    bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });
    
    // Periodic check to ensure visibility
    setInterval(ensureFilterButtonVisible, 1000);
});

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================

function initializeMobileNav() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (!menuBtn || !navMenu) return;

    // Remove any existing overlay
    const existingOverlay = document.querySelector('.nav-overlay');
    if (existingOverlay) {
        existingOverlay.remove();
    }

    menuBtn.setAttribute('aria-expanded', 'false');

    // Prevent any swipe gestures from opening the menu
    let touchStartX = 0;
    let touchStartY = 0;

    const closeMenu = () => {
        navMenu.classList.remove('open');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
        navMenu.classList.add('open');
        menuBtn.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        document.body.classList.add('menu-open');
    };

    // Only allow menu to open via button click
    menuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Prevent touch events from opening menu
    document.addEventListener('touchstart', (e) => {
        // Only track touches outside the menu button and menu
        if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (touchStartX === 0) return;
        
        const touchCurrentX = e.touches[0].clientX;
        const touchCurrentY = e.touches[0].clientY;
        const diffX = touchCurrentX - touchStartX;
        const diffY = touchCurrentY - touchStartY;

        // If horizontal swipe is detected, prevent it from opening menu
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
            // Prevent any swipe from right edge from opening menu
            if (diffX < 0 && !navMenu.classList.contains('open')) {
                e.preventDefault();
            }
        }
    }, { passive: false });

    document.addEventListener('touchend', () => {
        touchStartX = 0;
        touchStartY = 0;
    }, { passive: true });

    // Close menu when clicking outside the menu
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open')) {
            // If click is outside menu and button, close menu
            // Don't close if clicking on filter button
            const filterToggle = document.getElementById('mobileFilterToggle');
            if (!navMenu.contains(e.target) && !menuBtn.contains(e.target) && !filterToggle?.contains(e.target)) {
                closeMenu();
            }
        }
    });

    // Close menu when clicking nav links
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMenu());
    });

    // Close menu on window resize if desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    // Ensure menu is closed on page load
    closeMenu();
}

// ============================================
// NAVBAR SCROLL EFFECT (Optional Enhancement)
// ============================================

window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// IMAGE LOADING HANDLER
// ============================================

/**
 * Handle missing images gracefully
 */
function handleMissingImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function () {
            // Set a fallback background color
            if (this.id === 'company-logo') {
                this.style.display = 'none';
                // You could also create a text-based logo here
            } else {
                this.style.backgroundColor = '#4a7c59';
                this.style.minHeight = '200px';
            }
        });
    });
}

// Initialize image handling
handleMissingImages();
// ===== FADE-IN VIDEO SECTION ON SCROLL =====
document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".features-section");

    // Only initialize if the section exists on the page
    if (!section) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    section.classList.add("visible"); // fade in
                    observer.unobserve(section); // only trigger once
                }
            });
        },
        { threshold: 0.3 } // when 30% of section is visible
    );

    observer.observe(section);
});
