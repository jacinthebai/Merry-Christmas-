const EditorCanvas = React.forwardRef(({ image, hats, hatOptions, showSnow, selectedHatId, onSelectHat, onUpdateHat }, ref) => {
    const canvasRef = React.useRef(null);
    const containerRef = React.useRef(null);
    // Use image dimensions for canvas size to ensure high quality export
    // and consistent coordinate space (Image Space)
    const [canvasSize, setCanvasSize] = React.useState({ width: 800, height: 600 });
    
    // Interaction State
    const [interaction, setInteraction] = React.useState({
        type: null, // 'move', 'resize', 'rotate'
        startPos: { x: 0, y: 0 },
        initialHat: null
    });

    React.useEffect(() => {
        if (!image) return;
        // Always use original image dimensions for the canvas
        // CSS will handle the display scaling (max-width: 100%)
        setCanvasSize({
            width: image.naturalWidth || image.width,
            height: image.naturalHeight || image.height
        });
    }, [image]);

    const [imageCache, setImageCache] = React.useState({});

    React.useEffect(() => {
        hatOptions.forEach(opt => {
            if (opt.type === 'image' && opt.src && !opt.imgElement && !imageCache[opt.src]) {
                const img = new Image();
                img.crossOrigin = "anonymous";
                img.src = opt.src;
                img.onload = () => {
                    setImageCache(prev => ({ ...prev, [opt.src]: img }));
                };
            }
        });
    }, [hatOptions, imageCache]);

    const getHatAspectRatio = (hatConfig) => {
        if (!hatConfig) return 1;
        if (hatConfig.type !== 'image') return 1;

        const imgElement = hatConfig.imgElement || (hatConfig.src ? imageCache[hatConfig.src] : null);
        if (!imgElement) return 1;

        const w = imgElement.naturalWidth || imgElement.width;
        const h = imgElement.naturalHeight || imgElement.height;
        if (!w || !h) return 1;

        return h / w;
    };

    // Draw Loop
    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;
        
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const render = () => {
            // Clear
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw Background - simple drawImage at 0,0 with full size
            ctx.drawImage(image, 0, 0);

            // Draw Snow
            if (showSnow) {
                window.SnowEffect.updateAndDraw(ctx, canvas.width, canvas.height);
            }

            // Draw Hats
            hats.forEach(hat => {
                ctx.save();
                ctx.translate(hat.x, hat.y);
                ctx.rotate((hat.rotation * Math.PI) / 180);
                
                // Determine which hat type to draw
                const hatConfig = hatOptions.find(o => o.id === hat.hatId);
                const hatType = hatConfig ? hatConfig.type : 'classic';
                const aspectRatio = getHatAspectRatio(hatConfig);
                const hatW = hat.width;
                const hatH = hatType === 'image' ? hat.width * aspectRatio : hat.width;
                
                // Handle Flip
                if (hat.flipped) {
                    ctx.scale(-1, 1);
                }

                // Draw the vector hat centered
                // We assume vector hats are roughly square or 1:1 aspect ratio for simplicity in drawer
                // The drawer functions take width and height
                
                ctx.translate(-hatW/2, -hatH/2); // Move to top-left of the hat box
                
                if (hatType === 'image') {
                     const imgToDraw = hatConfig ? (hatConfig.imgElement || (hatConfig.src ? imageCache[hatConfig.src] : null)) : null;
                     
                     if (imgToDraw) {
                        ctx.drawImage(imgToDraw, 0, 0, hatW, hatH);
                     } else {
                        ctx.fillStyle = 'rgba(200, 200, 200, 0.5)';
                        ctx.fillRect(0, 0, hatW, hatH);
                        ctx.fillStyle = '#666';
                        ctx.font = '12px sans-serif';
                        ctx.fillText('Loading...', 10, hatH / 2);
                     }
                } else {
                    switch(hatType) {
                        case 'elf':
                            window.HatDrawer.drawElf(ctx, hatW, hatW);
                            break;
                        case 'antlers':
                            window.HatDrawer.drawAntlers(ctx, hatW, hatW);
                            break;
                        case 'topHat':
                            window.HatDrawer.drawTopHat(ctx, hatW, hatW);
                            break;
                        case 'classic':
                        default:
                            window.HatDrawer.drawClassic(ctx, hatW, hatW);
                            break;
                    }
                }
                
                ctx.restore();
                
                // Draw Selection UI
                if (hat.id === selectedHatId) {
                    const h = hatType === 'image' ? hat.width * aspectRatio : hat.width;
                    
                    ctx.save();
                    ctx.translate(hat.x, hat.y);
                    ctx.rotate((hat.rotation * Math.PI) / 180);

                    // Border
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(-hat.width/2, -h/2, hat.width, h);
                    ctx.strokeStyle = '#2196F3';
                    ctx.setLineDash([5, 5]);
                    ctx.strokeRect(-hat.width/2, -h/2, hat.width, h);
                    ctx.setLineDash([]);

                    // Resize Handle (Bottom Right)
                    ctx.fillStyle = '#2196F3';
                    ctx.beginPath();
                    ctx.arc(hat.width/2, h/2, 6, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Rotate Handle (Top Center, extended)
                    ctx.beginPath();
                    ctx.moveTo(0, -h/2);
                    ctx.lineTo(0, -h/2 - 25);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(0, -h/2 - 25, 6, 0, Math.PI * 2);
                    ctx.fillStyle = '#4CAF50';
                    ctx.fill();
                }
                
                ctx.restore();
            });
            
            if (showSnow) {
                animationFrameId = requestAnimationFrame(render);
            }
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, [image, hats, showSnow, selectedHatId, canvasSize, hatOptions, imageCache]);


    // Interaction Logic
    const getMousePos = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = canvasRef.current.width / rect.width;
        const scaleY = canvasRef.current.height / rect.height;
        // Handle touch and mouse
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    };

    const isHit = (pos, hat) => {
         // Simple box hit test
         const hatConfig = hatOptions.find(o => o.id === hat.hatId);
         const hatType = hatConfig ? hatConfig.type : 'classic';
         const aspectRatio = getHatAspectRatio(hatConfig);
         const h = hatType === 'image' ? hat.width * aspectRatio : hat.width;
         
         // A bit loose
         const halfW = hat.width / 2 + 10;
         const halfH = h / 2 + 10;
         
         return pos.x >= hat.x - halfW && pos.x <= hat.x + halfW &&
                pos.y >= hat.y - halfH && pos.y <= hat.y + halfH;
    };

    const handleStart = (e) => {
        // e.preventDefault(); // Prevent scroll on touch
        const pos = getMousePos(e);
        
        // Check controls first if selected
        if (selectedHatId) {
            const hat = hats.find(h => h.id === selectedHatId);
            if (hat) {
                const hatConfig = hatOptions.find(o => o.id === hat.hatId);
                const hatType = hatConfig ? hatConfig.type : 'classic';
                const aspectRatio = getHatAspectRatio(hatConfig);
                const h = hatType === 'image' ? hat.width * aspectRatio : hat.width;
                
                // Transform mouse pos to hat local space for precise control check? 
                // Or just simple distance check to handles based on known hat screen coords.
                // NOTE: This assumes 0 rotation for handle check simplicity or we need vector math.
                // Let's implement full vector math for robust rotation support.
                
                // Vector from hat center to mouse
                const dx = pos.x - hat.x;
                const dy = pos.y - hat.y;
                // Rotate vector by -hat.rotation to align with axis-aligned box
                const angle = -hat.rotation * Math.PI / 180;
                const lx = dx * Math.cos(angle) - dy * Math.sin(angle);
                const ly = dx * Math.sin(angle) + dy * Math.cos(angle);
                
                // Check Rotate Handle (0, -h/2 - 25)
                const rotDist = Math.sqrt(Math.pow(lx - 0, 2) + Math.pow(ly - (-h/2 - 25), 2));
                if (rotDist < 15) {
                    setInteraction({ type: 'rotate', startPos: pos, initialHat: { ...hat } });
                    return;
                }
                
                // Check Resize Handle (w/2, h/2)
                const resizeDist = Math.sqrt(Math.pow(lx - hat.width/2, 2) + Math.pow(ly - h/2, 2));
                if (resizeDist < 15) {
                    setInteraction({ type: 'resize', startPos: pos, initialHat: { ...hat } });
                    return;
                }
            }
        }

        // Check for selection
        const clickedHat = [...hats].reverse().find(hat => isHit(pos, hat));
        
        if (clickedHat) {
            onSelectHat(clickedHat.id);
            setInteraction({ type: 'move', startPos: pos, initialHat: { ...clickedHat } });
        } else {
            onSelectHat(null);
            setInteraction({ type: null });
        }
    };

    const handleMove = (e) => {
        if (!interaction.type || !selectedHatId) return;
        e.preventDefault();
        
        const pos = getMousePos(e);
        const hat = hats.find(h => h.id === selectedHatId);
        if (!hat) return;

        if (interaction.type === 'move') {
            const dx = pos.x - interaction.startPos.x;
            const dy = pos.y - interaction.startPos.y;
            onUpdateHat(selectedHatId, {
                x: interaction.initialHat.x + dx,
                y: interaction.initialHat.y + dy
            });
        } 
        else if (interaction.type === 'rotate') {
            // Calculate angle between center and current pos
            const dx = pos.x - hat.x;
            const dy = pos.y - hat.y;
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;
            // Offset because handle is at -90 degrees (top)
            onUpdateHat(selectedHatId, {
                rotation: angle + 90
            });
        }
        else if (interaction.type === 'resize') {
            // Distance from center determines scale
            const dx = pos.x - hat.x;
            const dy = pos.y - hat.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            // Initial diagonal distance
            // Simplified: just use dist as half-diagonal-ish scaling
            // More precise: Compare current dist to initial handle dist
            // Let's just set width roughly 2x distance for simplicity or based on drag
            // A better UX: scale based on ratio of currentDist / startDist
            
            // Let's use simple logic: width = dist * 1.5 (arbitrary factor for feel)
            // Or better: projection on diagonal vector.
            // Simple: just use distance from center
            const hatConfig = hatOptions.find(o => o.id === hat.hatId);
            const hatType = hatConfig ? hatConfig.type : 'classic';
            const aspectRatio = getHatAspectRatio(hatConfig);
            const newWidth = Math.max(30, dist * 1.5);
            const newHeight = hatType === 'image' ? newWidth * aspectRatio : newWidth;

            onUpdateHat(selectedHatId, { width: newWidth, height: newHeight });
        }
    };

    const handleEnd = () => {
        setInteraction({ type: null });
    };

    React.useImperativeHandle(ref, () => ({
        download: () => {
            const canvas = canvasRef.current;
            onSelectHat(null); // Deselect
            // Wait for render cycle? The effect depends on selectedHatId.
            // Force a direct draw or wait a tick.
            setTimeout(() => {
                 const link = document.createElement('a');
                 link.download = `christmas-magic-${Date.now()}.png`;
                 link.href = canvas.toDataURL('image/png', 1.0);
                 link.click();
            }, 50);
        }
    }));

    return (
        <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-auto" data-name="editor-canvas" data-file="components/EditorCanvas.js">
            <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                onMouseDown={handleStart}
                onMouseMove={handleMove}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={handleStart}
                onTouchMove={handleMove}
                onTouchEnd={handleEnd}
                className="max-w-full max-h-full shadow-2xl rounded-sm cursor-crosshair touch-none object-contain"
                style={{ maxHeight: '70vh' }}
            />
        </div>
    );
});
