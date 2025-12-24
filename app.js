// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold text-red-600 mb-4">哎呀，出错了！</h1>
            <p className="text-gray-600 mb-4">好像有什么东西卡住了，就像圣诞老人的雪橇一样。</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700"
            >
              刷新页面
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [image, setImage] = React.useState(null);
  const [hats, setHats] = React.useState([]); // Array of {id, x, y, width, height, rotation, imageSrc, type}
  const [showSnow, setShowSnow] = React.useState(false);
  const canvasRef = React.useRef(null);
  const [selectedHatId, setSelectedHatId] = React.useState(null);
  const [currentHatType, setCurrentHatType] = React.useState(1);
  const [isDetecting, setIsDetecting] = React.useState(false);
  const [modelLoaded, setModelLoaded] = React.useState(false);
  const [customOptions, setCustomOptions] = React.useState([]);

  const defaultHatOptions = React.useMemo(() => ([
    { id: 1, name: '矢量绿帽', type: 'elf', scale: 1.6, anchorY: 0.9 },
    { id: 2, name: '矢量鹿角', type: 'antlers', scale: 1.8, anchorY: 1.0 },
    { id: 3, name: '矢量礼帽', type: 'topHat', scale: 1.4, anchorY: 0.8 },
    { id: 100, name: '新对话', type: 'image', src: '新矢量图/新对话.png', scale: 1.6, anchorY: 0.85 },
    { id: 101, name: '新对话 (1)', type: 'image', src: '新矢量图/新对话 (1).png', scale: 1.6, anchorY: 0.85 },
    { id: 102, name: '新对话 (2)', type: 'image', src: '新矢量图/新对话 (2).png', scale: 1.6, anchorY: 0.85 },
    { id: 103, name: '新对话 (3)', type: 'image', src: '新矢量图/新对话 (3).png', scale: 1.6, anchorY: 0.85 },
    { id: 104, name: '新对话 (4)', type: 'image', src: '新矢量图/新对话 (4).png', scale: 1.6, anchorY: 0.85 },
    { id: 105, name: '新对话 (5)', type: 'image', src: '新矢量图/新对话 (5).png', scale: 1.6, anchorY: 0.85 },
    { id: 106, name: '新对话 (6)', type: 'image', src: '新矢量图/新对话 (6).png', scale: 1.6, anchorY: 0.85 },
    { id: 107, name: '新对话 (7)', type: 'image', src: '新矢量图/新对话 (7).png', scale: 1.6, anchorY: 0.85 },
    { id: 108, name: '新对话 (8)', type: 'image', src: '新矢量图/新对话 (8).png', scale: 1.6, anchorY: 0.85 },
    { id: 109, name: '新对话 (9)', type: 'image', src: '新矢量图/新对话 (9).png', scale: 1.6, anchorY: 0.85 },
    { id: 110, name: '新对话 (10)', type: 'image', src: '新矢量图/新对话 (10).png', scale: 1.6, anchorY: 0.85 },
    { id: 111, name: '新对话 (11)', type: 'image', src: '新矢量图/新对话 (11).png', scale: 1.6, anchorY: 0.85 },
    { id: 112, name: '新对话 (12)', type: 'image', src: '新矢量图/新对话 (12).png', scale: 1.6, anchorY: 0.85 },
    { id: 113, name: '新对话 (13)', type: 'image', src: '新矢量图/新对话 (13).png', scale: 1.6, anchorY: 0.85 },
    { id: 114, name: '新对话 (14)', type: 'image', src: '新矢量图/新对话 (14).png', scale: 1.6, anchorY: 0.85 }
  ]), []);

  const processedDefaultOptions = defaultHatOptions;

  React.useEffect(() => {
    const allOptions = processedDefaultOptions;
    if (!allOptions.length) return;

    const exists = allOptions.some(o => o.id === currentHatType);
    if (!exists) {
      const nextId = allOptions[0].id;
      setCurrentHatType(nextId);
      setHats(prev => prev.map(h => ({ ...h, hatId: nextId })));
    }
  }, [processedDefaultOptions]);

  const hatOptions = [...processedDefaultOptions, ...customOptions];

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Backspace') return;
      if (!selectedHatId) return;

      const target = e.target;
      const tagName = target?.tagName ? String(target.tagName).toLowerCase() : '';
      if (tagName === 'input' || tagName === 'textarea' || target?.isContentEditable) return;

      e.preventDefault();
      setHats(prev => prev.filter(h => h.id !== selectedHatId));
      setSelectedHatId(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedHatId]);

  React.useEffect(() => {
    // Initialize Face API models
    const loadModels = async () => {
        try {
            await window.FaceDetection.loadModels();
            setModelLoaded(true);
            console.log("Models loaded");
        } catch (e) {
            console.error("Failed to load models", e);
        }
    };
    loadModels();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            setImage(img);
            setHats([]); // Reset hats on new image
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHatTypeSelect = (typeId) => {
    setCurrentHatType(typeId);
    if (selectedHatId) {
      setHats(prevHats => prevHats.map(h => h.id === selectedHatId ? { ...h, hatId: typeId } : h));
    }
  };

  const handleCustomHatUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
              const newOption = {
                  id: Date.now(), // Unique ID for option
                  name: '自定义',
                  type: 'image',
                  src: event.target.result,
                  imgElement: img, // Store preloaded element
                  scale: 1.5,
                  anchorY: 0.5
              };
              setCustomOptions(prev => [...prev, newOption]);
              setCurrentHatType(newOption.id);
          };
          img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const autoAddHats = async () => {
    if (!image || !modelLoaded) return;
    setIsDetecting(true);
    
    try {
        const faces = await window.FaceDetection.detectFaces(image);
        
        if (faces.length === 0) {
            alert("未检测到人脸，请手动添加帽子试试！");
            setIsDetecting(false);
            return;
        }

        const newHats = faces.map(face => {
             // Calculate position based on landmarks
             // Face detection returns box. The hat should sit on top of the box.
             // Refined calculation for "Forehead"
             // Note: When using detectAllFaces without landmarks, the face object IS the detection
             const box = face.box ? face.box : face.detection.box;
             
             // Let's use landmarks if available for rotation, otherwise just box
             // Simple Box approach first
             
             // Center x
             const centerX = box.x + box.width / 2;
             // Top y (forehead area)
             const topY = box.y; 
             
             // Scale hat relative to face width
             const hatConfig = hatOptions.find(o => o.id === currentHatType) || hatOptions[0];
             const hatWidth = box.width * (hatConfig?.scale || 1.6);
             
             return {
                 id: Date.now() + Math.random(),
                 x: centerX,
                 y: topY + hatWidth * (0.5 - (hatConfig?.anchorY || 0.85)),
                 width: hatWidth,
                 height: hatWidth, 
                 rotation: 0,
                 flipped: false,
                 hatId: currentHatType
             };
        });
        
        setHats(prev => [...prev, ...newHats]);
        if (newHats.length > 0) setSelectedHatId(newHats[0].id);

    } catch (error) {
        console.error("Detection failed", error);
        alert("识别失败，请手动尝试");
    } finally {
        setIsDetecting(false);
    }
  };

  // Helper for aspect ratio (approximation)
  const imgAspectRatio = (src) => 1; 

  const addManualHat = () => {
    const newHat = {
      id: Date.now(),
      x: image ? image.width / 2 : 150,
      y: image ? image.height / 3 : 100,
      width: 200,
      height: 200,
      rotation: 0,
      flipped: false,
      hatId: currentHatType
    };
    setHats([...hats, newHat]);
    setSelectedHatId(newHat.id);
  };

  const toggleHatFlip = () => {
      if (selectedHatId) {
          const hat = hats.find(h => h.id === selectedHatId);
          if (hat) {
              updateHat(selectedHatId, { flipped: !hat.flipped });
          }
      }
  };

  const updateHat = (id, newProps) => {
    setHats(hats.map(h => h.id === id ? { ...h, ...newProps } : h));
  };

  const deleteHat = (id) => {
    setHats(hats.filter(h => h.id !== id));
    if (selectedHatId === id) setSelectedHatId(null);
  };

  return (
    <div className="min-h-screen pb-12" data-name="app" data-file="app.js">
      <Header />
      
      <main className="container mx-auto px-4 mt-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Editor Area */}
          <div className="flex flex-col h-full">
            <div className="card min-h-[600px] flex-1 flex items-center justify-center bg-slate-50 relative overflow-hidden p-0">
              {!image ? (
                <div className="text-center p-10 border-4 border-dashed border-gray-300 rounded-2xl bg-white/50 m-8 w-full h-96 flex flex-col items-center justify-center">
                    <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
                        <div className="icon-image-plus text-5xl text-[var(--primary-color)]"></div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-700 mb-3">上传你的照片</h3>
                    <p className="text-gray-500 mb-8 text-lg">一键识别，智能佩戴，支持 JPG/PNG</p>
                    <label className="btn-primary cursor-pointer text-lg px-8 py-4">
                        <span>选择文件</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                </div>
              ) : (
                <EditorCanvas 
                  image={image}
                  hats={hats}
                  hatOptions={hatOptions}
                  showSnow={showSnow}
                  selectedHatId={selectedHatId}
                  onSelectHat={(id) => {
                      setSelectedHatId(id);
                      if (id) {
                          const hat = hats.find(h => h.id === id);
                          if (hat) setCurrentHatType(hat.hatId);
                      }
                  }}
                  onUpdateHat={updateHat}
                  ref={canvasRef}
                />
              )}
            </div>
            
            {image && (
              <div className="mt-auto pt-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 text-center">
                  <label className="btn-outline cursor-pointer text-sm py-2 px-4 hover:bg-red-50">
                    <div className="icon-rotate-ccw text-lg"></div>
                    <span>重选图片</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <p className="text-gray-400 text-sm leading-relaxed break-words">
                    <span className="font-bold text-[var(--primary-color)]">Tip:</span> 选中素材后，拖拽调整位置，拖拽蓝点缩放，按住旋转手柄可旋转；按 <span className="font-bold text-[var(--primary-color)]">Backspace</span> 可删除
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Controls Area */}
          <div className="flex flex-col h-full">
             {image && (
                <>
                  <HatSelector 
                      options={hatOptions} 
                      selectedId={currentHatType} 
                      onSelect={handleHatTypeSelect} 
                      onUpload={handleCustomHatUpload}
                  />

                  <div className="mt-auto pt-6">
                    <Controls 
                        onAddHat={addManualHat}
                        onAutoHat={autoAddHats}
                        isDetecting={isDetecting}
                        modelLoaded={modelLoaded}
                        showSnow={showSnow}
                        toggleSnow={() => setShowSnow(!showSnow)}
                        selectedHatId={selectedHatId}
                        onFlipHat={toggleHatFlip}
                        onDeleteHat={deleteHat}
                        onDownload={() => canvasRef.current?.download()}
                    />
                  </div>
                </>
             )}
             
             {!image && (
                 <div className="card bg-blue-50 border-blue-200">
                    <h3 className="font-bold text-blue-800 flex items-center gap-2 mb-3">
                        <div className="icon-sparkles text-xl"></div>
                        全新升级
                    </h3>
                    <ul className="text-sm text-blue-900 space-y-2">
                        <li className="flex items-center gap-2"><div className="icon-scan-face text-blue-500"></div> 智能人脸识别自动戴帽</li>
                        <li className="flex items-center gap-2"><div className="icon-palette text-blue-500"></div> 多款精美圣诞素材</li>
                        <li className="flex items-center gap-2"><div className="icon-wind text-blue-500"></div> 动态飘雪氛围特效</li>
                    </ul>
                 </div>
             )}
          </div>

        </div>
      </main>

      <footer className="mt-20 text-center text-gray-400 text-sm pb-8">
        <p>© 2025 圣诞照片魔法工坊 | Powered by Trickle & Face API</p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
