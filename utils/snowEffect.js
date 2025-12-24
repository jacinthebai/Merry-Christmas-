// Animated Snow Effect

let flakes = [];
const flakeCount = 200;

function init(width, height) {
    flakes = [];
    for (let i = 0; i < flakeCount; i++) {
        flakes.push(createFlake(width, height));
    }
}

function createFlake(width, height) {
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1,
        d: Math.random() * flakeCount, // density/unique id
        a: Math.random() * 0.5 + 0.3, // opacity
        speed: Math.random() * 1 + 0.5,
        sway: Math.random() * 0.5 // sway amplitude
    };
}

let angle = 0;

function updateAndDraw(ctx, width, height) {
    if (flakes.length === 0) init(width, height);
    
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.beginPath();
    
    angle += 0.01;
    
    for (let i = 0; i < flakeCount; i++) {
        const p = flakes[i];
        
        // Update
        p.y += p.speed;
        p.x += Math.sin(angle + p.d) * p.sway;
        
        // Wrap around
        if (p.x > width + 5 || p.x < -5 || p.y > height) {
            if (i % 3 > 0) { // 66% of the flakes
                flakes[i] = { ...createFlake(width, height), x: Math.random() * width, y: -10 };
            } else {
                // If the flake exits from the right, enter from the left
                if (Math.sin(angle) > 0) {
                     flakes[i] = { ...createFlake(width, height), x: -5, y: Math.random() * height };
                } else {
                     flakes[i] = { ...createFlake(width, height), x: width + 5, y: Math.random() * height };
                }
            }
        }
        
        // Draw
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
    }
    
    ctx.fill();
    ctx.restore();
}

window.SnowEffect = {
    updateAndDraw
};