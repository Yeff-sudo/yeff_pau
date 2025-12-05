// Crear estrellas
const starsContainer = document.querySelector('.stars');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
}

// Crear luciérnagas
const firefliesContainer = document.querySelector('.fireflies');
for (let i = 0; i < 15; i++) {
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    firefly.style.left = Math.random() * 100 + '%';
    firefly.style.top = Math.random() * 80 + '%';
    firefly.style.animationDelay = Math.random() * 4 + 's';
    firefly.style.animationDuration = (Math.random() * 3 + 3) + 's';
    firefliesContainer.appendChild(firefly);
}

// Crear grupo de flores
const garden = document.querySelector('.garden');
const flowerGroup = document.createElement('div');
flowerGroup.className = 'flower-group';
flowerGroup.style.animationDelay = '0.5s';

// Configuración de flores
const flowers = [
    { x: 0, y: 0, stemHeight: 280, size: 1.2, rotation: 0 },
    { x: -120, y: 50, stemHeight: 200, size: 1, rotation: -5 },
    { x: 120, y: 30, stemHeight: 220, size: 1.1, rotation: 5 },
    { x: -60, y: 80, stemHeight: 180, size: 0.9, rotation: -3 },
    { x: 60, y: 90, stemHeight: 190, size: 0.95, rotation: 3 }
];

flowers.forEach((config, index) => {
    // Tallo
    const stem = document.createElement('div');
    stem.className = 'stem';
    stem.style.height = config.stemHeight + 'px';
    stem.style.left = config.x + 'px';
    stem.style.bottom = config.y + 'px';

    // Hojas
    const leafCount = Math.floor(config.stemHeight / 60);
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        const leafSize = 40 + Math.random() * 20;
        leaf.style.width = leafSize + 'px';
        leaf.style.height = leafSize * 1.5 + 'px';
        leaf.style.bottom = (i * 60 + 30) + 'px';
        
        if (i % 2 === 0) {
            leaf.style.left = '-30px';
            leaf.style.transform = 'rotate(-40deg)';
        } else {
            leaf.style.right = '-30px';
            leaf.style.transform = 'rotate(40deg) scaleX(-1)';
        }
        
        stem.appendChild(leaf);
    }

    // Flor
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.style.left = config.x + 'px';
    flower.style.bottom = (config.y + config.stemHeight - 10) + 'px';

    const flowerHead = document.createElement('div');
    flowerHead.className = 'flower-head';
    flowerHead.style.transform = `rotate(${config.rotation}deg)`;

    // 5 pétalos curvos
    const petalSize = 50 * config.size;
    const petalPositions = [
        { angle: 0, distance: 25 * config.size },
        { angle: 72, distance: 25 * config.size },
        { angle: 144, distance: 25 * config.size },
        { angle: 216, distance: 25 * config.size },
        { angle: 288, distance: 25 * config.size }
    ];

    petalPositions.forEach(pos => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.width = petalSize + 'px';
        petal.style.height = petalSize * 1.3 + 'px';
        
        const rad = pos.angle * Math.PI / 180;
        const x = Math.cos(rad) * pos.distance;
        const y = Math.sin(rad) * pos.distance;
        
        petal.style.left = '50%';
        petal.style.top = '50%';
        petal.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${pos.angle}deg)`;
        
        flowerHead.appendChild(petal);
    });

    // Centro
    const center = document.createElement('div');
    center.className = 'center';
    const centerSize = 35 * config.size;
    center.style.width = centerSize + 'px';
    center.style.height = centerSize + 'px';
    center.style.left = '50%';
    center.style.top = '50%';
    center.style.transform = 'translate(-50%, -50%)';

    flowerHead.appendChild(center);
    flower.appendChild(flowerHead);

    flowerGroup.appendChild(stem);
    flowerGroup.appendChild(flower);
});

garden.appendChild(flowerGroup);

// Corazones flotantes
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = (20 + Math.random() * 60) + '%';
    heart.style.bottom = '10%';
    heart.style.animationDuration = (4 + Math.random() * 3) + 's';
    garden.appendChild(heart);
    
    setTimeout(() => heart.remove(), 7000);
}, 2000);

// Círculos decorativos
const circlePositions = [
    { x: '15%', y: '30%', size: 80 },
    { x: '85%', y: '20%', size: 60 },
    { x: '10%', y: '70%', size: 70 },
    { x: '90%', y: '60%', size: 50 }
];

circlePositions.forEach((pos, index) => {
    const circle = document.createElement('div');
    circle.className = 'circle';
    circle.style.width = pos.size + 'px';
    circle.style.height = pos.size + 'px';
    circle.style.left = pos.x;
    circle.style.top = pos.y;
    circle.style.animationDelay = (index * 0.5) + 's';
    
    // Corazón dentro del círculo
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.position = 'absolute';
    heart.style.top = '50%';
    heart.style.left = '50%';
    heart.style.transform = 'translate(-50%, -50%) scale(0.6)';
    heart.style.opacity = '0.8';
    heart.style.animation = 'none';
    
    circle.appendChild(heart);
    document.body.appendChild(circle);
});