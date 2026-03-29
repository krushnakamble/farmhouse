// Professional Navbar scroll effect
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.scroll-reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if(icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Account for fixed corporate navbar
                behavior: 'smooth'
            });
        }
    });
});

// LIGHTBOX & PROFESSIONAL GALLERY VIDEO LOGIC
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `
    <span class="close-lightbox"><i class="fa-solid fa-xmark"></i></span>
    <div class="lightbox-content-container"></div>
`;
document.body.appendChild(lightbox);

const lightboxContainer = lightbox.querySelector('.lightbox-content-container');
const closeBtn = lightbox.querySelector('.close-lightbox');

// Select all media wrappers
document.querySelectorAll('.masonry-wrapper').forEach(wrapper => {
    const media = wrapper.querySelector('.media-item');
    if (!media) return;
    
    wrapper.addEventListener('click', () => {
        lightboxContainer.innerHTML = ''; // Clear previous media
        
        if (media.tagName === 'IMG') {
            const img = document.createElement('img');
            img.src = media.src;
            lightboxContainer.appendChild(img);
        } else if (media.tagName === 'VIDEO') {
            const video = document.createElement('video');
            const source = media.querySelector('source');
            video.src = source ? source.src : media.src;
            video.controls = true;
            video.autoplay = true;
            lightboxContainer.appendChild(video);
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });
    
    // Video-specific professional Hover-to-Play
    if (media.tagName === 'VIDEO') {
        media.removeAttribute('autoplay');
        media.pause();
        wrapper.classList.add('video-wrapper-item');
        
        wrapper.addEventListener('mouseenter', () => {
            media.play().catch(e => console.log('Autoplay prevented'));
            wrapper.classList.add('playing');
        });
        
        wrapper.addEventListener('mouseleave', () => {
            media.pause();
            wrapper.classList.remove('playing');
        });
    }
});

const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
    lightboxContainer.innerHTML = ''; // Clear media to stop video playback
};

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});
