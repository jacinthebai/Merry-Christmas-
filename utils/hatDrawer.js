/**
 * Vector drawing functions for Christmas Hats
 * These functions draw directly onto the canvas context
 */

const HatDrawer = {
    // Classic Red Santa Hat
    drawClassic: (ctx, width, height) => {
        const w = width;
        const h = height;
        
        ctx.save();
        
        // Main Red Part
        ctx.beginPath();
        ctx.moveTo(w * 0.1, h * 0.8); // Bottom left
        ctx.bezierCurveTo(w * 0.1, h * 0.2, w * 0.5, h * 0.05, w * 0.9, h * 0.8); // Curve to right
        ctx.fillStyle = '#D42426';
        ctx.fill();
        
        // Pom Pom (Ball) - The tip needs to fold over for a real look, but simple cone is fine
        // Let's add a fold
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2); // Top middle-ish
        ctx.quadraticCurveTo(w * 0.8, h * 0.2, w * 0.85, h * 0.4); // Fold down right
        ctx.lineWidth = w * 0.12;
        ctx.strokeStyle = '#D42426';
        ctx.stroke();
        
        // White Ball at tip of fold
        ctx.beginPath();
        ctx.arc(w * 0.85, h * 0.42, w * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        
        // White Fur Trim (Cloudy shape)
        ctx.beginPath();
        ctx.fillStyle = '#FFFFFF';
        const trimY = h * 0.75;
        const trimH = h * 0.15;
        
        // Draw a series of circles for fluffy look
        const bubbles = 5;
        const step = w * 0.9 / bubbles;
        for(let i=0; i<=bubbles; i++) {
             ctx.beginPath();
             ctx.arc(w * 0.05 + i * step, trimY + trimH/2, trimH/1.5, 0, Math.PI * 2);
             ctx.fill();
        }
        
        ctx.restore();
    },

    // Green Elf Hat
    drawElf: (ctx, width, height) => {
        const w = width;
        const h = height;
        
        ctx.save();
        
        // Main Green Part (Zig Zag Cone)
        ctx.beginPath();
        ctx.moveTo(w * 0.1, h * 0.8);
        // Curve up and left for a fun shape
        ctx.bezierCurveTo(w * 0.3, h * 0.1, w * 0.7, h * 0.1, w * 0.9, h * 0.4);
        ctx.lineTo(w * 0.8, h * 0.8);
        ctx.fillStyle = '#165B33';
        ctx.fill();
        
        // Red Zig Zag Trim
        ctx.fillStyle = '#D42426';
        ctx.beginPath();
        ctx.moveTo(w * 0.1, h * 0.8);
        const zigs = 4;
        const step = (w * 0.7) / zigs;
        for(let i=0; i<zigs; i++) {
            ctx.lineTo(w * 0.1 + i*step + step/2, h * 0.9);
            ctx.lineTo(w * 0.1 + (i+1)*step, h * 0.8);
        }
        ctx.lineTo(w * 0.1, h * 0.8);
        ctx.fill();

        // Bell at tip
        ctx.beginPath();
        ctx.arc(w * 0.9, h * 0.4, w * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = '#F8B229'; // Gold
        ctx.fill();
        
        ctx.restore();
    },

    // Reindeer Antlers
    drawAntlers: (ctx, width, height) => {
        const w = width;
        const h = height;
        
        ctx.save();
        
        ctx.strokeStyle = '#8D6E63'; // Brown
        ctx.lineWidth = w * 0.08;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Headband
        ctx.beginPath();
        ctx.arc(w/2, h*0.9, w*0.3, Math.PI, 0); // Semicircle
        ctx.stroke();
        
        // Left Antler
        ctx.beginPath();
        ctx.moveTo(w*0.3, h*0.7);
        ctx.quadraticCurveTo(w*0.1, h*0.4, w*0.2, h*0.1);
        ctx.stroke();
        // Left branches
        ctx.beginPath();
        ctx.moveTo(w*0.18, h*0.4);
        ctx.lineTo(w*0.25, h*0.3);
        ctx.stroke();
        
        // Right Antler
        ctx.beginPath();
        ctx.moveTo(w*0.7, h*0.7);
        ctx.quadraticCurveTo(w*0.9, h*0.4, w*0.8, h*0.1);
        ctx.stroke();
        // Right branches
        ctx.beginPath();
        ctx.moveTo(w*0.82, h*0.4);
        ctx.lineTo(w*0.75, h*0.3);
        ctx.stroke();
        
        ctx.restore();
    },

    // Top Hat (Snowman style)
    drawTopHat: (ctx, width, height) => {
        const w = width;
        const h = height;
        
        ctx.save();
        
        ctx.fillStyle = '#2D3748'; // Dark Gray/Black
        
        // Brim
        ctx.beginPath();
        ctx.ellipse(w/2, h*0.8, w*0.4, h*0.1, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Cylinder
        ctx.fillRect(w*0.3, h*0.3, w*0.4, h*0.5);
        
        // Top Ellipse
        ctx.beginPath();
        ctx.ellipse(w/2, h*0.3, w*0.2, h*0.05, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Red Ribbon
        ctx.fillStyle = '#D42426';
        ctx.fillRect(w*0.3, h*0.7, w*0.4, h*0.1);
        
        // Holly leaves
        ctx.fillStyle = '#165B33';
        ctx.beginPath();
        ctx.ellipse(w*0.65, h*0.75, w*0.05, w*0.02, Math.PI/4, 0, Math.PI*2);
        ctx.fill();
        
        ctx.restore();
    },
    
    // Helper to render to a static image URL (for previews if needed)
    // But we will use canvas rendering for previews directly
};

window.HatDrawer = HatDrawer;