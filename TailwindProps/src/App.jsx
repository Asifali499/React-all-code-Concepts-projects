import { useState, useRef } from "react";
import Card from "./components/card.jsx";

export default function App() {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);

  const handleMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();

    let x;

    if (e.touches) {
      x = e.touches[0].clientX - rect.left;
    } else {
      x = e.clientX - rect.left;
    }

    const percentage = (x / rect.width) * 100;

    setPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <>
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div
          ref={containerRef}
          onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
          onTouchMove={handleMove}
          className="relative w-[1000px] h-[600px] overflow-hidden rounded-3xl border border-cyan-500 shadow-[0_0_40px_rgba(0,200,255,0.3)] select-none"
        >
          {/* LIGHT MODE */}
          <div className="absolute inset-0 bg-white">
            <div className="p-10">
              <h1 className="text-5xl font-bold mb-8 text-gray-900">
                Light Mode
              </h1>

              <div className="bg-gray-100 rounded-3xl p-8 shadow-lg">
                <p className="text-gray-500 uppercase tracking-widest mb-3">
                  Balance
                </p>

                <h2 className="text-5xl font-bold text-gray-900">
                  ₹2,50,000
                </h2>

                <div className="flex gap-4 mt-8">
                  <button className="px-8 py-4 rounded-xl bg-black text-white">
                    Send
                  </button>

                  <button className="px-8 py-4 rounded-xl bg-gray-300">
                    Request
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* DARK MODE */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${position}%` }}
          >
            <div className="w-[1000px] h-full bg-slate-900">
              <div className="p-10">
                <h1 className="text-5xl font-bold mb-8 text-white">
                  Dark Mode
                </h1>

                <div className="bg-slate-800 rounded-3xl p-8 shadow-lg">
                  <p className="text-slate-400 uppercase tracking-widest mb-3">
                    Balance
                  </p>

                  <h2 className="text-5xl font-bold text-white">
                    ₹2,50,000
                  </h2>

                  <div className="flex gap-4 mt-8">
                    <button className="px-8 py-4 rounded-xl bg-cyan-500 text-white">
                      Send
                    </button>

                    <button className="px-8 py-4 rounded-xl bg-slate-700 text-white">
                      Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DRAG LINE */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-cyan-400"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2">
              <div
                className="w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold cursor-ew-resize shadow-[0_0_30px_rgba(0,255,255,0.8)]"
                onMouseDown={(e) => handleMove(e)}
                onTouchStart={(e) => handleMove(e)}
              >
                ↔
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="justify-center margin-10 py-10 bg-slate-950">
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </>
  );
}