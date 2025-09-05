// --- SETUP DASAR ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
// --- PENYESUAIAN 1: Jumlah partikel dikurangi dari 2000 menjadi 1200 ---
// Anda bisa coba angka lain seperti 1000 atau 800.
const numberOfParticles = 1200; 

const mouse = {
    x: null,
    y: null,
    radius: 100
};

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener('mouseout', function() {
    mouse.x = null;
    mouse.y = null;
});

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});


// --- KELAS PARTIKEL (Blueprint untuk setiap partikel) ---
class Particle {
    constructor(originX, originY) {
        this.originX = originX;
        this.originY = originY;
        
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        
        this.size = 1.5; 
        
        this.vx = 0;
        this.vy = 0;
        this.ease = 0.02; 
        
        // --- PENYESUAIAN 2: Gesekan ditingkatkan dari 0.95 menjadi 0.98 ---
        // Nilai yang lebih dekat ke 1 akan membuat partikel berhenti lebih cepat.
        this.friction = 0.98; 
        
        this.force = 0;
        this.angle = 0;
        this.distance = 0;
    }

    draw() {
        ctx.fillStyle = 'white'; 
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    update() {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        this.distance = Math.sqrt(dx * dx + dy * dy);
        
        if (this.distance < mouse.radius) {
            this.force = (mouse.radius - this.distance) / mouse.radius;
            this.angle = Math.atan2(dy, dx);
            this.vx += this.force * Math.cos(this.angle);
            this.vy += this.force * Math.sin(this.angle);
        }

        this.vx += (this.originX - this.x) * this.ease;
        this.vy += (this.originY - this.y) * this.ease;

        this.vx *= this.friction; // Gesekan yang lebih kuat akan menghentikan getaran
        this.vy *= this.friction;

        this.x += this.vx;
        this.y += this.vy;
    }
}


// --- FUNGSI UTAMA (Tidak ada perubahan di sini) ---
function init() {
    particlesArray = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = Math.min(canvas.width, canvas.height) * 0.4; 

    for (let i = 0; i < numberOfParticles; i++) {
        let theta = (i / numberOfParticles) * Math.PI * 4;
        let k = 4;
        let r = scale * Math.cos(k * theta);
        
        let x = r * Math.cos(theta) + centerX;
        let y = r * Math.sin(theta) + centerY;

        particlesArray.push(new Particle(x, y));
    }
}

function animate() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    
    requestAnimationFrame(animate);
}

// --- JALANKAN SEMUANYA ---
init();
animate();