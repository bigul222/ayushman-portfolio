/**
 * Cyberpunk Portfolio - Animations JavaScript
 * Ayushman Mohapatra
 */

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initRadarChart();
    initSkillBars();
    initScrollAnimations();
    initFloatingElements();
    initNeonEffects();
});

// Radar Chart for Skills
function initRadarChart() {
    const ctx = document.getElementById('skills-radar').getContext('2d');
    
    // Skills data
    const skillsData = {
        labels: ['Machine Learning', 'Deep Learning', 'Python', 'Full Stack', 'DSA', 'Data Handling'],
        datasets: [{
            label: 'Skill Level',
            data: [85, 75, 90, 60, 70, 80],
            backgroundColor: 'rgba(0, 243, 255, 0.2)',
            borderColor: '#00f3ff',
            borderWidth: 3,
            pointBackgroundColor: '#ff00ff',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8,
            pointHoverBackgroundColor: '#00f3ff',
            pointHoverBorderColor: '#fff'
        }]
    };

    const config = {
        type: 'radar',
        data: skillsData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    pointLabels: {
                        color: '#fff',
                        font: {
                            family: 'Orbitron',
                            size: 12
                        }
                    },
                    ticks: {
                        display: false,
                        max: 100,
                        min: 0,
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#00f3ff',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.raw + '% Proficiency';
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    };

    new Chart(ctx, config);
}

// Skill Bars Animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    // Observer to trigger animation when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }
        });
    });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Scroll-based Animations
function initScrollAnimations() {
    // GSAP ScrollTrigger animations
    if (typeof gsap !== 'undefined') {
        // Hero section animation
        gsap.from('.hero-text', {
            opacity: 0,
            y: 50,
            duration: 1.5,
            ease: 'power3.out'
        });

        gsap.from('.hero-actions', {
            opacity: 0,
            y: 30,
            duration: 1.5,
            delay: 0.5,
            ease: 'power3.out'
        });

        // Section animations
        gsap.utils.toArray('.section').forEach((section, i) => {
            gsap.from(section, {
                opacity: 0,
                y: 50,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Project cards animation
        gsap.utils.toArray('.project-card').forEach((card, i) => {
            gsap.from(card, {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: i * 0.1,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Floating elements
        gsap.to('.floating-element', {
            y: -20,
            duration: 3,
            ease: 'power1.inOut',
            yoyo: true,
            repeat: -1
        });
    }
}

// Floating Elements Animation
function initFloatingElements() {
    // Add floating animation to specific elements
    const floatingElements = document.querySelectorAll('.floating-element, .research-icon, .timeline-dot');
    
    floatingElements.forEach((element, index) => {
        if (typeof gsap !== 'undefined') {
            gsap.to(element, {
                y: -10,
                duration: 2,
                ease: 'power1.inOut',
                yoyo: true,
                repeat: -1,
                delay: index * 0.1
            });
        } else {
            // Fallback CSS animation
            element.style.animation = `floating 3s ease-in-out infinite`;
            element.style.animationDelay = `${index * 0.2}s`;
        }
    });
}

// Neon Effects Animation
function initNeonEffects() {
    // Glitch effect on neon text
    const neonTexts = document.querySelectorAll('.neon-text, .neon-title');
    
    neonTexts.forEach(text => {
        // Add glitch effect
        text.classList.add('glitch-text');
        text.setAttribute('data-text', text.textContent);
        
        // Random flicker effect
        setInterval(() => {
            if (Math.random() > 0.8) {
                text.style.textShadow = '0 0 20px var(--primary-color), 0 0 30px var(--primary-color)';
            } else {
                text.style.textShadow = '0 0 10px var(--primary-color)';
            }
        }, 1000);
    });

    // Pulse effect on buttons
    const pulseButtons = document.querySelectorAll('.pulse-btn, .btn');
    pulseButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.boxShadow = '0 0 20px var(--primary-color), 0 0 30px var(--primary-color)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.boxShadow = '0 0 10px var(--primary-color)';
        });
    });
}

// Matrix Rain Effect
function initMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-container';
    matrixContainer.style.position = 'fixed';
    matrixContainer.style.top = '0';
    matrixContainer.style.left = '0';
    matrixContainer.style.width = '100%';
    matrixContainer.style.height = '100%';
    matrixContainer.style.pointerEvents = 'none';
    matrixContainer.style.zIndex = '-1';
    matrixContainer.style.overflow = 'hidden';
    
    document.body.appendChild(matrixContainer);

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    function createMatrixStream() {
        const stream = document.createElement('div');
        stream.className = 'matrix-stream';
        stream.style.position = 'absolute';
        stream.style.top = '0';
        stream.style.left = Math.random() * 100 + '%';
        stream.style.fontSize = '14px';
        stream.style.color = '#00f3ff';
        stream.style.textShadow = '0 0 5px #00f3ff';
        stream.style.fontFamily = 'monospace';
        
        const length = Math.floor(Math.random() * 20) + 10;
        let position = 0;
        
        function update() {
            if (position < length) {
                const char = document.createElement('div');
                char.className = 'matrix-char';
                char.style.position = 'absolute';
                char.style.top = position * 14 + 'px';
                char.style.left = '0';
                char.style.opacity = Math.random();
                char.textContent = chars[Math.floor(Math.random() * chars.length)];
                stream.appendChild(char);
                position++;
            }
            
            // Move characters down
            const chars = stream.querySelectorAll('.matrix-char');
            chars.forEach((char, index) => {
                const currentTop = parseInt(char.style.top);
                char.style.top = (currentTop + 14) + 'px';
                
                if (currentTop > window.innerHeight) {
                    char.remove();
                }
            });
        }
        
        setInterval(update, 100);
        matrixContainer.appendChild(stream);
    }
    
    // Create multiple streams
    for (let i = 0; i < 20; i++) {
        setTimeout(createMatrixStream, i * 500);
    }
}

// Cyber Grid Animation
function initCyberGrid() {
    const grid = document.createElement('div');
    grid.className = 'cyber-grid';
    document.body.appendChild(grid);
}

// Hologram Effect
function initHologramEffect() {
    const hologramElements = document.querySelectorAll('.hologram-bg, .cyberpunk-border');
    
    hologramElements.forEach(element => {
        element.style.background = 'linear-gradient(45deg, transparent 46%, rgba(255, 255, 255, 0.1) 50%, transparent 54%)';
        element.style.backgroundSize = '20px 20px';
        element.style.animation = 'hologram 10s linear infinite';
    });
}

// Particle Effects
function initParticleEffects() {
    // Floating particles in hero section
    const hero = document.querySelector('.hero');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random();
        particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
        
        hero.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 15000);
    }
    
    // Create particles periodically
    setInterval(createParticle, 1000);
}

// Terminal Effects
function initTerminalEffects() {
    // Add terminal cursor to typing text
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        typingText.appendChild(cursor);
    }
    
    // Add scanline effect
    const scanline = document.createElement('div');
    scanline.className = 'scanline-overlay';
    document.body.appendChild(scanline);
}

// Responsive Animations
function initResponsiveAnimations() {
    window.addEventListener('resize', () => {
        // Recalculate positions for responsive elements
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
        });
    });
}

// Performance Optimization
function optimizeAnimations() {
    // Reduce animation quality on low-end devices
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    if (isLowEnd) {
        document.body.style.setProperty('--transition-speed', '0.1s');
        document.body.classList.add('low-end-device');
        
        // Disable heavy animations
        const heavyElements = document.querySelectorAll('.matrix-container, .cyber-grid');
        heavyElements.forEach(el => el.style.display = 'none');
    }
}

// Initialize all animation effects
function initAllAnimations() {
    initRadarChart();
    initSkillBars();
    initScrollAnimations();
    initFloatingElements();
    initNeonEffects();
    initMatrixRain();
    initCyberGrid();
    initHologramEffect();
    initParticleEffects();
    initTerminalEffects();
    initResponsiveAnimations();
    optimizeAnimations();
}

// Export for global access
window.initAllAnimations = initAllAnimations;