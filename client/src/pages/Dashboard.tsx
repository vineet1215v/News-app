import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, X, User, Menu, MessageCircle, Heart, Bookmark, Send, ChevronLeft, ChevronRight, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const categories = [
  "Politics", "Technology", "Sports", "Entertainment",
  "Business", "Health", "Science", "World"
];

const sampleNews = [
  {
    id: 1,
    title: "Breaking: Major Tech Announcement Shakes Markets",
    content: "World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reductionWorld leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
    credibility: 92,
    fakeProbability: 8,
    originality: 88,
    reactions: 1247,
    saved: false
  },
  {
    id: 2,
    title: "Climate Summit Reaches Historic Agreement",
    content: "World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reductionWorld leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction.World leaders have agreed on unprecedented measures to combat climate change, setting ambitious targets for carbon reduction..",
    image: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=400&h=250&fit=crop",
    credibility: 95,
    fakeProbability: 5,
    originality: 91,
    reactions: 2156,
    saved: true
  }
];

const breakingNews = [
  { id: 1, title: "Stock Market Hits Record High", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=100&h=60&fit=crop" },
  { id: 2, title: "New COVID Variant Detected", image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=60&fit=crop" },
  { id: 3, title: "Space Mission Successfully Launched", image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=100&h=60&fit=crop" }
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTags, setSearchTags] = useState<string[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);


  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [setLocation]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && !searchTags.includes(searchQuery.trim())) {
      setSearchTags([...searchTags, searchQuery.trim()]);
      setSearchQuery("");
    }
  };

  const removeTag = (tag: string) => {
    setSearchTags(searchTags.filter(t => t !== tag));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      {/* Sidebar */}
      <motion.div
        initial={{ left: sidebarOpen ? 0 : -280 }}
        animate={{ left: sidebarOpen ? 0 : -280 }}
        className="fixed top-16 h-full w-70 bg-white border-r border-gray-200 shadow-lg z-10 transition-all duration-300"
      >
        <div className="p-4 border-b border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full justify-start text-gray-700 hover:bg-blue-50 hover:text-blue-700"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4 mr-2" /> : <Menu className="w-4 h-4 mr-2" />}
            {sidebarOpen && "Categories"}
          </Button>
        </div>

        <div className="p-4">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-2"
            >
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-700 hover:bg-blue-50 hover:text-blue-700"
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className={`relative transition-all duration-300 pt-16 ${sidebarOpen ? 'ml-70' : 'ml-0'}`}>
        {/* Header */}
        <div className={`fixed top-0 ${sidebarOpen ? 'left-70' : 'left-0'} right-0 z-20 bg-white border-b border-gray-200 shadow-sm p-4`}>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-700 hover:bg-blue-50 hover:text-blue-700"
            >
              <Menu className="w-4 h-4" />
            </Button>
            <form onSubmit={handleSearch} className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news..."
                className="bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 pl-10 pr-4 rounded-lg"
              />
            </form>

            <div className="flex items-center gap-2">
              {searchTags.map(tag => (
                <Badge key={tag} variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200 flex items-center gap-1 rounded-full">
                  {tag}
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-red-500"
                    onClick={() => removeTag(tag)}
                  />
                </Badge>
              ))}
            </div>

            <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-blue-50 hover:text-blue-700">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main News */}
            <div className="lg:col-span-2">
              <motion.div
                key={sampleNews[currentNewsIndex].id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Headline */}
                <h1 className="text-3xl font-bold mb-6 text-gray-900">{sampleNews[currentNewsIndex].title}</h1>

                {/* News Content */}
                <Card className="overflow-hidden bg-white border border-gray-200 shadow-sm mb-6 relative rounded-xl">
                  <CardContent className="p-6">
                    {/* Navigation Arrows */}
                    <Button
                      variant="ghost"
                      onClick={() => setCurrentNewsIndex(Math.max(0, currentNewsIndex - 1))}
                      disabled={currentNewsIndex === 0}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-gray-700 shadow-md disabled:opacity-50 z-10"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>

                    <Button
                      variant="ghost"
                      onClick={() => setCurrentNewsIndex(Math.min(sampleNews.length - 1, currentNewsIndex + 1))}
                      disabled={currentNewsIndex === sampleNews.length - 1}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-gray-700 shadow-md disabled:opacity-50 z-10"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>

                    <img
                      src={sampleNews[currentNewsIndex].image}
                      alt={sampleNews[currentNewsIndex].title}
                      className="float-left w-1/2 aspect-[4/3] object-cover mr-4 mb-2 rounded-lg" />
                    <p className="text-gray-600 text-base leading-relaxed">{sampleNews[currentNewsIndex].content}</p>

                    {/* Actions and Scores inside the card */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-6 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-blue-50 hover:text-blue-700">
                          <Heart className="w-4 h-4 mr-1" />
                          {sampleNews[currentNewsIndex].reactions}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-blue-50 hover:text-blue-700">
                          <Bookmark className={`w-4 h-4 mr-1 ${sampleNews[currentNewsIndex].saved ? 'fill-current' : ''}`} />
                          Save
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-blue-50 hover:text-blue-700">
                          <Send className="w-4 h-4 mr-1" />
                          Send
                        </Button>
                      </div>

                      <div className="flex gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-bold text-green-600">{sampleNews[currentNewsIndex].credibility}%</div>
                          <div className="text-gray-500">Credibility</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-yellow-600">{sampleNews[currentNewsIndex].fakeProbability}%</div>
                          <div className="text-gray-500">Fake Prob.</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-blue-600">{sampleNews[currentNewsIndex].originality}%</div>
                          <div className="text-gray-500">Originality</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Breaking News */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-gray-900">Breaking News</h3>
              {breakingNews.map((news, index) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl shadow-sm"
                >
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-16 h-12 object-cover rounded-lg"
                  />
                  <p className="text-sm font-medium flex-1 text-gray-700">{news.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chatbot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6"
      >
        <Button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Chat Modal */}
      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-20 right-6 w-80 h-96 bg-white border border-gray-200 shadow-lg rounded-xl"
        >
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-bold text-gray-900">News Assistant</h3>
          </div>
          <div className="p-4 h-64 overflow-y-auto">
            <div className="text-sm text-gray-600">
              Hello! I'm your news assistant. How can I help you today?
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <Input placeholder="Type your message..." className="bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 rounded-lg" />
          </div>
        </motion.div>
      )}
    </div>
  );
}
