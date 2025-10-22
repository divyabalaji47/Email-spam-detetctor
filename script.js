document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Classification Logic (Simulated)
    const classifyBtn = document.getElementById('classify-btn');
    const emailTextarea = document.getElementById('email-text');
    const predictionElement = document.getElementById('prediction');

    // List of common spam keywords for simulation
    const spamKeywords = [
        "free money", "win prize", "congratulations", 
        "viagra", "sex", "urgent", "click here", "guaranteed", 
        "discount", "limited time", "cash", "loan", "opportunity"
    ];

    classifyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const emailText = emailTextarea.value.trim().toLowerCase();
        
        if (emailText.length === 0) {
            predictionElement.textContent = "Please enter text for classification.";
            predictionElement.style.backgroundColor = '#ffc107'; // Yellow
            predictionElement.style.color = '#343a40';
            return;
        }

        // SIMULATION: Check for spam keywords
        let isSpam = false;
        for (const keyword of spamKeywords) {
            if (emailText.includes(keyword)) {
                isSpam = true;
                break;
            }
        }

        // Update the result display
        if (isSpam) {
            predictionElement.textContent = "SPAM 🚫";
            predictionElement.style.backgroundColor = '#dc3545'; // Red
            predictionElement.style.color = 'white';
        } else {
            predictionElement.textContent = "HAM (Not Spam) ✅";
            predictionElement.style.backgroundColor = '#28a745'; // Green
            predictionElement.style.color = 'white';
        }
    });

    // 2. Toggle Visibility for Extra Features
    const toggleFeaturesBtn = document.getElementById('toggle-features');
    const extraFeaturesDiv = document.getElementById('extra-features');

    toggleFeaturesBtn.addEventListener('click', () => {
        if (extraFeaturesDiv.style.display === 'none' || extraFeaturesDiv.style.display === '') {
            extraFeaturesDiv.style.display = 'flex';
            extraFeaturesDiv.style.flexWrap = 'wrap';
            toggleFeaturesBtn.textContent = 'Show Less Features';
        } else {
            extraFeaturesDiv.style.display = 'none';
            toggleFeaturesBtn.textContent = 'Show More Model Features';
        }
    });

    // 3. Smooth Scrolling for Navigation
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Offset for fixed header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});