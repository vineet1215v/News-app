import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useState } from 'react';
import { cn } from "@/lib/utils";

// Mockup screens for the phone
const screens = [
  // Abstract news feed
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=400&h=800",
];

export function PhoneCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (emblaApi) {
      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 3000);
      
      emblaApi.on('select', () => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
      });

      return () => clearInterval(interval);
    }
  }, [emblaApi]);

  return (
    <div className="relative w-[280px] md:w-[320px] aspect-[9/19] mx-auto">
      {/* Phone Frame */}
      <div className="absolute inset-0 border-8 border-gray-800 rounded-[3rem] bg-black shadow-2xl z-20 pointer-events-none ring-1 ring-white/10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-30" />
      </div>

      {/* Screen Content */}
      <div className="absolute inset-2 rounded-[2.5rem] overflow-hidden bg-gray-900 z-10">
        <div className="h-full" ref={emblaRef}>
          <div className="flex h-full">
            {screens.map((src, i) => (
              <div className="flex-[0_0_100%] h-full min-w-0 relative" key={i}>
                {/* Overlay gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                
                {/* News Image */}
                <img 
                  src={src} 
                  alt={`Screen ${i + 1}`} 
                  className="w-full h-full object-cover"
                />

                {/* Simulated UI Elements */}
                <div className="absolute bottom-8 left-4 right-4 z-20">
                  <div className="bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded w-fit mb-2">
                    BREAKING NEWS
                  </div>
                  <div className="flex items-start gap-3 mb-2">
                    <img
                      src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=400&h=800"
                      alt="India's tech summit"
                      className="w-12 h-12 rounded object-cover"
                    />
                    <h3 className="text-white font-bold text-lg leading-tight">
                      India's tech summit announces major breakthroughs in AI research
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-xs">
                    <span>2 min read</span>
                    <span>•</span>
                    <span>Just now</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Glow effect behind phone */}
      <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full opacity-50" />
    </div>
  );
}
