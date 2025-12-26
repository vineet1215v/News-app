import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Bell, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "Blog", href: "/blog" },
    { label: "Updates", href: "/updates" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-black/90 backdrop-blur-md border-white/10 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-black font-black text-xl group-hover:scale-105 transition-transform">
            PSL
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            TV
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-xs font-medium">
            <Globe className="w-3.5 h-3.5" />
            <span>English</span>
          </button>
          <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full animate-pulse" />
          </button>
          <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-primary transition-colors px-3 py-2">
            Login
          </Link>
          <Link href="/register" className="bg-primary text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-primary/90 hover:scale-105 transition-all">
            Register
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black border-b border-white/10 p-4 md:hidden animate-in slide-in-from-top-5">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                className="text-lg font-medium text-gray-300 hover:text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <hr className="border-white/10 my-2" />
            <div className="flex flex-col gap-2">
              <Link href="/login" className="w-full text-center text-gray-300 hover:text-primary py-2 font-medium transition-colors">
                Login
              </Link>
              <Link href="/register" className="w-full bg-primary text-black py-3 rounded-lg font-bold text-center">
                Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
