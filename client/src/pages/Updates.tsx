import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePosts } from "@/hooks/use-content";
import { motion } from "framer-motion";
import { Bell, ChevronRight } from "lucide-react";

export default function Updates() {
  const { data: updates, isLoading } = usePosts('update');

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-black">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-black">Latest Updates</h1>
              <p className="text-gray-400">Changelog, new features, and announcements.</p>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-6">
               {[1,2,3].map(i => <div key={i} className="h-32 bg-white/5 animate-pulse rounded-xl" />)}
            </div>
          ) : (
            <div className="space-y-6">
              {updates?.map((update, i) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col md:flex-row gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group"
                >
                  <div className="w-full md:w-48 h-32 shrink-0 rounded-lg overflow-hidden">
                    <img 
                      src={update.imageUrl} 
                      alt={update.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold bg-primary/20 text-primary px-2 py-0.5 rounded">
                        {update.date}
                      </span>
                      {update.link && (
                        <a href={update.link} className="text-gray-500 hover:text-white transition-colors">
                           <ChevronRight className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {update.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {update.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
