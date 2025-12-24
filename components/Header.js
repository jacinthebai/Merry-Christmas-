function Header() {
    return (
        <header className="bg-white shadow-sm border-b-4 border-[var(--primary-color)] relative overflow-hidden" data-name="header" data-file="components/Header.js">
            <div className="absolute top-0 left-0 w-full h-2 bg-[repeating-linear-gradient(45deg,#D42426,#D42426_10px,#ffffff_10px,#ffffff_20px)]"></div>
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl animate-bounce">
                        🎅
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                            圣诞<span className="text-[var(--primary-color)]">魔法</span>工坊
                        </h1>
                        <p className="text-xs text-gray-500 font-medium">Christmas Photo Editor</p>
                    </div>
                </div>
                <div className="hidden md:flex gap-4">
                     <div className="flex items-center gap-1 text-[var(--secondary-color)] font-bold bg-green-50 px-3 py-1 rounded-lg">
                        <div className="icon-snowflake text-lg"></div>
                        <span>Winter Vibes</span>
                     </div>
                </div>
            </div>
        </header>
    );
}