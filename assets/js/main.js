
        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Particle system
        const particlesContainer = document.getElementById('particles');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (8 + Math.random() * 4) + 's';
            particlesContainer.appendChild(particle);
        }

        // Ticker data
        const tickerData = [
            { icon: '📦', label: 'Equipment Listed', value: '12,847', change: '+2.4%' },
            { icon: '💰', label: 'Equipment Sold', value: '$2.4B', change: '+8.1%' },
            { icon: '🔨', label: 'New Auctions', value: '234', change: '+5.2%' },
            { icon: '👥', label: 'New Buyers', value: '1,203', change: '+12.3%' },
            { icon: '🌍', label: 'Global Transactions', value: '3,421', change: '+6.7%' },
            { icon: '🛢️', label: 'Drilling Rigs', value: '1,247', change: '+1.8%' },
            { icon: '⚙️', label: 'Oilfield Equipment', value: '2,103', change: '+3.2%' },
            { icon: '⚡', label: 'Generators', value: '2,876', change: '+4.5%' },
            { icon: '🏗️', label: 'Construction', value: '1,765', change: '+7.1%' },
            { icon: '🚢', label: 'Marine Equipment', value: '876', change: '+2.9%' },
        ];

        const tickerTrack = document.getElementById('ticker');
        // Duplicate items for seamless loop
        const allTickerItems = [...tickerData, ...tickerData];
        allTickerItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'ticker-item';
            div.innerHTML = `
                <div class="ticker-item-icon">${item.icon}</div>
                <div>
                    <div class="ticker-item-label">${item.label}</div>
                    <div class="ticker-item-value">${item.value} <span class="ticker-item-change">${item.change}</span></div>
                </div>
            `;
            tickerTrack.appendChild(div);
        });

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // Auction countdown timers
        function updateTimer(id, hours, minutes, seconds) {
            const timer = document.getElementById(id);
            if (!timer) return;

            let h = hours, m = minutes, s = seconds;

            setInterval(() => {
                s--;
                if (s < 0) { s = 59; m--; }
                if (m < 0) { m = 59; h--; }
                if (h < 0) { h = 23; }

                timer.textContent = 
                    String(h).padStart(2, '0') + ':' +
                    String(m).padStart(2, '0') + ':' +
                    String(s).padStart(2, '0');
            }, 1000);
        }

        updateTimer('timer1', 2, 14, 37);
        updateTimer('timer2', 5, 42, 18);
        updateTimer('timer3', 1, 58, 45);

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Animated number counters on scroll
        const animateNumbers = () => {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(num => {
                const finalValue = num.textContent;
                num.style.opacity = '0';
                setTimeout(() => {
                    num.style.transition = 'opacity 0.5s ease';
                    num.style.opacity = '1';
                }, 200);
            });
        };

        const statsSection = document.querySelector('.stats-grid');
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateNumbers();
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            statsObserver.observe(statsSection);
        }
    