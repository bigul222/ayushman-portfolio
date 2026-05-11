/**
 * Cyberpunk Portfolio - Main JavaScript
 * Ayushman Mohapatra
 */

// DOM Elements
const preloader = document.getElementById('preloader');
const mainContent = document.getElementById('main-content');
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const scrollProgress = document.querySelector('.scroll-progress');
const themeToggle = document.getElementById('theme-toggle');
const musicToggle = document.getElementById('music-toggle');
const typingText = document.getElementById('typing-text');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.querySelector('.send-btn');
const contactForm = document.getElementById('contact-form');

// State Management
let isThemePink = false;
let isMusicPlaying = false;
let currentTheme = 'blue';
let hasInteracted = false;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCursor();
    initNavigation();
    initThemeToggle();
    initMusicToggle();
    initTypingAnimation();
    initScrollProgress();
    initAOS();
    initChatbot();
    initContactForm();
    initModals();
    initProjectCards();
    initParticles();
});

// Preloader Functionality
function initPreloader() {
    // Simulate loading time
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            mainContent.classList.add('loaded');
        }, 500);
    }, 2000);
}

// Custom Cursor
function initCursor() {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    });

    // Cursor interaction effects
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Hide cursor on scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        cursor.style.opacity = '0';
        cursorFollower.style.opacity = '0';
        
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            cursor.style.opacity = '1';
            cursorFollower.style.opacity = '1';
        }, 100);
    });
}

// Navigation
function initNavigation() {
    // Hamburger Menu Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click with auto-play music
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Auto-play music when clicking navigation links
            if (window.audioManager) {
                window.audioManager.playAmbientMusic();
                
                // Update Play/Pause button state if it exists
                const playPauseBtn = document.getElementById('play-pause-btn');
                if (playPauseBtn) {
                    playPauseBtn.classList.add('playing');
                    playPauseBtn.title = 'Pause Music';
                    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }
            }
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Navbar background change on scroll
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(5, 5, 16, 0.95)';
        } else {
            navbar.style.background = 'rgba(5, 5, 16, 0.9)';
        }
    });
}

// Theme Toggle
function initThemeToggle() {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('theme-pink');
        isThemePink = !isThemePink;
        
        // Update theme state
        currentTheme = isThemePink ? 'pink' : 'blue';
        
        // Play UI sound
        playUISound();
        
        // Update button icon
        const icon = themeToggle.querySelector('i');
        if (isThemePink) {
            icon.classList.remove('fa-palette');
            icon.classList.add('fa-moon');
            themeToggle.title = 'Switch to Blue Theme';
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-palette');
            themeToggle.title = 'Switch to Pink Theme';
        }
    });
}

// Music Toggle
function initMusicToggle() {
    musicToggle.addEventListener('click', () => {
        isMusicPlaying = !isMusicPlaying;
        
        if (isMusicPlaying) {
            playAmbientMusic();
            musicToggle.style.background = 'var(--primary-color)';
            musicToggle.style.color = 'var(--background-color)';
            musicToggle.title = 'Mute Music';
        } else {
            stopAmbientMusic();
            musicToggle.style.background = 'var(--card-background)';
            musicToggle.style.color = 'var(--primary-color)';
            musicToggle.title = 'Play Music';
        }
    });
}

// Typing Animation
function initTypingAnimation() {
    const texts = [
        "Hi, I'm Ayushman Mohapatra",
        "AI Engineer in Progress",
        "Machine Learning Enthusiast",
        "Full Stack Developer"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let deletingSpeed = 50;
    let pauseTime = 2000;

    function typeWriter() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex--);
            typingSpeed = deletingSpeed;
        } else {
            typingText.textContent = currentText.substring(0, charIndex++);
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeWriter, pauseTime);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeWriter, 500);
        } else {
            setTimeout(typeWriter, typingSpeed);
        }
    }

    typeWriter();
}

// Scroll Progress
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// AOS Initialization
function initAOS() {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
}

// AI Chatbot
function initChatbot() {
    // Initial greeting
    addBotMessage("Hello! I'm Ayushman's AI Assistant. How can I help you today?");
    
    // Chatbot responses
    const responses = {
        'skills': "Ayushman specializes in Python, Machine Learning, Deep Learning (CNN), and Full Stack Development. He's currently learning Advanced Java and improving his Full Stack Python skills.",
        'projects': "Ayushman has worked on several impressive projects including Medical Insurance Cost Prediction, Handwriting Detection, Spam Mail Detection, and his flagship project EmoTune AI - a CNN-based emotion detection system that suggests music based on your mood!",
        'education': "Ayushman is currently pursuing his B.Tech in CSE-AIML from GIET University, Gunupur. He completed his 10th and 12th from Kendriya Vidyalaya.",
        'research': "He developed an ML Study Planner & Efficiency Tracker that collected real student data and created a supervised learning model to optimize study schedules. The system achieved 85%+ accuracy!",
        'goals': "Ayushman aims to become a leading AI Engineer, specializing in Deep Learning and Computer Vision. He's passionate about creating real-world AI solutions that make a difference.",
        'contact': "You can reach Ayushman through his Instagram (@_.ayushs._), GitHub (bigul222), or email (ayushmanmohapatra72@gmail.com).",
        'default': "I'm not sure about that. Try asking about skills, projects, education, research, goals, or contact information!"
    };

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = userInput.value.trim();
        if (message === '') return;

        addUserMessage(message);
        userInput.value = '';

        // Process message and generate response
        setTimeout(() => {
            const lowerMessage = message.toLowerCase();
            let response = responses.default;

            if (lowerMessage.includes('skill') || lowerMessage.includes('technology')) {
                response = responses.skills;
            } else if (lowerMessage.includes('project') || lowerMessage.includes('work')) {
                response = responses.projects;
            } else if (lowerMessage.includes('education') || lowerMessage.includes('college') || lowerMessage.includes('university')) {
                response = responses.education;
            } else if (lowerMessage.includes('research') || lowerMessage.includes('study') || lowerMessage.includes('ml')) {
                response = responses.research;
            } else if (lowerMessage.includes('goal') || lowerMessage.includes('aim') || lowerMessage.includes('future')) {
                response = responses.goals;
            } else if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email')) {
                response = responses.contact;
            }

            addBotMessage(response);
        }, 1000);
    }

    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.textContent = message;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        messageDiv.textContent = message;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    window.clearChat = function() {
        chatMessages.innerHTML = '';
        addBotMessage("Chat cleared! How can I help you today?");
    };
}

// Contact Form
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate form submission
        alert('Message sent successfully! Ayushman will get back to you soon.');
        contactForm.reset();
    });
}

// Modals
function initModals() {
    // Open modal function
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'block';
        playUISound();
    };

    // Close modal function
    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'none';
    };

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Particles Animation
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = Math.random() > 0.5 ? '#00f3ff' : '#ff00ff';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Create particles
    const particles = [];
    function createParticles() {
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    }
    createParticles();

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 243, 255, ${1 - distance / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
            
            particles[i].update();
            particles[i].draw();
        }
        
        requestAnimationFrame(animate);
    }
    animate();
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function downloadResume() {
    // Simulate resume download
    alert('Resume download will be implemented with actual resume file.');
}

function playUISound() {
    // Create a simple cyberpunk UI sound
    if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContext();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    }
}

function playAmbientMusic() {
    // This would play actual ambient music in a real implementation
    console.log('Ambient cyberpunk music started');
}

function stopAmbientMusic() {
    console.log('Ambient cyberpunk music stopped');
}

// Project Cards Interactivity
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', (e) => {
            // If the user clicked a link inside the card, let the browser handle it
            if (e.target.tagName === 'A' || e.target.parentElement.tagName === 'A') {
                return;
            }
            
            // Otherwise, open the demo link (the first btn-primary)
            const demoLink = card.querySelector('.btn-primary');
            if (demoLink && demoLink.href !== '#' && demoLink.href !== '') {
                window.open(demoLink.href, '_blank');
                playUISound();
            }
        });
    });
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.downloadResume = downloadResume;