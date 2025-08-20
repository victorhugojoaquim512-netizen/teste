// Dynamic Black Background Effects
class DynamicBlackBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.waves = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.animationId = null;
        
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.createParticles();
        this.createWaves();
        this.bindEvents();
        this.animate();
    }
    
    createCanvas() {
        // Create main background canvas
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'dynamic-background';
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background: linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%);
            pointer-events: none;
        `;
        
        document.body.insertBefore(this.canvas, document.body.firstChild);
        this.ctx = this.canvas.getContext('2d');
        this.resize();
    }
    
    createParticles() {
        const particleCount = 80;
        this.particles = [];
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.6 + 0.2,
                color: this.getRandomBlackShade(),
                pulseSpeed: Math.random() * 0.02 + 0.01,
                pulsePhase: Math.random() * Math.PI * 2
            });
        }
    }
    
    createWaves() {
        this.waves = [];
        for (let i = 0; i < 3; i++) {
            this.waves.push({
                amplitude: 50 + i * 20,
                frequency: 0.01 + i * 0.005,
                phase: i * Math.PI / 3,
                speed: 0.02 + i * 0.01,
                opacity: 0.1 - i * 0.02
            });
        }
    }
    
    getRandomBlackShade() {
        const shades = [
            'rgba(64, 64, 64, 0.8)',    // Dark gray
            'rgba(32, 32, 32, 0.9)',    // Darker gray
            'rgba(96, 96, 96, 0.7)',    // Medium gray
            'rgba(16, 16, 16, 0.95)',   // Almost black
            'rgba(48, 48, 48, 0.85)'    // Dark charcoal
        ];
        return shades[Math.floor(Math.random() * shades.length)];
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    bindEvents() {
        window.addEventListener('resize', () => this.resize());
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Add scroll effect
        window.addEventListener('scroll', () => {
            const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
            this.updateParticlesOnScroll(scrollPercent);
        });
    }
    
    updateParticlesOnScroll(scrollPercent) {
        this.particles.forEach(particle => {
            particle.vx += (Math.random() - 0.5) * 0.1 * scrollPercent;
            particle.vy += (Math.random() - 0.5) * 0.1 * scrollPercent;
        });
    }
    
    drawParticles() {
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                const force = (150 - distance) / 150;
                particle.vx -= dx * force * 0.001;
                particle.vy -= dy * force * 0.001;
            }
            
            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // Keep particles in bounds
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
            
            // Pulsing effect
            particle.pulsePhase += particle.pulseSpeed;
            const pulseOpacity = particle.opacity + Math.sin(particle.pulsePhase) * 0.3;
            const pulseSize = particle.size + Math.sin(particle.pulsePhase) * 0.5;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, pulseSize, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color.replace(/[\d\.]+\)$/g, `${pulseOpacity})`);
            this.ctx.fill();
            
            // Draw connections
            this.particles.slice(index + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (120 - distance) / 120 * 0.3;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.strokeStyle = `rgba(64, 64, 64, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });
    }
    
    drawWaves() {
        const time = Date.now() * 0.001;
        
        this.waves.forEach(wave => {
            this.ctx.beginPath();
            this.ctx.moveTo(0, this.canvas.height / 2);
            
            for (let x = 0; x <= this.canvas.width; x += 5) {
                const y = this.canvas.height / 2 + 
                         Math.sin(x * wave.frequency + wave.phase + time * wave.speed) * wave.amplitude;
                this.ctx.lineTo(x, y);
            }
            
            this.ctx.lineTo(this.canvas.width, this.canvas.height);
            this.ctx.lineTo(0, this.canvas.height);
            this.ctx.closePath();
            
            this.ctx.fillStyle = `rgba(32, 32, 32, ${wave.opacity})`;
            this.ctx.fill();
        });
    }
    
    drawGeometricShapes() {
        const time = Date.now() * 0.001;
        
        // Rotating triangles
        for (let i = 0; i < 5; i++) {
            const x = (this.canvas.width / 6) * (i + 1);
            const y = this.canvas.height / 2 + Math.sin(time + i) * 100;
            const size = 20 + Math.sin(time * 2 + i) * 10;
            const rotation = time * 0.5 + i;
            
            this.ctx.save();
            this.ctx.translate(x, y);
            this.ctx.rotate(rotation);
            
            this.ctx.beginPath();
            this.ctx.moveTo(0, -size);
            this.ctx.lineTo(-size * 0.866, size * 0.5);
            this.ctx.lineTo(size * 0.866, size * 0.5);
            this.ctx.closePath();
            
            this.ctx.strokeStyle = `rgba(48, 48, 48, 0.4)`;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            this.ctx.restore();
        }
        
        // Floating rectangles
        for (let i = 0; i < 8; i++) {
            const x = Math.sin(time * 0.3 + i) * this.canvas.width * 0.3 + this.canvas.width / 2;
            const y = Math.cos(time * 0.4 + i) * this.canvas.height * 0.2 + this.canvas.height / 2;
            const width = 30 + Math.sin(time + i) * 15;
            const height = 20 + Math.cos(time + i) * 10;
            const rotation = time * 0.2 + i;
            
            this.ctx.save();
            this.ctx.translate(x, y);
            this.ctx.rotate(rotation);
            
            this.ctx.fillStyle = `rgba(64, 64, 64, 0.2)`;
            this.ctx.fillRect(-width/2, -height/2, width, height);
            
            this.ctx.strokeStyle = `rgba(96, 96, 96, 0.3)`;
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(-width/2, -height/2, width, height);
            
            this.ctx.restore();
        }
    }
    
    drawNoise() {
        const imageData = this.ctx.createImageData(this.canvas.width, this.canvas.height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
            if (Math.random() < 0.02) {
                const intensity = Math.random() * 30;
                data[i] = intensity;     // Red
                data[i + 1] = intensity; // Green
                data[i + 2] = intensity; // Blue
                data[i + 3] = 20;        // Alpha
            }
        }
        
        this.ctx.putImageData(imageData, 0, 0);
    }
    
    animate() {
        // Clear canvas with gradient background
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Create gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        gradient.addColorStop(0, '#000000');
        gradient.addColorStop(0.5, '#1a1a1a');
        gradient.addColorStop(1, '#000000');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw all effects
        this.drawWaves();
        this.drawGeometricShapes();
        this.drawParticles();
        this.drawNoise();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Enhanced particle system for specific sections
class SectionParticles {
    constructor(sectionSelector, options = {}) {
        this.section = document.querySelector(sectionSelector);
        if (!this.section) return;
        
        this.options = {
            particleCount: options.particleCount || 30,
            color: options.color || 'rgba(64, 64, 64, 0.6)',
            size: options.size || 2,
            speed: options.speed || 0.5,
            ...options
        };
        
        this.init();
    }
    
    init() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        this.section.style.position = 'relative';
        this.section.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        const rect = this.section.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    createParticles() {
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * this.options.speed,
                vy: (Math.random() - 0.5) * this.options.speed,
                size: Math.random() * this.options.size + 1,
                opacity: Math.random() * 0.5 + 0.3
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
            this.ctx.fillStyle = this.options.color.replace(/[\d\.]+\)$/g, `${particle.opacity})`);
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create main dynamic background
    const dynamicBg = new DynamicBlackBackground();
    
    // Add section-specific particles
    setTimeout(() => {
        new SectionParticles('.hero', {
            particleCount: 40,
            color: 'rgba(96, 96, 96, 0.4)',
            size: 3,
            speed: 0.3
        });
        
        new SectionParticles('.services', {
            particleCount: 25,
            color: 'rgba(48, 48, 48, 0.5)',
            size: 2,
            speed: 0.4
        });
        
        new SectionParticles('.contact', {
            particleCount: 20,
            color: 'rgba(32, 32, 32, 0.6)',
            size: 2.5,
            speed: 0.2
        });
    }, 1000);
});

// Add CSS for enhanced visual effects
const dynamicBackgroundStyles = `
    body {
        background: #000000 !important;
    }
    
    .hero {
        background: rgba(0, 0, 0, 0.3) !important;
        backdrop-filter: blur(1px);
    }
    
    .services {
        background: rgba(0, 0, 0, 0.2) !important;
    }
    
    .about {
        background: rgba(0, 0, 0, 0.1) !important;
    }
    
    .portfolio {
        background: rgba(0, 0, 0, 0.15) !important;
    }
    
    .testimonials {
        background: rgba(0, 0, 0, 0.25) !important;
    }
    
    .contact {
        background: rgba(0, 0, 0, 0.2) !important;
    }
    
    .footer {
        background: linear-gradient(135deg, #000000, #1a1a1a) !important;
    }
    
    /* Enhanced card effects on black background */
    .service__card,
    .portfolio__item,
    .testimonial__card {
        background: rgba(255, 255, 255, 0.95) !important;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3) !important;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .service__card:hover,
    .portfolio__item:hover,
    .testimonial__card:hover {
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4) !important;
        transform: translateY(-10px) scale(1.02);
    }
    
    /* Header adjustments */
    .header {
        background: rgba(0, 0, 0, 0.9) !important;
        backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .nav__logo-text {
        color: #ffffff !important;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
    }
    
    .nav__link {
        color: #ffffff !important;
    }
    
    .nav__link:hover,
    .nav__link.active {
        color: #ffffff !important;
        text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
    }
    
    /* Text adjustments for better contrast */
    .hero__title,
    .section__title {
        color: #ffffff !important;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }
    
    .hero__description,
    .section__subtitle {
        color: #e5e5e5 !important;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    /* Button enhancements */
    .btn--primary {
        box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4), 0 0 20px rgba(255, 255, 255, 0.1) !important;
    }
    
    .btn--secondary {
        border-color: #ffffff !important;
        color: #ffffff !important;
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
    }
`;

// Inject dynamic background styles
const dynamicStyleSheet = document.createElement('style');
dynamicStyleSheet.textContent = dynamicBackgroundStyles;
document.head.appendChild(dynamicStyleSheet);
