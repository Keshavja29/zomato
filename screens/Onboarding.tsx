import React, { useState } from 'react';

interface Slide {
  image: string;
  title: React.ReactNode;
  desc: string;
}

const slides: Slide[] = [
  {
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1381&auto=format&fit=crop',
    title: <>Discover Food <br/><span className="text-primary">Through Reels</span></>,
    desc: 'Craving something? Watch short videos of local eats and get them delivered hot.'
  },
  {
    image: 'https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=1381&auto=format&fit=crop',
    title: <>Upload <span className="text-primary">&</span> Grow</>,
    desc: 'Turn your food passion into profit. Creators get paid every time a user bites.'
  },
  {
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1381&auto=format&fit=crop',
    title: <>Instant <br/><span className="text-primary">Tap-to-Order</span></>,
    desc: 'See something delicious? Just tap once to order directly from the video. No menus, no waiting.'
  }
];

export const OnboardingScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="relative h-full w-full bg-[#0F0F0F] text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === current ? 'opacity-100' : 'opacity-0'}`}
          >
             <img src={slide.image} alt="" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-[#0F0F0F]"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end px-6 pb-12 pt-20">
        <div className="flex-1 flex flex-col justify-end mb-10 space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] drop-shadow-sm">
                {slides[current].title}
            </h1>
            <p className="text-lg text-gray-200 font-medium leading-relaxed max-w-xs opacity-90">
                {slides[current].desc}
            </p>
        </div>

        {/* Controls */}
        <div className="w-full flex flex-col items-center gap-8">
            <div className="flex items-center space-x-3">
                {slides.map((_, idx) => (
                    <div key={idx} className={`h-2.5 rounded-full transition-all duration-300 ${current === idx ? 'w-8 bg-primary shadow-lg shadow-primary/50' : 'w-2.5 bg-white/30'}`} />
                ))}
            </div>

            <button 
                onClick={handleNext}
                className="w-full max-w-sm group relative"
            >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-[#FFB347] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                <div className="relative bg-gradient-to-r from-primary to-[#FFB347] h-14 w-full rounded-full flex items-center justify-center font-bold text-lg tracking-wide shadow-xl active:scale-[0.98] transition-transform duration-150">
                    {current === slides.length - 1 ? 'Get Started' : 'Next'}
                    <span className="material-icons-round ml-2 text-xl">arrow_forward</span>
                </div>
            </button>
            
            <button onClick={onFinish} className="text-sm font-medium text-white/50 hover:text-white transition-colors pb-4">
                Skip
            </button>
        </div>
      </div>
    </div>
  );
};