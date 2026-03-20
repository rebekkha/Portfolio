// --- Scroll to Section ---
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// --- Typing Effect ---
const textArray = [
    "Software Student 🦾", 
    "C Programmer 💻", 
    "UI/UX Designer 🎨", 
    "App Developer 📱"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentText = textArray[textIndex];
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    
    typingElement.innerHTML = currentText.substring(0, charIndex) + `<span class="cursor">&nbsp;</span>`;

    let typeSpeed = isDeleting ? 40 : 100;
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 9000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 900;
    }
    setTimeout(typeEffect, typeSpeed);
}
document.addEventListener("DOMContentLoaded", () => setTimeout(typeEffect, 9000));

// --- Scroll Reveal Animation ---
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
    let windowHeight = window.innerHeight;
    reveals.forEach(reveal => {
        if (reveal.getBoundingClientRect().top < windowHeight - 100) {
            reveal.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ==========================================================
// --- GOD LEVEL 3D: CYBER-CRYSTAL HOLOGRAPHIC ROSE ---
// ==========================================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById("3d-container").appendChild(renderer.domElement);

// --- 1. Cinematic Lighting ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

const backLight = new THREE.DirectionalLight(0x00f3ff, 0.8); // Cyan backlight
backLight.position.set(-5, -2, -5);
scene.add(backLight);

// --- 2. Build the Crystal Rose ---
const roseGroup = new THREE.Group();

const redSolid = new THREE.MeshStandardMaterial({ color: 0xe60039, roughness: 0.2, metalness: 0.7, flatShading: true });
const redWire = new THREE.MeshBasicMaterial({ color: 0xff0055, wireframe: true, transparent: true, opacity: 0.25 });
const greenSolid = new THREE.MeshStandardMaterial({ color: 0x00ff66, roughness: 0.3, metalness: 0.5, flatShading: true });
const greenWire = new THREE.MeshBasicMaterial({ color: 0x00ffaa, wireframe: true, transparent: true, opacity: 0.3 });

// Bloom (Red Petals)
const numPetals = 45;
for(let i = 0; i < numPetals; i++) {
    const fraction = i / numPetals;
    const angle = i * 2.39996; 
    const radius = Math.sqrt(fraction) * 1.3;

    const petalGeo = new THREE.SphereGeometry(1, 6, 4); 
    const petal = new THREE.Mesh(petalGeo, redSolid);
    const petalHolo = new THREE.Mesh(petalGeo, redWire); 
    petalHolo.scale.set(1.05, 1.05, 1.05);
    petal.add(petalHolo);

    petal.position.x = Math.cos(angle) * radius;
    petal.position.z = Math.sin(angle) * radius;
    petal.position.y = (fraction * 1.8) - 0.5; 
    
    petal.rotation.y = -angle + Math.PI/2;
    petal.rotation.z = Math.PI / 4 + (fraction * Math.PI / 3);
    
    const scaleBase = 0.3 + (fraction * 0.7);
    petal.scale.set(scaleBase, scaleBase * 1.4, scaleBase * 0.15);

    roseGroup.add(petal);
}

// Stem (Green)
const stemGeo = new THREE.CylinderGeometry(0.06, 0.12, 5, 6);
const stem = new THREE.Mesh(stemGeo, greenSolid);
const stemHolo = new THREE.Mesh(stemGeo, greenWire);
stemHolo.scale.set(1.1, 1, 1.1);
stem.add(stemHolo);
stem.position.y = -2.5;
roseGroup.add(stem);

// Leaves (Green)
for(let i = 0; i < 4; i++) {
    const leafGeo = new THREE.SphereGeometry(1, 5, 4);
    const leaf = new THREE.Mesh(leafGeo, greenSolid);
    const leafHolo = new THREE.Mesh(leafGeo, greenWire);
    leafHolo.scale.set(1.05, 1.05, 1.05);
    leaf.add(leafHolo);

    leaf.position.y = -1.0 - (i * 0.9);
    leaf.position.x = Math.cos(i * 2.5) * 0.5;
    leaf.position.z = Math.sin(i * 2.5) * 0.5;

    leaf.rotation.y = -(i * 2.5);
    leaf.rotation.z = Math.PI / 3;
    leaf.scale.set(0.6, 0.08, 0.3); 

    roseGroup.add(leaf);
}

roseGroup.rotation.x = 0.15; 
scene.add(roseGroup);

// --- 3. Stardust Background (Subtle Cyan Dots) ---
const dustGeo = new THREE.BufferGeometry();
const dustPos = new Float32Array(600 * 3);
for(let i = 0; i < 1800; i++) dustPos[i] = (Math.random() - 0.5) * 80;
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({ color: 0x00f3ff, size: 0.06, transparent: true, opacity: 0.4 });
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);

camera.position.z = 15;

// --- 4. Responsive Center Positioning ---
function updateRosePosition() {
    if (window.innerWidth < 768) {
        roseGroup.position.set(0, 2.5, 0); // Mobile
        roseGroup.scale.set(1.1, 1.1, 1.1);
    } else {
        roseGroup.position.set(0, -0.5, 0); // Desktop Center
        roseGroup.scale.set(1.8, 1.8, 1.8);
    }
}
updateRosePosition();

// --- 5. Mouse Parallax Effect ---
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// --- 6. Animation Loop ---
function animate() {
    requestAnimationFrame(animate);

    roseGroup.rotation.y += 0.004;
    roseGroup.position.y += Math.sin(Date.now() * 0.0015) * 0.002; 

    dust.rotation.y -= 0.0005;
    dust.rotation.x -= 0.0002;

    camera.position.x += (mouseX * 4 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 4 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateRosePosition();
});

// ==========================================================
// --- UI AND INTERACTION LOGIC ---
// ==========================================================

// --- Dark Mode / Light Mode Logic ---
const toggleSwitch = document.querySelector('.mechanical-switch input[type="checkbox"]');

function switchTheme(e) {
    if (e.target.checked) {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
}
if (toggleSwitch) toggleSwitch.addEventListener('change', switchTheme, false);

// --- Advanced Scroll Progress Indicator ---
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const scrollBar = document.getElementById("scrollBar");
    if(scrollBar) scrollBar.style.width = scrolled + "%";
});

// --- ADVANCED PHYSICS CURSOR LOGIC ---
const cursor = document.querySelector(".advanced-cursor");
const interactiveElements = document.querySelectorAll("a, button, .theme-switch-wrapper, .scroll-indicator");

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let cursorX = targetX;
let cursorY = targetY;

window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

function animateCursor() {
    cursorX += (targetX - cursorX) * 0.15;
    cursorY += (targetY - cursorY) * 0.15;
    if (cursor) {
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(animateCursor);
}
animateCursor(); 

if (cursor) {
    interactiveElements.forEach(el => {
        el.addEventListener("mouseenter", () => cursor.classList.add("hovered"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("hovered"));
    });
}

// --- CINEMATIC LOADER LOGIC ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader-wrapper');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                if(typeof typeEffect === 'function') typeEffect();
            }, 600);
        }, 2200); 
    }
});

// --- 3D CARD CLICK-TO-FLIP LOGIC ---
function toggleFlip() {
    const card = document.getElementById('myHeroCard');
    if (card) card.classList.toggle('is-flipped');
}

// ==========================================
// --- AI SKILLS LIVE COUNTER LOGIC ---
// ==========================================

// Create an intersection observer to detect when the skills section is visible on screen
const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Get all the skill percent numbers and progress bars in this section
            const percentElements = entry.target.querySelectorAll('.skill-percent');
            const fillElements = entry.target.querySelectorAll('.ai-progress-fill');

            // 1. Animate the numbers counting up
            percentElements.forEach(el => {
                const target = parseInt(el.getAttribute('data-target'));
                let count = 0;
                // Calculate speed so they all finish around the same time
                const speed = Math.max(15, Math.floor(1500 / target)); 

                const updateCount = () => {
                    if (count < target) {
                        count++;
                        el.innerText = count + '%';
                        setTimeout(updateCount, speed);
                    } else {
                        el.innerText = target + '%';
                    }
                };
                updateCount();
            });

            // 2. Animate the bar widths sliding over
            fillElements.forEach(el => {
                const width = el.getAttribute('data-width');
                el.style.width = width;
            });

            // Stop observing once animated so it doesn't repeat every time you scroll up and down
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 }); // Trigger when 30% of the section is visible

// Start observing the skills section
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

/* =========================================
   ADVANCED MODAL LOGIC
   ========================================= */
function openModal(title, tech, desc, imageUrl) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalTag').innerText = tech;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalImage').src = imageUrl;
    
    const imgContainer = document.querySelector('.modal-image-container');
    if(title === 'GlowNest') {
        document.getElementById('modalTitle').style.color = 'var(--rose)';
        imgContainer.style.borderColor = 'var(--rose)';
    } else {
        document.getElementById('modalTitle').style.color = 'var(--green)';
        imgContainer.style.borderColor = 'var(--green)';
    }
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() { 
    document.getElementById('modalOverlay').classList.remove('active'); 
}

/* =========================================
   THREE.JS 3D ROSE SPACE BACKGROUND
   ========================================= */
document.addEventListener("DOMContentLoaded", function() {
    
    // Close modal if clicking outside the box
    const overlay = document.getElementById('modalOverlay');
    if(overlay) {
        overlay.addEventListener('click', function(e) { 
            if(e.target === this) closeModal(); 
        });
    }

    // 1. Check if canvas container exists
    const container = document.getElementById('canvas-container');
    if (!container) return; 

    // 2. Setup Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020102, 0.003); 

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 15, 60);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 3. Setup Grid
    const grid = new THREE.GridHelper(400, 80, 0xff007f, 0x00ff66); 
    grid.position.y = -15; 
    grid.material.opacity = 0.15;
    grid.material.transparent = true;
    scene.add(grid);

    // 4. Procedural Rose Petals
    const createPetalTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        ctx.beginPath();
        ctx.moveTo(32, 5);
        ctx.quadraticCurveTo(55, 32, 32, 60);
        ctx.quadraticCurveTo(9, 32, 32, 5);
        
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 20, 80, 1)');
        gradient.addColorStop(0.4, 'rgba(255, 0, 127, 0.6)');
        gradient.addColorStop(1, 'rgba(255, 0, 60, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fill();
        return new THREE.CanvasTexture(canvas);
    };

    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);
    const scaleArray = new Float32Array(particlesCount);

    for(let i = 0; i < particlesCount; i++) {
        posArray[i*3] = (Math.random() - 0.5) * 150;     
        posArray[i*3+1] = (Math.random() - 0.5) * 100 + 20; 
        posArray[i*3+2] = (Math.random() - 0.5) * 150;   
        scaleArray[i] = Math.random();
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 1.5, 
        map: createPetalTexture(),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        color: 0xffffff
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // 5. Animation Loop
    let clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        const positions = particlesMesh.geometry.attributes.position.array;
        for(let i = 0; i < particlesCount; i++) {
            let i3 = i * 3;
            
            positions[i3+1] -= 0.05 + (scaleArray[i] * 0.05); 
            
            if(positions[i3+1] < -15) {
                positions[i3+1] = 80;
                positions[i3] = (Math.random() - 0.5) * 150;
                positions[i3+2] = (Math.random() - 0.5) * 150;
            }

            let x = positions[i3];
            let z = positions[i3+2];
            let angle = 0.002 + (scaleArray[i] * 0.002); 
            
            positions[i3] = x * Math.cos(angle) - z * Math.sin(angle);
            positions[i3+2] = x * Math.sin(angle) + z * Math.cos(angle);
        }
        particlesMesh.geometry.attributes.position.needsUpdate = true;
        
        // Move Grid Forward
        grid.position.z = (elapsedTime * 10) % 5;
        
        renderer.render(scene, camera);
    }
    animate();

    // 6. Handle Window Resizing
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});
