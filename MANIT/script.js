// --- Page Routing & Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'analysis.html') {
        runLiveAnalysis();
    }
    if (currentPage === 'dashboard.html') {
        loadDashboardData();
    }
});

// --- Phishing Analysis Logic ---
function startPhishingAnalysis() {
    const emailContent = document.getElementById('email-input').value;
    if (!emailContent) {
        alert("Please paste email content first.");
        return;
    }
    
    // Simulate result and save to localStorage
    const keywords = ["urgent", "verify", "account", "suspended", "click here", "password"];
    let score = 10 + Math.random() * 20; // Base score
    keywords.forEach(key => {
        if (emailContent.toLowerCase().includes(key)) {
            score += Math.random() * 10;
        }
    });
    if (score > 100) score = 100;

    const result = {
        type: 'Phishing Email',
        score: Math.round(score),
        breakdown: [Math.random() * 100, Math.random() * 100, Math.random() * 100] // Urgency, Link, Tone
    };
    localStorage.setItem('analysisResult', JSON.stringify(result));
    
    // Redirect to the analysis page
    window.location.href = 'analysis.html';
}

// --- Deepfake Analysis Logic ---
function startDeepfakeAnalysis() {
    const videoFile = document.getElementById('video-input').files[0];
    if (!videoFile) {
        alert("Please select a video file first.");
        return;
    }

    // Simulate result (random for demo)
    const score = 40 + Math.random() * 60; // Higher base score for deepfakes
    const result = {
        type: 'Deepfake Video',
        score: Math.round(score),
        breakdown: [Math.random() * 100, Math.random() * 100, Math.random() * 100] // Facial, Audio, Frame
    };
    localStorage.setItem('analysisResult', JSON.stringify(result));
    
    // Redirect to analysis page (progress bar is handled there)
    window.location.href = 'analysis.html';
}


// --- Live Analysis Page Logic ---
function runLiveAnalysis() {
    const result = JSON.parse(localStorage.getItem('analysisResult'));
    if (!result) {
        window.location.href = 'index.html'; // No data, go home
        return;
    }
    
    const statusEl = document.getElementById('analysis-status');
    statusEl.textContent = `Analyzing for ${result.type}... The graph below shows the threat index in real-time.`;

    const ctx = document.getElementById('liveAnalysisChart').getContext('2d');
    const liveChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array(10).fill(''),
            datasets: [{
                label: 'Threat Index',
                data: [],
                borderColor: '#00e6e6',
                backgroundColor: 'rgba(0, 230, 230, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
    });

    let progress = 0;
    const interval = setInterval(() => {
        progress++;
        const newData = liveChart.data.datasets[0].data;
        newData.push(Math.random() * result.score);
        if (newData.length > 10) newData.shift();
        liveChart.update();

        if (progress >= 10) {
            clearInterval(interval);
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000); // Wait a second before redirecting
        }
    }, 400);
}

// --- Dashboard Page Logic ---
function loadDashboardData() {
    const result = JSON.parse(localStorage.getItem('analysisResult'));
    if (!result) {
        document.getElementById('threat-score').textContent = 'N/A';
        document.getElementById('analysis-type').textContent = 'N/A';
        document.getElementById('recommendation').textContent = 'No analysis has been run yet.';
        return;
    }
    
    document.getElementById('threat-score').textContent = `${result.score} / 100`;
    document.getElementById('analysis-type').textContent = result.type;
    
    let recommendation = 'Proceed with caution.';
    if (result.score > 75) {
        recommendation = 'High Risk! Do not proceed.';
    } else if (result.score < 40) {
        recommendation = 'Low Risk. Appears to be safe.';
    }
    document.getElementById('recommendation').textContent = recommendation;

    // Breakdown Chart
    const breakdownLabels = result.type === 'Phishing Email' 
        ? ['Suspicious Urgency', 'Link Authenticity', 'Language Tone']
        : ['Facial Inconsistency', 'Audio Authenticity', 'Frame Anomalies'];

    const ctx = document.getElementById('breakdownChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: breakdownLabels,
            datasets: [{
                label: 'Risk Contribution',
                data: result.breakdown.map(val => (val * result.score) / 100), // Scale breakdown by score
                backgroundColor: ['#00ffff', '#99ff99', '#8a2be2']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } }, indexAxis: 'y' }
    });
}