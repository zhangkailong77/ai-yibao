import React, { useState } from 'react';
import { TRACKS_DATA } from '../constants';
import TitleDecoration from './TitleDecoration';

export default function Tracks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="tracks" className="max-w-[1600px] mx-auto py-24 px-8 relative z-10 scroll-mt-24">
      {/* 标题区域 - 匹配赛事亮点样式 */}
      <div className="mb-16 text-center relative">
        <div className="flex justify-center items-center gap-4 mb-4">
          <TitleDecoration className="hidden md:block" />
          <h2 className="font-serif text-4xl font-bold text-slate-900">赛道设置</h2>
          <TitleDecoration flip className="hidden md:block" />
        </div>
        <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">COMPETITION TRACKS</p>
        <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
      </div>

      <div className="flex w-full h-[60vh] min-h-[500px] max-h-[800px] overflow-hidden shadow-2xl bg-slate-900 rounded-3xl border border-slate-200">
        {TRACKS_DATA.map((track, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={track.id}
              className="relative group cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden border-r border-white/10 last:border-r-0"
              style={{
                flex: isHovered ? 8 : 1,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <img
                src={track.image}
                alt={track.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-100"
              />

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-700
                    ${isHovered
                    ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100'
                    : 'opacity-0'}`}
              />

              {/* Number indicator */}
              <div
                className={`absolute top-6 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 font-mono text-3xl font-black transition-colors duration-500 z-10 drop-shadow-lg
                    ${isHovered ? 'text-blue-400' : 'text-white'}`}
              >
                赛道 0{index + 1}
              </div>

              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 z-20 pointer-events-none">

                {/* Vertical text when collapsed */}
                <div
                  className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-500 whitespace-nowrap origin-bottom flex items-center gap-4
                      ${isHovered ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg) translateX(50%)' }}
                >
                  {/* <h3 className="text-white font-bold text-xl md:text-2xl tracking-[0.2em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {track.title}
                  </h3> */}
                </div>

                {/* Horizontal text when expanded */}
                <div
                  className={`transition-all duration-700 w-full max-w-3xl
                    ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                >
                  <h2 className="text-white font-black text-4xl md:text-5xl lg:text-5xl mb-6 tracking-tight uppercase italic whitespace-nowrap">
                    {track.title}
                  </h2>
                  <p className="text-neutral-300 text-base md:text-lg lg:text-2xl line-clamp-3 w-full font-medium leading-relaxed">
                    {track.description}
                  </p>

                  <div
                    className={`mt-10 transition-all duration-700 delay-100
                      ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  >
                    <button className="pointer-events-auto px-10 py-4 bg-blue-600 text-white font-black rounded-full text-sm md:text-base uppercase tracking-widest hover:bg-white hover:text-blue-600 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]">
                      查看赛题详情
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
