// Particle system for background
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(37, 99, 235, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Advanced carousel for testimonials
class TestimonialCarousel {
    constructor(container) {
        this.container = container;
        this.slides = container.querySelectorAll('.testimonial__card');
        this.currentSlide = 0;
        this.autoPlayInterval = 5000;
        this.isPlaying = true;
        
        this.init();
    }
    
    init() {
        this.createIndicators();
        this.createNavigation();
        this.startAutoPlay();
        this.addTouchSupport();
    }
    
    createIndicators() {
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.className = 'carousel__indicators';
        
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = 'carousel__indicator';
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicatorsContainer.appendChild(indicator);
        });
        
        this.container.appendChild(indicatorsContainer);
        this.indicators = indicatorsContainer.querySelectorAll('.carousel__indicator');
    }
    
    createNavigation() {
        const prevBtn = document.createElement('button');
        prevBtn.className = 'carousel__nav carousel__nav--prev';
        prevBtn.innerHTML = '‹';
        prevBtn.addEventListener('click', () => this.prevSlide());
        
        const nextBtn = document.createElement('button');
        nextBtn.className = 'carousel__nav carousel__nav--next';
        nextBtn.innerHTML = '›';
        nextBtn.addEventListener('click', () => this.nextSlide());
        
        this.container.appendChild(prevBtn);
        this.container.appendChild(nextBtn);
    }
    
    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    }
    
    prevSlide() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prev);
    }
    
    startAutoPlay() {
        if (this.isPlaying) {
            this.autoPlayTimer = setInterval(() => this.nextSlide(), this.autoPlayInterval);
        }
    }
    
    stopAutoPlay() {
        clearInterval(this.autoPlayTimer);
        this.isPlaying = false;
    }
    
    addTouchSupport() {
        let startX = 0;
        let endX = 0;
        
        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        });
    }
}

// Advanced loading screen
class LoadingScreen {
    constructor() {
        this.createLoader();
        this.show();
    }
    
    createLoader() {
        this.loader = document.createElement('div');
        this.loader.className = 'loading-screen';
        this.loader.innerHTML = `
            <div class="loading-screen__content">
                <div class="loading-screen__logo">DigitalCraft</div>
                <div class="loading-screen__spinner">
                    <div class="spinner"></div>
                </div>
                <div class="loading-screen__progress">
                    <div class="progress-bar">
                        <div class="progress-fill"></div>
                    </div>
                    <span class="progress-text">0%</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.loader);
    }
    
    show() {
        this.loader.classList.add('active');
        this.simulateLoading();
    }
    
    hide() {
        this.loader.classList.add('fade-out');
        setTimeout(() => {
            this.loader.remove();
        }, 500);
    }
    
    simulateLoading() {
        const progressFill = this.loader.querySelector('.progress-fill');
        const progressText = this.loader.querySelector('.progress-text');
        let progress = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => this.hide(), 500);
            }
            
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.round(progress) + '%';
        }, 100);
    }
}

// 3D Tilt Effect for cards
class TiltEffect {
    constructor(elements) {
        this.elements = elements;
        this.init();
    }
    
    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', (e) => this.handleMouseMove(e, element));
            element.addEventListener('mouseleave', (e) => this.handleMouseLeave(e, element));
        });
    }
    
    handleMouseMove(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -10;
        const rotateY = (x - centerX) / centerX * 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    }
    
    handleMouseLeave(e, element) {
        element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
}

// Magnetic button effect
class MagneticButtons {
    constructor(buttons) {
        this.buttons = buttons;
        this.init();
    }
    
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => this.handleMouseMove(e, button));
            button.addEventListener('mouseleave', (e) => this.handleMouseLeave(e, button));
        });
    }
    
    handleMouseMove(e, button) {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = 100;
        
        if (distance < maxDistance) {
            const strength = (maxDistance - distance) / maxDistance;
            const moveX = x * strength * 0.3;
            const moveY = y * strength * 0.3;
            
            button.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
        }
    }
    
    handleMouseLeave(e, button) {
        button.style.transform = 'translate(0px, 0px) scale(1)';
    }
}

// Text reveal animation
class TextReveal {
    constructor(elements) {
        this.elements = elements;
        this.init();
    }
    
    init() {
        this.elements.forEach(element => {
            this.wrapWords(element);
        });
        
        this.observeElements();
    }
    
    wrapWords(element) {
        const text = element.textContent;
        const words = text.split(' ');
        
        element.innerHTML = words.map(word => 
            `<span class="word"><span class="word-inner">${word}</span></span>`
        ).join(' ');
    }
    
    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateWords(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        this.elements.forEach(element => observer.observe(element));
    }
    
    animateWords(element) {
        const words = element.querySelectorAll('.word-inner');
        
        words.forEach((word, index) => {
            setTimeout(() => {
                word.style.animation = 'slideInUp 0.8s ease-out forwards';
            }, index * 100);
        });
    }
}

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen
    new LoadingScreen();
    
    // Initialize particle system for hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const canvas = document.createElement('canvas');
        canvas.className = 'particle-canvas';
        heroSection.appendChild(canvas);
        new ParticleSystem(canvas);
    }
    
    // Initialize testimonial carousel
    const testimonialContainer = document.querySelector('.testimonials__grid');
    if (testimonialContainer) {
        new TestimonialCarousel(testimonialContainer);
    }
    
    // Initialize 3D tilt effect for cards
    const tiltCards = document.querySelectorAll('.service__card, .portfolio__item, .testimonial__card');
    if (tiltCards.length > 0) {
        new TiltEffect(tiltCards);
    }
    
    // Initialize magnetic buttons
    const magneticButtons = document.querySelectorAll('.btn');
    if (magneticButtons.length > 0) {
        new MagneticButtons(magneticButtons);
    }
    
    // Initialize text reveal animation
    const textRevealElements = document.querySelectorAll('.hero__title, .section__title');
    if (textRevealElements.length > 0) {
        new TextReveal(textRevealElements);
    }
});

