import { motion } from "framer-motion";
import { ArrowRight, Download, CheckCircle, Smartphone, MapPin, Globe2, Share2, Layers } from "lucide-react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PhoneCarousel } from "@/components/PhoneCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { useStats, useFeatures, usePosts } from "@/hooks/use-content";

// Helper for animations
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function Home() {
  const { data: stats } = useStats();
  const { data: features } = useFeatures();
  const { data: posts } = usePosts('blog');

  // Icons map for dynamic feature icons
  const iconMap: Record<string, any> = {
    smartphone: Smartphone,
    'map-pin': MapPin,
    globe: Globe2,
    share: Share2,
    layers: Layers,
    default: CheckCircle
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                #1 Hyperlocal News App
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                INDIA’S #1 <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
                  HYPERLOCAL
                </span> <br/>
                SHORT NEWS APP
              </h1>
              
              <p className="text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Stay updated with real-time news from your village, mandal, and district. 
                Short, crisp, and relevant news in your local language.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button className="flex items-center gap-3 bg-white text-black px-6 py-3.5 rounded-xl font-bold hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 group">
                  <img src="https://cdn-icons-png.flaticon.com/512/888/888857.png" alt="Play Store" className="w-6 h-6" />
                  <div className="text-left leading-none">
                    <div className="text-[10px] font-medium uppercase tracking-wider mb-1">Get it on</div>
                    <div className="text-base group-hover:underline">Google Play</div>
                  </div>
                </button>
                
                <button className="flex items-center gap-3 bg-white/10 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/20 transition-all hover:scale-105 active:scale-95 border border-white/5 group">
                  <img src="https://cdn-icons-png.flaticon.com/512/888/888841.png" alt="App Store" className="w-6 h-6 invert" />
                  <div className="text-left leading-none">
                    <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-1">Download on the</div>
                    <div className="text-base group-hover:underline">App Store</div>
                  </div>
                </button>
              </div>

              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" /> 100% Free
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" /> 8+ Languages
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" /> Verified News
                </div>
              </div>
            </motion.div>

            {/* Right Content - Phone Mockup */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <PhoneCarousel />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats?.map((stat, i) => (
              <motion.div 
                key={stat.id}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="text-center group cursor-default"
              >
                <div className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
            {!stats && Array.from({ length: 4 }).map((_, i) => (
               <div key={i} className="animate-pulse flex flex-col items-center">
                 <div className="h-10 w-24 bg-white/10 rounded mb-2" />
                 <div className="h-4 w-32 bg-white/5 rounded" />
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading 
            title="Why PSLTVNews?" 
            subtitle="The only app you need to stay updated with what's happening around you."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features?.map((feature, i) => {
              const Icon = iconMap[feature.icon] || iconMap.default;
              return (
                <motion.div
                  key={feature.id}
                  {...fadeInUp}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-black transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          {/* Pattern overlay if needed */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-black rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                Read News You Love. <br/>
                <span className="text-white">Without the Noise.</span>
              </h2>
              <p className="text-lg md:text-xl font-medium opacity-80 max-w-md">
                Experience the fastest way to stay updated. Short summaries, verified sources, and zero clutter.
              </p>
              <div className="pt-4">
                <button className="bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3 shadow-2xl shadow-black/20">
                  <Download className="w-5 h-5" />
                  Install Now
                </button>
              </div>
            </div>
            
            <div className="relative">
              {/* Illustration Placeholder */}
               <img 
                 src="https://pixabay.com/get/gc7530e8f20f422960e67f667b122dc90dfb4592753b2e46dbcbcd434cd3e5259d4d160a1e1dea38b5a27662b8a3b867ebb04fe11823ec4c932d52134f1fd4bfd_1280.jpg" 
                 alt="People reading news" 
                 className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 grayscale mix-blend-multiply opacity-80" 
               />
               {/* Decorative elements */}
               <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white rounded-full z-10 flex items-center justify-center shadow-xl">
                 <div className="text-center">
                   <div className="text-2xl font-black">4.8</div>
                   <div className="text-[10px] font-bold uppercase">Rating</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionHeading title="Latest Stories" className="mb-0" />
            <Link href="/blog" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline mb-2">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts?.slice(0, 3).map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col h-full bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span className="bg-white/10 px-2 py-0.5 rounded text-white font-medium">{post.category}</span>
                    <span>{post.date}</span>
                    {post.readTime && <span>• {post.readTime}</span>}
                  </div>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-1">
                    {post.description}
                  </p>
                  <a href={post.link || "#"} className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
