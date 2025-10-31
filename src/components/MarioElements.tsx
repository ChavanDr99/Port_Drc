interface MarioElementsProps {
  backgroundOffset?: number;
}

export const MarioElements = ({ backgroundOffset = 0 }: MarioElementsProps) => {
  return (
    <div 
      className="absolute inset-0 transition-transform duration-100"
      style={{ transform: `translateX(-${backgroundOffset}px)` }}
    >
      {/* Decorative Mario-themed elements scattered on the track */}
      
      {/* Question Blocks */}
      <div className="absolute bottom-36 left-[300px] w-12 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 border-4 border-yellow-700 rounded-sm animate-float shadow-lg">
        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-yellow-900">?</div>
      </div>
      
      <div className="absolute bottom-44 left-[500px] w-12 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 border-4 border-yellow-700 rounded-sm animate-float shadow-lg" style={{ animationDelay: "0.5s" }}>
        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-yellow-900">?</div>
      </div>

      <div className="absolute bottom-36 left-[900px] w-12 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 border-4 border-yellow-700 rounded-sm animate-float shadow-lg" style={{ animationDelay: "1s" }}>
        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-yellow-900">?</div>
      </div>

      <div className="absolute bottom-44 left-[1300px] w-12 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 border-4 border-yellow-700 rounded-sm animate-float shadow-lg" style={{ animationDelay: "1.5s" }}>
        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-yellow-900">?</div>
      </div>

      {/* Coins */}
      <div className="absolute bottom-52 left-[350px] w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full border-2 border-yellow-600 animate-spin-slow shadow-lg">
        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-yellow-800">★</div>
      </div>

      <div className="absolute bottom-48 left-[600px] w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full border-2 border-yellow-600 animate-spin-slow shadow-lg" style={{ animationDelay: "0.3s" }}>
        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-yellow-800">★</div>
      </div>

      <div className="absolute bottom-52 left-[1000px] w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full border-2 border-yellow-600 animate-spin-slow shadow-lg" style={{ animationDelay: "0.6s" }}>
        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-yellow-800">★</div>
      </div>

      <div className="absolute bottom-48 left-[1400px] w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full border-2 border-yellow-600 animate-spin-slow shadow-lg" style={{ animationDelay: "0.9s" }}>
        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-yellow-800">★</div>
      </div>

      {/* Pipes */}
      <div className="absolute bottom-24 left-[700px] flex flex-col items-center">
        <div className="w-20 h-8 bg-gradient-to-b from-green-500 to-green-600 border-4 border-green-700 rounded-t-lg shadow-lg"></div>
        <div className="w-16 h-16 bg-gradient-to-b from-green-600 to-green-700 border-4 border-green-800 shadow-lg"></div>
      </div>

      <div className="absolute bottom-24 left-[1200px] flex flex-col items-center">
        <div className="w-20 h-8 bg-gradient-to-b from-green-500 to-green-600 border-4 border-green-700 rounded-t-lg shadow-lg"></div>
        <div className="w-16 h-20 bg-gradient-to-b from-green-600 to-green-700 border-4 border-green-800 shadow-lg"></div>
      </div>

      {/* Brick Blocks */}
      <div className="absolute bottom-40 left-[450px] w-12 h-12 bg-gradient-to-b from-orange-600 to-orange-700 border-4 border-orange-800 rounded-sm shadow-lg">
        <div className="w-full h-full grid grid-cols-2 gap-0.5 p-1">
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
        </div>
      </div>

      <div className="absolute bottom-40 left-[800px] w-12 h-12 bg-gradient-to-b from-orange-600 to-orange-700 border-4 border-orange-800 rounded-sm shadow-lg">
        <div className="w-full h-full grid grid-cols-2 gap-0.5 p-1">
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
        </div>
      </div>

      <div className="absolute bottom-40 left-[1100px] w-12 h-12 bg-gradient-to-b from-orange-600 to-orange-700 border-4 border-orange-800 rounded-sm shadow-lg">
        <div className="w-full h-full grid grid-cols-2 gap-0.5 p-1">
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
          <div className="bg-orange-500 rounded-sm"></div>
        </div>
      </div>

      {/* Mushroom Power-ups */}
      <div className="absolute bottom-32 left-[550px] animate-bounce" style={{ animationDelay: "0.2s" }}>
        <div className="relative">
          <div className="w-10 h-6 bg-gradient-to-b from-red-500 to-red-600 rounded-t-full border-2 border-red-700 shadow-lg"></div>
          <div className="absolute top-1 left-2 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-1 right-2 w-2 h-2 bg-white rounded-full"></div>
          <div className="w-10 h-8 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-b-lg border-2 border-yellow-300 shadow-lg"></div>
        </div>
      </div>

      <div className="absolute bottom-32 left-[1350px] animate-bounce" style={{ animationDelay: "0.7s" }}>
        <div className="relative">
          <div className="w-10 h-6 bg-gradient-to-b from-red-500 to-red-600 rounded-t-full border-2 border-red-700 shadow-lg"></div>
          <div className="absolute top-1 left-2 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-1 right-2 w-2 h-2 bg-white rounded-full"></div>
          <div className="w-10 h-8 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-b-lg border-2 border-yellow-300 shadow-lg"></div>
        </div>
      </div>
    </div>
  );
};