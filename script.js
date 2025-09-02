        // Mobile Menu Toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
        
        // Slider Functionality
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            
            // Reset animations for the new slide
            const slideContent = slides[index].querySelector('.slide-content');
            slideContent.style.opacity = '0';
            slideContent.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                slideContent.style.opacity = '1';
                slideContent.style.transform = 'translateY(0)';
            }, 100);
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
        
        // Auto slide change
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
        
        // Video Play Button
        const playBtn = document.querySelector('.play-btn');
        const video = document.querySelector('video');
        const videoOverlay = document.querySelector('.video-overlay');
        
        playBtn.addEventListener('click', () => {
            videoOverlay.style.display = 'none';
            video.play();
        });
        
        // Intersection Observer for animations
        const animateElements = document.querySelectorAll('.animate');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.visibility = 'visible';
                    entry.target.classList.add(entry.target.dataset.animation);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        animateElements.forEach(el => {
            el.style.visibility = 'hidden';
            observer.observe(el);
        });
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                document.querySelector('header').style.padding = '10px 0';
                document.querySelector('header').style.background = 'rgba(255,255,255,0.95)';
            } else {
                document.querySelector('header').style.padding = '15px 0';
                document.querySelector('header').style.background = 'white';
            }
        });
