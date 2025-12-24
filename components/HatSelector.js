function HatSelector({ options, selectedId, onSelect, onUpload }) {
    return (
        <div className="card border-red-100" data-name="hat-selector" data-file="components/HatSelector.js">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <div className="icon-crown text-[var(--accent-color)]"></div>
                选择装饰
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-7 gap-2">
                <label className="hat-option relative h-16 flex flex-col items-center justify-center bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 border-dashed border-2 border-gray-300">
                    <div className="icon-plus text-2xl text-gray-400 mb-1"></div>
                    <input type="file" accept="image/*" className="hidden" onChange={onUpload} />
                </label>

                {options.map((opt) => (
                    <div 
                        key={opt.id}
                        onClick={() => onSelect(opt.id)}
                        className={`hat-option relative h-16 flex flex-col items-center justify-center bg-gray-50 rounded-lg cursor-pointer ${selectedId === opt.id ? 'active ring-2 ring-red-400 bg-red-50' : ''}`}
                    >
                        <div className="w-12 h-12 relative flex items-center justify-center">
                            {opt.type === 'image' ? (
                                <img src={opt.src} alt={opt.name} className="w-full h-full object-contain" />
                            ) : (
                                <HatPreview type={opt.type} />
                            )}
                        </div>
                        
                        {selectedId === opt.id && (
                             <div className="absolute top-0 right-0 w-4 h-4 bg-[var(--primary-color)] rounded-bl-lg flex items-center justify-center">
                                <div className="icon-check text-white text-[10px]"></div>
                             </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// Mini component to draw the preview
function HatPreview({ type }) {
    const canvasRef = React.useRef(null);
    
    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const size = 100; // internal resolution
        
        ctx.clearRect(0, 0, size, size);
        
        switch(type) {
            case 'elf':
                window.HatDrawer.drawElf(ctx, size, size);
                break;
            case 'antlers':
                window.HatDrawer.drawAntlers(ctx, size, size);
                break;
            case 'topHat':
                window.HatDrawer.drawTopHat(ctx, size, size);
                break;
            case 'classic':
            default:
                window.HatDrawer.drawClassic(ctx, size, size);
                break;
        }
    }, [type]);

    return (
        <canvas ref={canvasRef} width="100" height="100" className="w-full h-full object-contain" />
    );
}
