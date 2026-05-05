document.addEventListener('DOMContentLoaded', () => {
    // Generate Stars
    const sky = document.getElementById('sky');
    const starCount = 150;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 3;
        
        // Random animation duration and delay
        const duration = 2 + Math.random() * 4;
        const delay = Math.random() * 5;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;

        sky.appendChild(star);
    }

    // Logic for Countdown and Greeting
    const countdownView = document.getElementById('countdown-view');
    const greetingView = document.getElementById('greeting-view');
    
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const TARGET_HOUR = 22; // 22:00 (10 PM)
    
    function updateClock() {
        const now = new Date();
        const currentHour = now.getHours();

        // Target time is 22:00 today. If it's already past 22:00, or very early morning (before 5 AM), show greeting.
        // Let's say "good night" shows from 22:00 to 04:59.
        if (currentHour >= TARGET_HOUR || currentHour < 5) {
            showGreeting();
        } else {
            showCountdown(now);
        }
    }

    function showGreeting() {
        if (!greetingView.classList.contains('active')) {
            countdownView.classList.remove('active');
            setTimeout(() => {
                countdownView.style.display = 'none';
                greetingView.style.display = 'block';
                // Trigger reflow
                void greetingView.offsetWidth;
                greetingView.classList.add('active');
            }, 800); // Wait for fade out
        }
    }

    function showCountdown(now) {
        if (!countdownView.classList.contains('active')) {
            greetingView.classList.remove('active');
            countdownView.style.display = 'block';
            setTimeout(() => {
                greetingView.style.display = 'none';
                countdownView.classList.add('active');
            }, 800);
        }

        const target = new Date(now);
        target.setHours(TARGET_HOUR, 0, 0, 0);

        const diff = target - now;

        if (diff > 0) {
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / 1000 / 60) % 60);
            const s = Math.floor((diff / 1000) % 60);

            hoursEl.innerText = h < 10 ? '0' + h : h;
            minutesEl.innerText = m < 10 ? '0' + m : m;
            secondsEl.innerText = s < 10 ? '0' + s : s;
        }
    }

    // Update clock every second
    setInterval(updateClock, 1000);
    updateClock(); // Initial call
});
