/* ========================================
   PORTAFOLIO WEB - JAVASCRIPT
   Archivo de lógica y funcionalidad
   ======================================== */

// ========================================
// 1. MENÚ HAMBURGUESA (RESPONSIVE)
// ========================================

/**
 * Función para manejar el menú de navegación en dispositivos móviles
 * Alterna la clase 'active' para mostrar/ocultar el menú
 */
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Evento click en el botón hamburguesa
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animación del botón hamburguesa (transformar en X)
            navToggle.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer click en un enlace
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// ========================================
// 2. CARRUSEL DE PROYECTOS
// ========================================

/**
 * Clase para manejar el carrusel de proyectos
 * Implementa navegación por botones e indicadores
 */
class Carousel {
    constructor() {
        // Elementos del DOM
        this.track = document.getElementById('carousel-track');
        this.slides = Array.from(this.track.children);
        this.nextButton = document.getElementById('carousel-next');
        this.prevButton = document.getElementById('carousel-prev');
        this.dotsNav = document.getElementById('carousel-nav');
        
        // Estado actual
        this.currentIndex = 0;
        
        // Inicializar carrusel
        this.init();
    }
    
    /**
     * Inicializa todos los componentes del carrusel
     */
    init() {
        if (!this.track || this.slides.length === 0) return;
        
        // Crear indicadores de navegación
        this.createIndicators();
        
        // Configurar eventos de los botones
        this.setupEventListeners();
        
        // Mostrar primer slide
        this.updateSlidePosition();
    }
    
    /**
     * Crea los indicadores de navegación (puntos)
     */
    createIndicators() {
        this.slides.forEach((slide, index) => {
            const button = document.createElement('button');
            button.classList.add('carousel__indicator');
            
            // Marcar el primer indicador como activo
            if (index === 0) {
                button.classList.add('carousel__indicator--active');
            }
            
            // Evento click para navegar al slide correspondiente
            button.addEventListener('click', () => {
                this.goToSlide(index);
            });
            
            this.dotsNav.appendChild(button);
        });
        
        this.indicators = Array.from(this.dotsNav.children);
    }
    
    /**
     * Configura los eventos de los botones de navegación
     */
    setupEventListeners() {
        // Botón siguiente
        this.nextButton.addEventListener('click', () => {
            this.nextSlide();
        });
        
        // Botón anterior
        this.prevButton.addEventListener('click', () => {
            this.prevSlide();
        });
        
        // Navegación con teclado (flechas)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
        
        // Opcional: Auto-play (descomenta si deseas que avance automáticamente)
        // this.startAutoPlay();
    }
    
    /**
     * Navega al siguiente slide
     */
    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updateSlidePosition();
    }
    
    /**
     * Navega al slide anterior
     */
    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updateSlidePosition();
    }
    
    /**
     * Navega a un slide específico
     * @param {number} index - Índice del slide
     */
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlidePosition();
    }
    
    /**
     * Actualiza la posición del carrusel y los indicadores
     */
    updateSlidePosition() {
        // Calcular desplazamiento
        const slideWidth = this.slides[0].getBoundingClientRect().width;
        const amountToMove = slideWidth * this.currentIndex;
        
        // Mover el track
        this.track.style.transform = `translateX(-${amountToMove}px)`;
        
        // Actualizar clase active de los slides
        this.slides.forEach((slide, index) => {
            if (index === this.currentIndex) {
                slide.classList.add('carousel__slide--active');
            } else {
                slide.classList.remove('carousel__slide--active');
            }
        });
        
        // Actualizar indicadores
        this.updateIndicators();
    }
    
    /**
     * Actualiza el estado de los indicadores
     */
    updateIndicators() {
        this.indicators.forEach((indicator, index) => {
            if (index === this.currentIndex) {
                indicator.classList.add('carousel__indicator--active');
            } else {
                indicator.classList.remove('carousel__indicator--active');
            }
        });
    }
    
    /**
     * Inicia reproducción automática (opcional)
     * Descomenta en setupEventListeners() para activar
     */
    startAutoPlay() {
        setInterval(() => {
            this.nextSlide();
        }, 5000); // Cambia cada 5 segundos
    }
}

// ========================================
// 3. FORMULARIO DE CONTACTO
// ========================================

/**
 * Maneja el envío del formulario de contacto
 * Abre el cliente de correo del usuario con los datos prellenados
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            // Prevenir el envío tradicional del formulario
            e.preventDefault();
            
            // Obtener los valores de los campos
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // EDITABLE: Cambia este correo por tu correo personal
            const destinationEmail = 'jonathan.cortezjai@ug.edu.ec';
            
            // Construir el asunto del correo
            const subject = `Contacto desde portafolio - ${name}`;
            
            // Construir el cuerpo del correo
            const body = `
            Nombre: ${name}
            Correo: ${email}
            Mensaje: ${message}
            --- Este mensaje fue enviado desde el formulario de contacto del portafolio web.`.trim();
            
            // Codificar el asunto y el cuerpo para la URL
            const mailtoLink = `mailto:${destinationEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Abrir el cliente de correo
            window.location.href = mailtoLink;
            
            // Opcional: Mostrar mensaje de confirmación
            showFormConfirmation();
            
            // Opcional: Limpiar el formulario después de 2 segundos
            setTimeout(() => {
                form.reset();
            }, 2000);
        });
    }
}

/**
 * Muestra un mensaje de confirmación después del envío
 */
function showFormConfirmation() {
    // Crear elemento de mensaje
    const message = document.createElement('div');
    message.textContent = '✓ Abriendo tu cliente de correo...';
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    // Agregar al DOM
    document.body.appendChild(message);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 3000);
}

// ========================================
// 4. SMOOTH SCROLL PARA NAVEGACIÓN
// ========================================

/**
 * Mejora el scroll suave al hacer click en los enlaces de navegación
 * Ajusta el desplazamiento para compensar el header fijo
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar enlaces que solo son "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calcular posición con offset para el header fijo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                // Scroll suave a la posición
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// 5. HEADER DINÁMICO AL HACER SCROLL
// ========================================

/**
 * Añade/quita sombra al header cuando el usuario hace scroll
 * Mejora la experiencia visual
 */
function initScrollHeader() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ========================================
// 6. ANIMACIÓN DE BARRAS DE HABILIDADES
// ========================================

/**
 * Anima las barras de progreso cuando entran en el viewport
 * Usa Intersection Observer para detectar visibilidad
 */
function initSkillsAnimation() {
    const skillBars = document.querySelectorAll('.skill__progress');
    
    // Configurar Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Elemento visible, iniciar animación
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                
                // Animar con un pequeño delay
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 100);
                
                // Dejar de observar después de animar
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5 // Activar cuando el 50% es visible
    });
    
    // Observar todas las barras
    skillBars.forEach(bar => observer.observe(bar));
}

// ========================================
// 7. VALIDACIÓN DE FORMULARIO EN TIEMPO REAL
// ========================================

/**
 * Valida los campos del formulario en tiempo real
 * Proporciona feedback inmediato al usuario
 */
function initFormValidation() {
    const emailInput = document.getElementById('email');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    // Validar email
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(this.value)) {
                this.style.borderColor = '#E94B3C';
                showValidationMessage(this, 'Por favor, ingresa un correo válido');
            } else {
                this.style.borderColor = '#4CAF50';
                removeValidationMessage(this);
            }
        });
    }
    
    // Validar nombre (mínimo 3 caracteres)
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.trim().length < 3) {
                this.style.borderColor = '#E94B3C';
                showValidationMessage(this, 'El nombre debe tener al menos 3 caracteres');
            } else {
                this.style.borderColor = '#4CAF50';
                removeValidationMessage(this);
            }
        });
    }
    
    // Validar mensaje (mínimo 10 caracteres)
    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            if (this.value.trim().length < 10) {
                this.style.borderColor = '#E94B3C';
                showValidationMessage(this, 'El mensaje debe tener al menos 10 caracteres');
            } else {
                this.style.borderColor = '#4CAF50';
                removeValidationMessage(this);
            }
        });
    }
}

/**
 * Muestra mensaje de validación debajo del campo
 */
function showValidationMessage(input, message) {
    removeValidationMessage(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'validation-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #E94B3C;
        font-size: 0.875rem;
        margin-top: 5px;
    `;
    
    input.parentElement.appendChild(errorDiv);
}

/**
 * Elimina mensaje de validación
 */
function removeValidationMessage(input) {
    const existingMessage = input.parentElement.querySelector('.validation-message');
    if (existingMessage) {
        existingMessage.remove();
    }
}

// ========================================
// 8. INICIALIZACIÓN AL CARGAR LA PÁGINA
// ========================================

/**
 * Evento que se ejecuta cuando el DOM está completamente cargado
 * Inicializa todas las funcionalidades del sitio
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portafolio cargado correctamente');
    
    // Inicializar menú móvil
    initMobileMenu();
    
    // Inicializar carrusel de proyectos
    const carousel = new Carousel();
    
    // Inicializar formulario de contacto
    initContactForm();
    
    // Inicializar scroll suave
    initSmoothScroll();
    
    // Inicializar header dinámico
    initScrollHeader();
    
    // Inicializar animación de habilidades
    initSkillsAnimation();
    
    // Inicializar validación de formulario
    initFormValidation();
    
    console.log('✅ Todas las funcionalidades inicializadas');
});

// ========================================
// 9. OPTIMIZACIÓN: LAZY LOADING DE IMÁGENES (OPCIONAL)
// ========================================

/**
 * Carga diferida de imágenes para mejorar el rendimiento
 * Descomenta este código si tienes muchas imágenes
 */
/*
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}
*/

// ========================================
// 10. UTILIDADES ADICIONALES
// ========================================

/**
 * Función utilitaria para detectar si un elemento está en el viewport
 * @param {HTMLElement} element - Elemento a verificar
 * @returns {boolean}
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Función para hacer scroll a un elemento específico
 * @param {string} elementId - ID del elemento destino
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ========================================
// NOTAS IMPORTANTES PARA EL DESARROLLADOR
// ========================================

/*
 * INSTRUCCIONES DE PERSONALIZACIÓN:
 * 
 * 1. FORMULARIO DE CONTACTO (Línea 173):
 *    - Cambia 'tu.email@ejemplo.com' por tu correo personal
 * 
 * 2. CARRUSEL AUTO-PLAY (Línea 138):
 *    - Descomenta la línea para activar el cambio automático de slides
 * 
 * 3. LAZY LOADING (Línea 439):
 *    - Descomenta la función si tienes muchas imágenes
 *    - Cambia src="..." por data-src="..." en las etiquetas <img>
 * 
 * 4. VELOCIDAD DEL CARRUSEL (Línea 244):
 *    - Modifica el valor de 5000 (milisegundos) para cambiar la velocidad
 * 
 * 5. VALIDACIÓN PERSONALIZADA:
 *    - Modifica las funciones en la sección 7 para agregar más validaciones
 * 
 * DEBUGGING:
 * - Abre la consola del navegador (F12) para ver los mensajes de estado
 * - Los console.log() te ayudarán a identificar si las funciones se ejecutan correctamente
 */