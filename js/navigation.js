// ============================================
// HerDefense - Navigation JavaScript
// Navbar & Menu Functionality
// ============================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
function updateScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (!scrollProgress) return;

    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;

    scrollProgress.style.transform = `scaleX(${scrolled / 100})`;
}

// ============================================
// NAVBAR SCROLL BEHAVIOR
// ============================================
function handleNavbarScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add scrolled class for styling
    if (scrollTop > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }

    // Hide/show navbar on scroll
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        navbar?.classList.add('hidden');
    } else {
        // Scrolling up
        navbar?.classList.remove('hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================
function toggleMobileMenu() {
    navbarToggle?.classList.toggle('active');
    navbarMenu?.classList.toggle('active');

    // Prevent body scroll when menu is open
    if (navbarMenu?.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Close mobile menu when clicking a link
function closeMobileMenu() {
    navbarToggle?.classList.remove('active');
    navbarMenu?.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// ACTIVE LINK HIGHLIGHTING
// ============================================
function updateActiveLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-link');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ============================================
// EVENT LISTENERS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Scroll progress
    updateScrollProgress();
    window.addEventListener('scroll', throttleScroll(updateScrollProgress, 10));

    // Navbar scroll behavior
    window.addEventListener('scroll', throttleScroll(handleNavbarScroll, 100));

    // Mobile menu toggle
    navbarToggle?.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.navbar-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar?.contains(e.target) && navbarMenu?.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Update active link
    updateActiveLink();
});

// ============================================
// THROTTLE HELPER
// ============================================
function throttleScroll(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
