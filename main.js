// Igloo.inc inspired portfolio website JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize
    initLoader();
    initCursor();
    initScrollAnimations();
    init3DScene();
    initNavigation();
});

// Custom cursor
function initCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        // Add slight delay to outline for smooth effect
        setTimeout(() => {
            cursorOutline.style.left = `${e.clientX}px`;
            cursorOutline.style.top = `${e.clientY}px`;
        }, 10);
    });

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .project-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('cursor-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('cursor-hover');
        });
    });
    
    // Add click effect
    document.addEventListener('mousedown', () => {
        cursorOutline.classList.add('cursor-active');
    });
    
    document.addEventListener('mouseup', () => {
        cursorOutline.classList.remove('cursor-active');
    });
}

// Page loader
function initLoader() {
    const loader = document.querySelector('.loader');
    const loaderProgressBar = document.querySelector('.loader-progress-bar');
    const loaderPercent = document.querySelector('.loader-percent');
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 5) + 1;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Hide loader after a short delay
            setTimeout(() => {
                gsap.to(loader, {
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.inOut',
                    onComplete: () => {
                        loader.style.display = 'none';
                    }
                });
            }, 400);
        }
        
        loaderProgressBar.style.width = `${progress}%`;
        loaderPercent.textContent = progress;
    }, 80);
}

// Scroll animations with GSAP
function initScrollAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero section animations
    gsap.from('.title', {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.5
    });
    
    gsap.from('.subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.8
    });
    
    gsap.from('.scroll-indicator', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 1.2
    });
    
    // About section animations
    gsap.from('#about .section-title', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8
    });
    
    gsap.from('.about-text p', {
        scrollTrigger: {
            trigger: '.about-text',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        stagger: 0.3,
        duration: 0.8
    });
    
    gsap.from('.skill-category', {
        scrollTrigger: {
            trigger: '.skills',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8
    });
    
    // Projects section animations
    gsap.from('#projects .section-title', {
        scrollTrigger: {
            trigger: '#projects',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8
    });
    
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8
    });
    
    // Contact section animations
    gsap.from('#contact .section-title', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8
    });
    
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-container',
            start: 'top 80%'
        },
        x: -50,
        opacity: 0,
        duration: 0.8
    });
    
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-container',
            start: 'top 80%'
        },
        x: 50,
        opacity: 0,
        duration: 0.8
    });
}

// 3D scene with Three.js
function init3DScene() {
    // Create scene
    const scene = new THREE.Scene();
    
    // Create camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;
    
    // Create renderer
    const renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true 
    });
    renderer.setSize(window.innerWidth / 2, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Add renderer to DOM
    const container = document.getElementById('hero-3d');
    if (container) {
        container.appendChild(renderer.domElement);
        
        // Create more complex geometry
        const geometry = new THREE.IcosahedronGeometry(5, 1);
        
        // Create material with gradient effect
        const material = new THREE.MeshPhongMaterial({
            color: 0x7D33FF,
            emissive: 0x2A5CAA,
            emissiveIntensity: 0.5,
            wireframe: true,
            transparent: true,
            opacity: 0.9,
            shininess: 100
        });
        
        const icosahedron = new THREE.Mesh(geometry, material);
        scene.add(icosahedron);
        
        // Add point lights
        const pointLight1 = new THREE.PointLight(0x7D33FF, 1, 100);
        pointLight1.position.set(10, 10, 10);
        scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0x2A5CAA, 1, 100);
        pointLight2.position.set(-10, -10, -10);
        scene.add(pointLight2);
        
        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        });
        
        // Animation loop
        const clock = new THREE.Clock();
        
        function animate() {
            const elapsedTime = clock.getElapsedTime();
            
            // Smooth mouse follow
            targetX = mouseX * 0.3;
            targetY = mouseY * 0.3;
            icosahedron.rotation.y += 0.5 * (targetX - icosahedron.rotation.y);
            icosahedron.rotation.x += 0.5 * (targetY - icosahedron.rotation.x);
            
            // Subtle floating animation
            icosahedron.position.y = Math.sin(elapsedTime * 0.5) * 0.5;
            
            // Scale pulse
            const scale = 1 + Math.sin(elapsedTime) * 0.05;
            icosahedron.scale.set(scale, scale, scale);
            
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }
        
        animate();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth / 2, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }
    
    // Create geometry - abstract shape inspired by Igloo.inc
    const geometry = new THREE.IcosahedronGeometry(2, 1);
    
    // Create material with wireframe
    const material = new THREE.MeshBasicMaterial({
        color: 0x7D33FF,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    
    // Create mesh
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    
    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    // Add point light
    const pointLight = new THREE.PointLight(0x7D33FF, 1);
    pointLight.position.set(5, 3, 5);
    scene.add(pointLight);
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate mesh
        mesh.rotation.x += 0.003;
        mesh.rotation.y += 0.005;
        
        // Render scene
        renderer.render(scene, camera);
    }
    
    // Start animation
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth / 2, window.innerHeight);
    });
}

// Navigation
function initNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scroll to section
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Form submission
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simulate form submission
            console.log('Form submitted:', { name, email, message });
            
            // Show success message (in a real app, you'd send this data to a server)
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
});