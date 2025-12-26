import { Link } from "wouter";
import { Twitter, Facebook, Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-black font-bold">
                PSL
              </div>
              <span className="font-bold text-xl">PSLTVNews</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's #1 Hyperlocal Short News App. Providing real-time updates from your district, mandal, and village.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Media Kit', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Grievance Redressal'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <p className="text-gray-400 text-sm mb-4">
              For any queries related to advertising or support, reach out to us.
            </p>
            <a 
              href="mailto:contact@PSLTVnews.com" 
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <Mail className="w-4 h-4" />
              contact@PSLTVnews.com
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()}PSLTVNews. All rights reserved.
          </p>
          <div className="flex gap-4">
             {/* App Store badges placeholder */}
             <div className="h-8 w-24 bg-white/10 rounded animate-pulse" />
             <div className="h-8 w-24 bg-white/10 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
