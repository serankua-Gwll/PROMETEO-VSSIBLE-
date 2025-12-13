function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);// ============================================
// SCRIPT PRINCIPAL - TechPro
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeFormValidation();
    initializeSmoothScroll();
    initializeScrollAnimations();
    initializeCounters();
    initializeAccessibility();
});

// ============================================
// VALIDACIÓN DE FORMULARIO
// ============================================

function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add('was-validated');
            return;
        }
        
        processFormSubmission(form);
    });
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    });
}

function processFormSubmission(form) {
    const formData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        empresa: document.getElementById('empresa').value,
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value,
        fecha: new Date().toLocaleString('es-ES')
    };
    
    showSuccessMessage(form, formData);
    
    form.reset();
    form.classList.remove('was-validated');
}

function showSuccessMessage(form, formData) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        <strong><i class="fas fa-check-circle me-2"></i>¡Solicitud enviada exitosamente!</strong>
        <p class="mb-0 mt-2">Gracias <strong>${formData.nombre}</strong>, hemos recibido tu solicitud. 
        Nos pondremos en contacto pronto a través de <strong>${formData.email}</strong>.</p>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    form.parentElement.insertBefore(alertDiv, form);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
    
    console.log('Formulario enviado:', formData);
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                const navbarToggle = document.querySelector('.navbar-toggler');
                if (navbarToggle && !navbarToggle.classList.contains('collapsed')) {
                    navbarToggle.click();
                }
            }
        });
    });
}

// ============================================
// ANIMACIONES AL SCROLL
// ============================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animatableElements = document.querySelectorAll(
        '.service-card, .advantage-card, .maintenance-item, .security-card, .section-header'
    );
    
    animatableElements.forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// CONTADORES ANIMADOS
// ============================================

function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent) || 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : counter.textContent.includes('/7') ? '/7' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : counter.textContent.includes('/7') ? '/7' : '');
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.unobserve(counter);
            }
        });
        
        observer.observe(counter);
    });
}

// ============================================
// ACCESIBILIDAD
// ============================================

function initializeAccessibility() {
    addAriaLabels();
    improveKeyboardNavigation();
    setupLiveRegions();
}

function addAriaLabels() {
    const icons = document.querySelectorAll('i.fas, i.fab');
    
    icons.forEach(icon => {
        const parent = icon.parentElement;
        
        if (!parent.textContent.trim().replace(icon.textContent, '')) {
            const ariaLabel = getIconLabel(icon);
            if (ariaLabel) {
                parent.setAttribute('aria-label', ariaLabel);
            }
        }
    });
}

function getIconLabel(icon) {
    const iconMap = {
        'fa-tools': 'Herramientas',
        'fa-shield-alt': 'Escudo de seguridad',
        'fa-database': 'Base de datos',
        'fa-network-wired': 'Red',
        'fa-laptop': 'Computadora',
        'fa-graduation-cap': 'Capacitación',
        'fa-hdd': 'Disco duro',
        'fa-sync-alt': 'Sincronización',
        'fa-thermometer-half': 'Temperatura',
        'fa-broom': 'Limpieza',
        'fa-cogs': 'Configuración',
        'fa-key': 'Contraseña',
        'fa-mobile-alt': 'Móvil',
        'fa-lock': 'Bloqueo',
        'fa-exclamation-triangle': 'Advertencia',
        'fa-user-shield': 'Usuario protegido',
        'fa-paper-plane': 'Enviar',
        'fa-check-circle': 'Completado',
        'fa-phone': 'Teléfono',
        'fa-envelope': 'Email',
        'fa-map-marker-alt': 'Ubicación',
        'fa-facebook': 'Facebook',
        'fa-twitter': 'Twitter',
        'fa-linkedin': 'LinkedIn',
        'fa-instagram': 'Instagram',
        'fa-server': 'Servidor',
        'fa-laptop-code': 'TechPro'
    };
    
    for (const [className, label] of Object.entries(iconMap)) {
        if (icon.classList.contains(className)) {
            return label;
        }
    }
    
    return null;
}

function improveKeyboardNavigation() {
    const focusableElements = document.querySelectorAll(
        'a, button, input, select, textarea, [tabindex]'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            if ((e.key === 'Enter' || e.key === ' ') && this.tagName !== 'TEXTAREA') {
                if (this.tagName === 'A' || this.tagName === 'BUTTON') {
                    this.click();
                }
            }
        });
    });
}

function setupLiveRegions() {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'visually-hidden';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
}

function announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
    }
}

// ============================================
// EVENTOS PERSONALIZADOS
// ============================================

window.addEventListener('load', function() {
    console.log('TechPro - Página cargada completamente');
    announceToScreenReader('Página de TechPro cargada. Bienvenido.');
});

window.addEventListener('online', function() {
    console.log('Conexión a internet restaurada');
    announceToScreenReader('Conexión a internet restaurada');
});

window.addEventListener('offline', function() {
    console.log('Conexión a internet perdida');
    announceToScreenReader('Conexión a internet perdida');
});

// ============================================
// INICIALIZACIÓN FINAL
// ============================================

console.log('TechPro - Scripts inicializados correctamente');
