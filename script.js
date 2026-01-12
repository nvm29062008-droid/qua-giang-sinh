// ============================================
// VIETNAMESE NEW YEAR LUCKY MONEY - SCRIPT.JS
// Money Logic with 80/20 Rule + Anti-Cheat
// ============================================

console.clear();

// ============================================
// MONEY DISTRIBUTION CONFIGURATION
// ============================================

const MONEY_RANGES = {
    // 80% of players get these amounts (lower tier)
    LOW_TIER: {
        probability: 0.80,
        amounts: [10000, 20000, 30000, 50000, 70000, 100000]
    },
    // 20% of players get these amounts (higher tier)
    HIGH_TIER: {
        probability: 0.20,
        amounts: [150000, 200000, 300000, 500000, 700000, 1000000]
    }
};

// Special names with custom ranges
const SPECIAL_PLAYERS = {
    'trâm': { min: 500000, max: 2000000 },
    'hà': { min: 500000, max: 2000000 },
    'vũ': { min: 300000, max: 1500000 },
    'linh': { min: 300000, max: 1500000 }
};

// ============================================
// ANTI-CHEAT SYSTEM
// ============================================

function checkIfAlreadyPlayed() {
    const playerName = localStorage.getItem('playerName');
    if (!playerName) {
        window.location.href = 'index.html';
        return true;
    }

    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    const normalizedName = playerName.toLowerCase().trim();
    
    const hasPlayed = leaderboard.some(entry => 
        entry.name.toLowerCase().trim() === normalizedName
    );

    return hasPlayed;
}

function saveToLeaderboard(name, amount) {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    
    leaderboard.push({
        name: name,
        amount: amount,
        timestamp: Date.now()
    });
    
    leaderboard.sort((a, b) => b.amount - a.amount);
    
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
}

// ============================================
// MONEY CALCULATION LOGIC
// ============================================

function calculateMoneyAmount(playerName) {
    const normalizedName = playerName.toLowerCase().trim();
    
    // Check if player is in special list
    if (SPECIAL_PLAYERS[normalizedName]) {
        const range = SPECIAL_PLAYERS[normalizedName];
        const amount = Math.floor(
            Math.random() * (range.max - range.min + 1) + range.min
        );
        return Math.floor(amount / 10000) * 10000; // Round to nearest 10k
    }
    
    // 80/20 rule for normal players
    const isHighTier = Math.random() < MONEY_RANGES.HIGH_TIER.probability;
    
    if (isHighTier) {
        // 20% get high tier amounts
        const amounts = MONEY_RANGES.HIGH_TIER.amounts;
        return amounts[Math.floor(Math.random() * amounts.length)];
    } else {
        // 80% get low tier amounts
        const amounts = MONEY_RANGES.LOW_TIER.amounts;
        return amounts[Math.floor(Math.random() * amounts.length)];
    }
}

// ============================================
// SLOT MACHINE LOGIC
// ============================================

function initializeSlotMachine() {
    for (let i = 1; i <= 6; i++) {
        const reel = document.getElementById(`reel${i}`);
        reel.innerHTML = '';
        
        // Create digit options 0-9 repeated multiple times
        for (let repeat = 0; repeat < 20; repeat++) {
            for (let digit = 0; digit <= 9; digit++) {
                const span = document.createElement('span');
                span.textContent = digit;
                reel.appendChild(span);
            }
        }
    }
}

function spinSlotMachine(finalAmount, callback) {
    const digits = finalAmount.toString().padStart(6, '0').split('');
    const spinDurations = [1500, 1800, 2100, 2400, 2700, 3000]; // Staggered stops
    
    const reels = [];
    for (let i = 1; i <= 6; i++) {
        reels.push(document.getElementById(`reel${i}`));
    }
    
    // Start spinning all reels
    reels.forEach((reel, index) => {
        reel.style.transition = 'transform 0.1s linear';
        let position = 0;
        
        const spinInterval = setInterval(() => {
            position -= 80; // Height of each digit
            reel.style.transform = `translateY(${position}px)`;
            
            if (position <= -1600) { // Reset position for infinite scroll effect
                position = 0;
                reel.style.transition = 'none';
                reel.style.transform = `translateY(0px)`;
                setTimeout(() => {
                    reel.style.transition = 'transform 0.1s linear';
                }, 50);
            }
        }, 100);
        
        // Stop at final digit after duration
        setTimeout(() => {
            clearInterval(spinInterval);
            
            const finalDigit = parseInt(digits[index]);
            const finalPosition = -(finalDigit * 80 + 1600); // Position to show the correct digit
            
            reel.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            reel.style.transform = `translateY(${finalPosition}px)`;
            
            // Check if this is the last reel
            if (index === 5) {
                setTimeout(() => {
                    if (callback) callback();
                }, 500);
            }
        }, spinDurations[index]);
    });
}

// ============================================
// MAIN SPIN FUNCTION
// ============================================

let hasSpun = false;

function spin() {
    if (hasSpun) {
        alert('⚠️ Bạn đã quay rồi! Chỉ được quay 1 lần.');
        return;
    }
    
    // Check anti-cheat
    if (checkIfAlreadyPlayed()) {
        alert('❌ Bạn đã nhận lì xì rồi! Mỗi người chỉ được nhận 1 lần.');
        const result = document.getElementById('result');
        result.innerHTML = '❌ Bạn đã nhận lì xì rồi!<br>Mỗi người chỉ được nhận 1 lần duy nhất.';
        result.classList.add('show');
        return;
    }
    
    hasSpun = true;
    
    const playerName = localStorage.getItem('playerName');
    const spinBtn = document.getElementById('spinBtn');
    const result = document.getElementById('result');
    
    // Disable button
    spinBtn.disabled = true;
    spinBtn.innerHTML = '<span>🎰 ĐANG QUAY... 🎰</span>';
    
    // Hide previous result
    result.classList.remove('show');
    result.innerHTML = '';
    
    // Calculate final amount
    const finalAmount = calculateMoneyAmount(playerName);
    
    // Initialize slot machine if not already done
    if (!document.querySelector('#reel1 span')) {
        initializeSlotMachine();
    }
    
    // Spin with final amount
    spinSlotMachine(finalAmount, () => {
        // Save to leaderboard
        saveToLeaderboard(playerName, finalAmount);
        
        // Show result
        result.innerHTML = `
            🎊 <b>Chúc mừng ${playerName}!</b> 🎊<br>
            Bạn đã nhận được: <span style="font-size: 1.5em; color: #ffd700; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
            ${finalAmount.toLocaleString('vi-VN')}đ</span><br>
            <small style="color: #666; font-size: 0.8em;">📸 Chụp màn hình để lưu kết quả nhé!</small>
        `;
        result.classList.add('show');
        result.classList.add('celebrate');
        
        // Create confetti
        createConfetti();
        
        // Update button
        spinBtn.innerHTML = '<span>✅ ĐÃ QUAY</span>';
        
        setTimeout(() => {
            result.classList.remove('celebrate');
        }, 600);
    });
}

// ============================================
// RESET FOR TESTING (Hidden Feature)
// ============================================

// Press Ctrl+Shift+R to reset (for testing only)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        if (confirm('🔧 TESTING MODE: Reset tất cả dữ liệu?')) {
            localStorage.clear();
            location.reload();
        }
    }
});

// ============================================
// PAGE LOAD INITIALIZATION
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    // Check if on spin page
    if (document.getElementById('spinBtn')) {
        const playerName = localStorage.getItem('playerName');
        
        if (!playerName) {
            window.location.href = 'index.html';
            return;
        }
        
        // Check if already played
        if (checkIfAlreadyPlayed()) {
            const spinBtn = document.getElementById('spinBtn');
            const result = document.getElementById('result');
            
            spinBtn.disabled = true;
            spinBtn.innerHTML = '<span>❌ ĐÃ NHẬN LÌ XÌ</span>';
            
            // Find player's result in leaderboard
            const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
            const normalizedName = playerName.toLowerCase().trim();
            const playerResult = leaderboard.find(entry => 
                entry.name.toLowerCase().trim() === normalizedName
            );
            
            if (playerResult) {
                result.innerHTML = `
                    ℹ️ <b>${playerName}</b> đã nhận:<br>
                    <span style="font-size: 1.5em; color: #ffd700;">
                    ${playerResult.amount.toLocaleString('vi-VN')}đ</span><br>
                    <small style="color: #666;">Mỗi người chỉ được nhận 1 lần</small>
                `;
                result.classList.add('show');
            }
        } else {
            // Initialize slot machine
            initializeSlotMachine();
        }
    }
});
