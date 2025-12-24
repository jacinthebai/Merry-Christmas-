function Controls({ onAddHat, onAutoHat, isDetecting, modelLoaded, showSnow, toggleSnow, selectedHatId, onFlipHat, onDeleteHat, onDownload }) {
    return (
        <div className="card space-y-5" data-name="controls" data-file="components/Controls.js">
            <div>
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="icon-wand-sparkles text-[var(--primary-color)]"></div>
                    操作面板
                </h3>
                
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <button 
                        onClick={onAutoHat}
                        disabled={!modelLoaded || isDetecting}
                        className={`col-span-2 btn-primary ${!modelLoaded ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isDetecting ? (
                             <div className="flex items-center gap-2">
                                <div className="icon-loader animate-spin"></div>
                                <span>识别中...</span>
                             </div>
                        ) : (
                             <div className="flex items-center gap-2">
                                <div className="icon-scan-face text-lg"></div>
                                <span>一键自动戴帽</span>
                             </div>
                        )}
                    </button>
                    
                    <button 
                        onClick={onAddHat}
                        className="bg-white border-2 border-red-100 text-red-600 hover:bg-red-50 font-bold py-3 rounded-xl flex flex-col items-center gap-1 transition-all"
                    >
                        <div className="icon-plus text-xl"></div>
                        <span className="text-xs">手动添加</span>
                    </button>
                    
                    <button 
                        onClick={toggleSnow}
                        className={`${showSnow ? 'bg-blue-500 text-white' : 'bg-white border-2 border-blue-100 text-blue-500'} font-bold py-3 rounded-xl flex flex-col items-center gap-1 transition-all`}
                    >
                        <div className={`icon-snowflake ${showSnow ? 'animate-spin' : ''}`}></div>
                        <span className="text-xs">{showSnow ? '停止下雪' : '下雪特效'}</span>
                    </button>
                </div>
            </div>

            {selectedHatId && (
                <div className="border-t border-gray-100 pt-4 animate-fade-in">
                     <h4 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center justify-between">
                        当前选中
                        <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500">可拖拽 / 旋转 / 缩放</span>
                     </h4>
                     <div className="grid grid-cols-2 gap-2 mb-2">
                         <button 
                            onClick={onFlipHat}
                            className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                         >
                            <div className="icon-flip-horizontal"></div>
                            左右翻转
                         </button>
                         <button 
                            onClick={() => onDeleteHat(selectedHatId)}
                            className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                         >
                            <div className="icon-trash-2"></div>
                            删除
                         </button>
                     </div>
                </div>
            )}

            <div className="border-t border-gray-100 pt-4">
                <button 
                    onClick={onDownload}
                    className="w-full btn-secondary text-lg shadow-green-200"
                >
                    <div className="icon-download"></div>
                    保存高清美照
                </button>
            </div>
        </div>
    );
}