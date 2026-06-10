// ==========================================
// KIDS MOOD TRACKER - CLIENT SIDE LOGIC
// ==========================================

// 1. Emoji Data with Kid-friendly Arabic Labels, Categories and Encouraging Messages
const emojisData = [
    { id: 'happy', emoji: '😊', label: 'سعيد', category: 'happy', type: 'نفسي', msg: 'رائع! أدام الله هذه الابتسامة على وجهك اللطيف! ✨' },
    { id: 'excited', emoji: '🥳', label: 'متحمس', category: 'excited', type: 'نفسي', msg: 'يا للروعة! حماسك معدٍ، أتمنى لك يوماً مليئاً بالأنشطة الرائعة! 🚀' },
    { id: 'loved', emoji: '🥰', label: 'محبوب', category: 'happy', type: 'اجتماعي', msg: 'أنت محبوب جداً! ونحن سعداء جداً بوجودك معنا اليوم! ❤️' },
    { id: 'proud', emoji: '😎', label: 'فخور', category: 'excited', type: 'نفسي', msg: 'بطل! ثقتك بنفسك ممتازة، واصل الإنجاز والتميز اليوم! 🌟' },
    { id: 'calm', emoji: '😇', label: 'هادئ', category: 'calm', type: 'نفسي', msg: 'الهدوء سر القوة! أتمنى لك يوماً مريحاً ومليئاً بالتركيز والراحة! 🍃' },
    { id: 'energetic', emoji: '⚡', label: 'نشيط', category: 'excited', type: 'نفسي', msg: 'طاقة رائعة! انطلق واجعل هذا اليوم مليئاً بالنشاط والحيوية! 🏃‍♂️' },
    { id: 'playful', emoji: '🤪', label: 'مرح', category: 'excited', type: 'نفسي', msg: 'المرح يجعل المدرسة أجمل! أتمنى لك يوماً مليئاً بالضحك والتعلم! 🎈' },
    { id: 'friendly', emoji: '🧸', label: 'ودود', category: 'calm', type: 'اجتماعي', msg: 'لطفك يسعد الجميع! شكراً لكونك صديقاً رائعاً وودوداً اليوم! 🤗' },
    { id: 'smart', emoji: '🧠', label: 'ذكي', category: 'calm', type: 'نفسي', msg: 'العقل الذكي جاهز للاستكشاف! أتمنى لك يوماً مليئاً بالمعلومات المفيدة! 💡' },
    { id: 'shy', emoji: '🥺', label: 'خجول', category: 'neutral', type: 'نفسي', msg: 'خجلك لطيف جداً! خذ وقتك لتعتاد على الأجواء، ستستمتع بيومك بالتأكيد! 🌸' },
    { id: 'surprised', emoji: '😮', label: 'متفاجئ', category: 'neutral', type: 'نفسي', msg: 'المفاجآت السارة تنتظرك اليوم! دعنا نستكشف ما يخبئه هذا اليوم! 🎁' },
    { id: 'sleepy', emoji: '😴', label: 'نعسان', category: 'tired', type: 'نفسي', msg: 'امسح عينيك، وتناول بعض الماء، وستستعيد كامل نشاطك قريباً! ☕' },
    { id: 'tired', emoji: '🤕', label: 'تعبان', category: 'tired', type: 'نفسي', msg: 'سلامتك يا بطل! خذ قسطاً من الراحة، وإذا احتجت أي مساعدة أخبر معلمك! 🧸' },
    { id: 'sad', emoji: '😢', label: 'حزين', category: 'sad', type: 'نفسي', msg: 'لا تحزن يا صديقي، نحن نهتم بك! أتمنى أن يرسم هذا اليوم ابتسامة على وجهك! 💛' },
    { id: 'angry', emoji: '😠', label: 'غاضب', category: 'angry', type: 'نفسي', msg: 'خذ نفساً عميقاً... شهيق... زفير. الهدوء سيساعدك على قضاء يوم جميل! 🕊️' },
    { id: 'anxious', emoji: '😰', label: 'قلق', category: 'neutral', type: 'نفسي', msg: 'كل شيء سيكون على ما يرام! لا داعي للقلق، ستستمتع بيومك برفقة أصدقائك! 🌈' },
    { id: 'scared', emoji: '😨', label: 'خائف', category: 'neutral', type: 'نفسي', msg: 'أنت في أمان تام هنا! لا شيء يخيف، معلموك وأصدقاؤك بجانبك دائماً! 🛡' },
    { id: 'confused', emoji: '🤯', label: 'محتار', category: 'neutral', type: 'نفسي', msg: 'الحيرة تعني أنك تفكر! اسأل معلمك عن أي شيء وسيرشدك بكل سرور! 🧭' },
    { id: 'lonely', emoji: '😔', label: 'وحيد', category: 'sad', type: 'اجتماعي', msg: 'أنت لست وحدك أبداً! هناك الكثير من الأصدقاء الذين يرغبون باللعب معك اليوم! 🤝' },
    { id: 'lazy', emoji: '💤', label: 'كسلان', category: 'tired', type: 'نفسي', msg: 'هيا ننشط عقولنا وأجسادنا بالرياضة والتعلم! تخلص من الكسل وانطلق! 🏃‍♀️' },
    { id: 'star', emoji: '🤩', label: 'متألق', category: 'excited', type: 'نفسي', msg: 'أنت اليوم كالنجم اللامع في سماء مدرستنا! واصل التألق والتميز يا بطل! ⭐' }
];

// Local Storage Keys
const STORAGE_KEY = 'kids_mood_logs';
const ADMIN_PIN = '1234';

// Application State
let currentPin = '';
let countdownInterval = null;
let currentSelectedDate = new Date().toISOString().split('T')[0];

// HTML Elements - Student View
const emojisGrid = document.getElementById('emojisGrid');
const adminTrigger = document.getElementById('adminTrigger');

// HTML Elements - Feedback Overlay
const feedbackOverlay = document.getElementById('feedbackOverlay');
const selectedEmojiDisplay = document.getElementById('selectedEmojiDisplay');
const encouragementText = document.getElementById('encouragementText');
const countdownTimer = document.getElementById('countdownTimer');
const skipBtn = document.getElementById('skipBtn');
const confettiCanvas = document.getElementById('confettiCanvas');

// HTML Elements - PIN Modal
const pinModal = document.getElementById('pinModal');
const pinDisplay = document.getElementById('pinDisplay');
const pinClear = document.getElementById('pinClear');
const pinClose = document.getElementById('pinClose');
const pinError = document.getElementById('pinError');
const pinButtons = document.querySelectorAll('.pin-btn');

// HTML Elements - Admin Dashboard
const adminView = document.getElementById('adminView');
const backToStudentBtn = document.getElementById('backToStudentBtn');
const dateFilter = document.getElementById('dateFilter');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const resetDataBtn = document.getElementById('resetDataBtn');
const statTotalToday = document.getElementById('statTotalToday');
const statTopMood = document.getElementById('statTopMood');
const statPositiveRate = document.getElementById('statPositiveRate');
const customChart = document.getElementById('customChart');
const chartNoData = document.getElementById('chartNoData');
const logsTableBody = document.getElementById('logsTableBody');

// ==========================================
// 2. CONFETTI SIMULATOR (Self-Contained HTML5)
// ==========================================
const ctx = confettiCanvas.getContext('2d');
let particles = [];
const confettiColors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
let confettiAnimationId = null;

function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

class ConfettiParticle {
    constructor() {
        this.x = confettiCanvas.width / 2;
        this.y = confettiCanvas.height / 2 + 100;
        this.size = Math.random() * 8 + 6;
        this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        
        // Launch upwards and spread outwards
        const angle = (Math.random() * 360) * Math.PI / 180;
        const speed = Math.random() * 14 + 10;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 6; // Lift bias
        
        this.gravity = 0.3;
        this.drag = 0.97;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 8 - 4;
        this.opacity = 1;
    }
    
    update() {
        this.vx *= this.drag;
        this.vy *= this.drag;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        this.opacity -= 0.012; // slowly fades out
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        
        if (p.opacity <= 0 || p.y > confettiCanvas.height) {
            particles.splice(i, 1);
        }
    }
    
    if (particles.length > 0) {
        confettiAnimationId = requestAnimationFrame(animateConfetti);
    }
}

function triggerConfetti() {
    cancelAnimationFrame(confettiAnimationId);
    resizeConfettiCanvas();
    particles = [];
    for (let i = 0; i < 200; i++) {
        particles.push(new ConfettiParticle());
    }
    animateConfetti();
}

// ==========================================
// 3. SYNTHETIC AUDIO GENERATOR (Web Audio API)
// ==========================================
function playCelebrationSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        const now = audioCtx.currentTime;
        
        // Sparkling high note 1
        const osc1 = audioCtx.createOscillator();
        const gain1 = audioCtx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, now); // C5
        osc1.frequency.exponentialRampToValueAtTime(1046.50, now + 0.35); // C6
        gain1.gain.setValueAtTime(0.12, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc1.connect(gain1);
        gain1.connect(audioCtx.destination);
        osc1.start(now);
        osc1.stop(now + 0.45);
        
        // Sparkling high note 2 (slightly offset)
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(659.25, now + 0.12); // E5
        osc2.frequency.exponentialRampToValueAtTime(1318.51, now + 0.47); // E6
        gain2.gain.setValueAtTime(0.1, now + 0.12);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.start(now + 0.12);
        osc2.stop(now + 0.55);
        
    } catch (error) {
        console.warn("Web Audio API not allowed/supported:", error);
    }
}

// ==========================================
// 4. MAIN APP INITIALIZATION & STUDENTS VIEW
// ==========================================
function initApp() {
    // Generate Emojis Grid
    emojisGrid.innerHTML = '';
    emojisData.forEach(item => {
        const card = document.createElement('div');
        card.className = `emoji-card card-${item.category}`;
        card.setAttribute('data-id', item.id);
        
        card.innerHTML = `
            <span class="emoji">${item.emoji}</span>
            <span class="emoji-label">${item.label}</span>
        `;
        
        card.addEventListener('click', () => handleEmojiClick(item));
        emojisGrid.appendChild(card);
    });

    // Set default date in filter
    dateFilter.value = currentSelectedDate;
    
    // Resize listener for confetti
    window.addEventListener('resize', resizeConfettiCanvas);
}

// Handle Student Choice
function handleEmojiClick(item) {
    // Save to Local Storage
    saveVote(item);
    
    // Display feedback screen
    selectedEmojiDisplay.textContent = item.emoji;
    encouragementText.textContent = item.msg;
    
    // Set colors of card dynamic borders
    const colors = {
        happy: '#fef08a',
        excited: '#fed7aa',
        calm: '#bbf7d0',
        sad: '#bfdbfe',
        tired: '#ddd6fe',
        angry: '#fecaca',
        neutral: '#cbd5e1'
    };
    document.querySelector('.feedback-card').style.borderColor = colors[item.category] || '#3b82f6';
    
    // Show Overlay
    feedbackOverlay.classList.add('active');
    
    // Sparkle and Sound
    triggerConfetti();
    playCelebrationSound();
    
    // Start Countdown (3 seconds)
    let secondsLeft = 3;
    countdownTimer.textContent = secondsLeft;
    
    if (countdownInterval) clearInterval(countdownInterval);
    
    countdownInterval = setInterval(() => {
        secondsLeft--;
        countdownTimer.textContent = secondsLeft;
        if (secondsLeft <= 0) {
            closeFeedback();
        }
    }, 1000);
}

function closeFeedback() {
    clearInterval(countdownInterval);
    feedbackOverlay.classList.remove('active');
}

skipBtn.addEventListener('click', closeFeedback);

// Save Vote to LocalStorage
function saveVote(mood) {
    const logs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const newLog = {
        timestamp: new Date().toISOString(),
        moodId: mood.id,
        label: mood.label,
        emoji: mood.emoji,
        category: mood.category,
        type: mood.type // 'نفسي' or 'اجتماعي'
    };
    logs.push(newLog);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

// ==========================================
// 5. ADMIN AUTHENTICATION (PIN PAD)
// ==========================================
adminTrigger.addEventListener('click', () => {
    currentPin = '';
    pinDisplay.textContent = '••••';
    pinError.style.display = 'none';
    pinModal.classList.add('active');
});

// Clean up listeners for PIN buttons
pinButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const num = e.target.textContent;
        
        // Skip functions buttons
        if (num === 'مسح' || num === 'إغلاق') return;
        
        if (currentPin.length < 4) {
            currentPin += num;
            updatePinDisplay();
            
            if (currentPin.length === 4) {
                setTimeout(checkPin, 200);
            }
        }
    });
});

pinClear.addEventListener('click', () => {
    currentPin = '';
    updatePinDisplay();
    pinError.style.display = 'none';
});

pinClose.addEventListener('click', () => {
    pinModal.classList.remove('active');
});

function updatePinDisplay() {
    let dots = '';
    for (let i = 0; i < 4; i++) {
        if (i < currentPin.length) {
            dots += '•'; // or show digits brief second
        } else {
            dots += '•';
        }
    }
    pinDisplay.textContent = currentPin ? currentPin.replace(/./g, '•') : '••••';
}

function checkPin() {
    if (currentPin === ADMIN_PIN) {
        pinModal.classList.remove('active');
        openAdminDashboard();
    } else {
        pinError.style.display = 'block';
        currentPin = '';
        updatePinDisplay();
    }
}

// ==========================================
// 6. ADMIN DASHBOARD OPERATIONS
// ==========================================
function openAdminDashboard() {
    adminView.classList.add('active');
    loadDashboardData();
}

backToStudentBtn.addEventListener('click', () => {
    adminView.classList.remove('active');
});

dateFilter.addEventListener('change', (e) => {
    currentSelectedDate = e.target.value;
    loadDashboardData();
});

function loadDashboardData() {
    const logs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    // Filter for selected date
    const dailyLogs = logs.filter(log => {
        const logDate = log.timestamp.split('T')[0];
        return logDate === currentSelectedDate;
    });
    
    // Update simple Stats cards
    const totalCount = dailyLogs.length;
    statTotalToday.textContent = totalCount;
    
    if (totalCount === 0) {
        statTopMood.textContent = 'لا يوجد';
        statPositiveRate.textContent = '0%';
        chartNoData.style.display = 'block';
        customChart.querySelectorAll('.chart-bar-row').forEach(el => el.remove());
        logsTableBody.innerHTML = `<tr><td colspan="3" class="text-center">لا توجد بيانات مسجلة لهذا اليوم.</td></tr>`;
        return;
    }
    
    chartNoData.style.display = 'none';
    
    // Count frequencies of each mood
    const frequencies = {};
    let positiveCount = 0;
    
    dailyLogs.forEach(log => {
        frequencies[log.moodId] = (frequencies[log.moodId] || 0) + 1;
        // Positives include: happy, excited, calm
        if (['happy', 'excited', 'calm'].includes(log.category)) {
            positiveCount++;
        }
    });
    
    // Top mood
    let maxCount = 0;
    let topMoodObj = null;
    
    for (const moodId in frequencies) {
        if (frequencies[moodId] > maxCount) {
            maxCount = frequencies[moodId];
            topMoodObj = emojisData.find(e => e.id === moodId);
        }
    }
    
    if (topMoodObj) {
        statTopMood.textContent = `${topMoodObj.emoji} ${topMoodObj.label}`;
    } else {
        statTopMood.textContent = 'لا يوجد';
    }
    
    // Positive rate
    const positiveRateValue = Math.round((positiveCount / totalCount) * 100);
    statPositiveRate.textContent = `${positiveRateValue}%`;
    
    // Render Custom Bar Chart
    renderChart(frequencies, totalCount);
    
    // Render Table Logs
    renderLogsTable(dailyLogs);
}

function renderChart(frequencies, totalCount) {
    // Clear old bars
    customChart.querySelectorAll('.chart-bar-row').forEach(el => el.remove());
    
    // Map emoji metadata to frequency count and sort descending
    const chartData = Object.keys(frequencies).map(moodId => {
        const item = emojisData.find(e => e.id === moodId);
        return {
            ...item,
            count: frequencies[moodId]
        };
    }).sort((a, b) => b.count - a.count);
    
    // Color scheme mappings for rendering bars
    const colorsMap = {
        happy: 'linear-gradient(90deg, #fef08a 0%, #facc15 100%)',
        excited: 'linear-gradient(90deg, #fed7aa 0%, #fb923c 100%)',
        calm: 'linear-gradient(90deg, #bbf7d0 0%, #4ade80 100%)',
        sad: 'linear-gradient(90deg, #bfdbfe 0%, #60a5fa 100%)',
        tired: 'linear-gradient(90deg, #ddd6fe 0%, #a78bfa 100%)',
        angry: 'linear-gradient(90deg, #fecaca 0%, #f87171 100%)',
        neutral: 'linear-gradient(90deg, #e2e8f0 0%, #94a3b8 100%)'
    };
    
    chartData.forEach(item => {
        const barRow = document.createElement('div');
        barRow.className = 'chart-bar-row';
        
        const percentage = Math.round((item.count / totalCount) * 100);
        const barGradient = colorsMap[item.category] || 'linear-gradient(90deg, #cbd5e1 0%, #94a3b8 100%)';
        
        barRow.innerHTML = `
            <div class="chart-emoji-label">
                <span>${item.emoji}</span>
                <span>${item.label}</span>
            </div>
            <div class="chart-bar-outer">
                <div class="chart-bar-inner" style="width: ${percentage}%; background: ${barGradient};">
                    <span class="chart-bar-value">${item.count} (${percentage}%)</span>
                </div>
            </div>
        `;
        
        customChart.appendChild(barRow);
    });
}

function renderLogsTable(dailyLogs) {
    logsTableBody.innerHTML = '';
    
    // Sort logs by time (newest first)
    const sortedLogs = [...dailyLogs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    sortedLogs.forEach(log => {
        const timeString = new Date(log.timestamp).toLocaleTimeString('ar-EG', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${timeString}</td>
            <td><strong style="font-size: 1.25rem;">${log.emoji}</strong> ${log.label}</td>
            <td><span class="badge ${log.type === 'اجتماعي' ? 'badge-social' : 'badge-psych'}">${log.type}</span></td>
        `;
        
        logsTableBody.appendChild(tr);
    });
}

// Add mini style rules dynamically for type badges in the logs table
const badgeStyle = document.createElement('style');
badgeStyle.innerHTML = `
    .badge {
        padding: 0.35rem 0.8rem;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 700;
    }
    .badge-social {
        background-color: #dbeafe;
        color: #1e40af;
    }
    .badge-psych {
        background-color: #fef3c7;
        color: #92400e;
    }
`;
document.head.appendChild(badgeStyle);

// ==========================================
// 7. EXPORT DATA TO CSV (UTF-8 BOM FOR ARABIC EXCEL)
// ==========================================
exportCsvBtn.addEventListener('click', () => {
    const logs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    if (logs.length === 0) {
        alert('لا توجد أي بيانات لتصديرها!');
        return;
    }
    
    // CSV Header (Arabic fields)
    let csvContent = "التاريخ,الوقت,الإيموجي,الحالة النفسية/الاجتماعية,نوع التصنيف\r\n";
    
    logs.forEach(log => {
        const dateObj = new Date(log.timestamp);
        const dateString = dateObj.toISOString().split('T')[0];
        const timeString = dateObj.toLocaleTimeString('ar-EG', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        
        const row = [
            dateString,
            timeString,
            log.emoji,
            log.label,
            log.type
        ].join(",");
        
        csvContent += row + "\r\n";
    });
    
    // Add UTF-8 BOM so Excel opens Arabic correctly
    const BOM = "\uFEFF";
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `mood_logs_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    
    link.click();
    document.body.removeChild(link);
});

// ==========================================
// 8. RESET DATA (WITH SAFETY CONFIRMATION)
// ==========================================
resetDataBtn.addEventListener('click', () => {
    const doubleCheck = confirm("🚨 تحذير: هل أنت متأكد من رغبتك في مسح كافة البيانات بشكل كامل ونهائي؟ لا يمكن التراجع عن هذا الإجراء!");
    
    if (doubleCheck) {
        localStorage.removeItem(STORAGE_KEY);
        alert("تم مسح كافة البيانات بنجاح.");
        loadDashboardData();
    }
});

// Start the Application
window.addEventListener('DOMContentLoaded', initApp);
