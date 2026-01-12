// ============================================
// VIETNAMESE NEW YEAR LUCKY MONEY - EFFECTS.JS
// Visual Effects & Animations
// ============================================

// ============================================
// CONFETTI EFFECT
// ============================================

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    
    const colors = ['#ffd700', '#ff6b6b', '#ff8c00', '#ffed4e', '#c41e3a', '#ff1493'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random properties
            const left = Math.random() * 100;
            const size = Math.random() * 10 + 5;
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 0.5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            confetti.style.left = `${left}%`;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            container.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }, i * 10);
    }
}

// ============================================
// FIREWORKS EFFECT
// ============================================

function createFirework(x, y) {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    
    const colors = ['#ffd700', '#ff6b6b', '#ff8c00', '#ffed4e'];
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = Math.random() * 100 + 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        container.appendChild(particle);
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        let frame = 0;
        
        const animate = () => {
            frame++;
            posX += vx / 60;
            posY += vy / 60 + frame * 0.5; // Gravity
            opacity -= 0.02;
            
            particle.style.left = `${posX}px`;
            particle.style.top = `${posY}px`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// ============================================
// LUCKY MONEY RAIN EFFECT
// ============================================

function createMoneyRain() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    
    const moneyCount = 20;
    const moneySymbols = ['💰', '💵', '💴', '💶', '💷', '🧧'];
    
    for (let i = 0; i < moneyCount; i++) {
        setTimeout(() => {
            const money = document.createElement('div');
            money.textContent = moneySymbols[Math.floor(Math.random() * moneySymbols.length)];
            money.style.position = 'absolute';
            money.style.left = `${Math.random() * 100}%`;
            money.style.top = '-50px';
            money.style.fontSize = `${Math.random() * 20 + 20}px`;
            money.style.pointerEvents = 'none';
            money.style.zIndex = '999';
            
            const duration = Math.random() * 2 + 2;
            const rotation = Math.random() * 360;
            
            money.style.animation = `moneyFall ${duration}s linear forwards`;
            money.style.transform = `rotate(${rotation}deg)`;
            
            container.appendChild(money);
            
            setTimeout(() => {
                money.remove();
            }, duration * 1000);
        }, i * 100);
    }
}

// Add money fall animation to document
if (!document.querySelector('#moneyFallStyle')) {
    const style = document.createElement('style');
    style.id = 'moneyFallStyle';
    style.textContent = `
        @keyframes moneyFall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// SPARKLE EFFECT
// ============================================

function createSparkles(element) {
    if (!element) return;
    
    const rect = element.getBoundingClientRect();
    const sparkleCount = 15;
    
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = `${rect.left + Math.random() * rect.width}px`;
            sparkle.style.top = `${rect.top + Math.random() * rect.height}px`;
            sparkle.style.fontSize = `${Math.random() * 20 + 10}px`;
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkle 1s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }, i * 50);
    }
}

// Add sparkle animation to document
if (!document.querySelector('#sparkleStyle')) {
    const style = document.createElement('style');
    style.id = 'sparkleStyle';
    style.textContent = `
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.2) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// GOLDEN GLOW EFFECT
// ============================================

function addGoldenGlow(element) {
    if (!element) return;
    
    element.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.5)';
    element.style.transition = 'box-shadow 0.3s ease';
    
    setTimeout(() => {
        element.style.boxShadow = '';
    }, 2000);
}

// ============================================
// SHAKE ANIMATION
// ============================================

function shakeElement(element) {
    if (!element) return;
    
    element.classList.add('shake');
    
    setTimeout(() => {
        element.classList.remove('shake');
    }, 500);
}

// ============================================
// NUMBER COUNT UP ANIMATION
// ============================================

function animateNumberCountUp(element, start, end, duration) {
    if (!element) return;
    
    const startTime = performance.now();
    const range = end - start;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(start + range * easeProgress);
        element.textContent = currentValue.toLocaleString('vi-VN') + 'đ';
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ============================================
// BOUNCE ANIMATION
// ============================================

function bounceElement(element) {
    if (!element) return;
    
    element.style.animation = 'bounce 0.5s ease';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Add bounce animation to document
if (!document.querySelector('#bounceStyle')) {
    const style = document.createElement('style');
    style.id = 'bounceStyle';
    style.textContent = `
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-20px); }
            50% { transform: translateY(-10px); }
            75% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// PULSE GLOW EFFECT
// ============================================

function pulseGlow(element, color = '#ffd700') {
    if (!element) return;
    
    const originalBoxShadow = element.style.boxShadow;
    let scale = 1;
    let growing = true;
    let pulseCount = 0;
    
    const interval = setInterval(() => {
        if (growing) {
            scale += 0.1;
            if (scale >= 1.5) growing = false;
        } else {
            scale -= 0.1;
            if (scale <= 1) {
                growing = true;
                pulseCount++;
            }
        }
        
        element.style.boxShadow = `0 0 ${scale * 20}px rgba(255, 215, 0, ${scale / 2})`;
        
        if (pulseCount >= 3) {
            clearInterval(interval);
            element.style.boxShadow = originalBoxShadow;
        }
    }, 50);
}

// ============================================
// FLOATING HEARTS EFFECT
// ============================================

function createFloatingHearts() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    
    const hearts = ['❤️', '💛', '💚', '💙', '💜', '🧡'];
    const heartCount = 10;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.bottom = '-50px';
            heart.style.fontSize = `${Math.random() * 20 + 20}px`;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            
            container.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}

// Add float up animation
if (!document.querySelector('#floatUpStyle')) {
    const style = document.createElement('style');
    style.id = 'floatUpStyle';
    style.textContent = `
        @keyframes floatUp {
            to {
                transform: translateY(-100vh);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// RANDOM CELEBRATION EFFECT
// ============================================

function celebrateWin(amount) {
    // Confetti for all wins
    createConfetti();
    
    // Extra effects for big wins
    if (amount >= 500000) {
        setTimeout(() => createMoneyRain(), 500);
        setTimeout(() => createFloatingHearts(), 1000);
    }
    
    if (amount >= 1000000) {
        // Multiple fireworks for million+ wins
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        setTimeout(() => createFirework(centerX - 100, centerY), 300);
        setTimeout(() => createFirework(centerX + 100, centerY), 600);
        setTimeout(() => createFirework(centerX, centerY - 100), 900);
    }
}

// ============================================
// EXPORT FUNCTIONS
// ============================================

// Make functions available globally
window.celebrateWin = celebrateWin;
window.createConfetti = createConfetti;
window.createFirework = createFirework;
window.createMoneyRain = createMoneyRain;
window.createSparkles = createSparkles;
window.addGoldenGlow = addGoldenGlow;
window.shakeElement = shakeElement;
window.animateNumberCountUp = animateNumberCountUp;
window.bounceElement = bounceElement;
window.pulseGlow = pulseGlow;
window.createFloatingHearts = createFloatingHearts;
