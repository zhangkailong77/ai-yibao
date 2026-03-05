import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TRACKS_DATA } from '../constants';
import TitleDecoration from './TitleDecoration';

const HOVER_IMAGE_BY_TRACK_ID: Record<string, string> = {
  '01': '/设计/基于CT的肺癌检测/1-2.png',
  '02': '/设计/基于胸部X光的多种疾病智能检测/2-2.png',
  '03': '/设计/基于CTA的颅内动脉瘤精准检测/3-2.png',
  '04': '/设计/基于CT的肾癌智能检测/4-2.jpg',
  '05': '/设计/基于MRI的脑胶质瘤识别检测/5-2.png',
  '06': '/设计/基于乳腺钼靶的乳腺癌智能检测/6-2.png',
  '07': '/设计/基于MRI的前列腺病变智能检测/7-2.png',
  '08': '/设计/基于超声的甲状腺癌智能检测/8-2.png',
};

export default function Tracks() {
  const { t } = useTranslation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const ENROLLED_LEVELS = ['<100', '100+', '200+', '300+', '400+', '500+', '600+', '700+'];

  const tracksData = TRACKS_DATA.map((track, index) => {
    const key = `tracks.track${String(index + 1).padStart(2, '0')}`;
    return {
      ...track,
      title: t(`${key}.title`),
      description: t(`${key}.desc`),
    };
  });

  return (
    <section id="tracks" className="max-w-[1600px] mx-auto py-24 px-8 relative z-10 scroll-mt-24">
      <div className="mb-16 text-center relative">
        <div className="flex justify-center items-center gap-4 mb-4">
          <TitleDecoration className="hidden md:block" />
          <h2 className="font-harmony-black text-4xl font-bold text-slate-900">{t('tracks.title')}</h2>
          <TitleDecoration flip className="hidden md:block" />
        </div>
        <p className="text-[#3599CC] font-medium tracking-widest uppercase text-sm">{t('tracks.subtitle')}</p>
        <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
      </div>

      <div className="flex items-center w-full h-[40vh] min-h-[330px] max-h-[540px] gap-5 overflow-visible px-1 py-6">
        {tracksData.map((track, index) => {
          const isHovered = hoveredIndex === index;
          const hasActiveHover = hoveredIndex !== null;
          const showEnrolled = !hasActiveHover || isHovered;
          const hoverImage = HOVER_IMAGE_BY_TRACK_ID[track.id];
          const trackIndexTextClass = hasActiveHover
            ? (isHovered ? 'text-xl md:text-2xl' : 'text-base md:text-lg')
            : 'text-2xl md:text-3xl';
          const showTrackSubtitle = !hasActiveHover;

          return (
            <div
              key={track.id}
              className={`relative h-full group cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-visible rounded-2xl ${index % 2 === 0 ? 'animate-track-float-high' : 'animate-track-float-low'}`}
              style={{
                flex: isHovered ? 8 : 1,
                boxShadow: '0 6px 22px 0 rgba(53,153,204,0.14), 0 8px 14px rgba(0,0,0,0.18)',
                animationDelay: `${index * 0.4}s`,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="relative w-full h-full overflow-hidden rounded-2xl"
              >
                <img
                  src={track.image}
                  alt={track.title}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover object-center origin-center transition-all duration-700 ease-out ${isHovered ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}
                />
                {hoverImage && (
                  <img
                    src={hoverImage}
                    alt={`${track.title}-hover`}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover object-center origin-center transition-all duration-700 ease-out ${isHovered ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}`}
                  />
                )}

                {/* Track index + Name + short blue underline */}
                <div className="absolute top-3 left-4 z-30 flex flex-col items-start pointer-events-none pr-2 max-w-[95%]">
                  <div className="flex flex-col items-start">
                    <span className={`text-[#3599CC] font-black tracking-wider drop-shadow-md leading-none whitespace-nowrap ${trackIndexTextClass}`}>
                      赛道{['一', '二', '三', '四', '五', '六', '七', '八'][index]}
                    </span>
                    <span className="mt-1 h-[2px] w-6 rounded-full bg-[#3599CC]"></span>
                  </div>
                  <h4 className={`mt-2 text-[#3599CC] font-bold text-sm md:text-[17px] leading-tight line-clamp-2 transition-all duration-500 ${showTrackSubtitle ? 'opacity-80 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                    {track.title}
                  </h4>
                </div>

                {/* Dynamic surface decoration */}
                <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                  <div
                    className="absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-track-sheen"
                    style={{ animationDelay: `${index * 0.7}s` }}
                  ></div>
                  <div
                    className="absolute right-5 top-6 h-14 w-14 rounded-full bg-[#3599CC]/22 blur-xl animate-track-orb"
                    style={{ animationDelay: `${index * 0.45}s` }}
                  ></div>
                </div>

                {/* Enrolled count */}
                <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none transition-all duration-300 ${showEnrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                  <div className="px-3 py-1 rounded-full bg-[#3599CC]/88 border border-[#3599CC]/45 backdrop-blur-sm text-white text-[11px] md:text-[18px] font-semibold tracking-wide shadow-[0_4px_12px_rgba(53,153,204,0.35)] whitespace-nowrap">
                    已报名 {ENROLLED_LEVELS[index % ENROLLED_LEVELS.length]}
                  </div>
                </div>

                {/* Hover mask from bottom to top */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-white/85 via-white/35 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                ></div>

                {/* Hover text (default hidden) */}
                <div
                  className={`absolute inset-x-0 bottom-10 md:bottom-12 p-4 md:p-5 z-20 pointer-events-none transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <h3 className="font-dingding text-[#3599CC] text-3xl md:text-4xl leading-tight line-clamp-2">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-black/85 text-base md:text-lg font-light leading-relaxed line-clamp-2">
                    {track.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
