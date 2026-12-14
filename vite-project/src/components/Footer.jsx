import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-black pt-24 pb-12 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          
          {/* Left: Branding & Tagline */}
          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-6 tracking-tighter">
              Let's create something <br />
              <span className="text-gray-400 italic">remarkable</span> together.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Open for freelance opportunities and full-stack developer collaborations. 
              Based in India, working worldwide.
            </p>
            <a 
              href="mailto:shubham320749@gmail.com" 
              className="inline-flex items-center gap-3 text-lg font-bold group"
            >
              <span className="border-b-2 border-black pb-1 group-hover:pr-4 transition-all duration-300">
                shubham320749@gmail.com
              </span>
              <FaEnvelope className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right: Navigation & Links */}
          <div className="grid grid-cols-2 gap-16">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Explore</h4>
              <ul className="space-y-4">
                <li>
                  <Link to="home" smooth={true} duration={500} className="hover:text-gray-500 cursor-pointer transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="about" smooth={true} duration={500} className="hover:text-gray-500 cursor-pointer transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link to="appleCardsCarouselDemo" smooth={true} duration={500} className="hover:text-gray-500 cursor-pointer transition-colors">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Social</h4>
              <ul className="space-y-4">
                <li>
                  <a href="https://www.linkedin.com/in/shubham-kumar-260a9a279/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-500 transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://github.com/shubhamsamA" target="_blank" rel="noopener noreferrer" className="hover:text-gray-500 transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">© {currentYear} Shubham Kumar</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">
              Built with React • Framer Motion • Three.js
            </p>
          </div>

          {/* Scroll to top */}
          <Link to="home" smooth={true} duration={800} className="group flex items-center gap-3 cursor-pointer">
            <span className="text-xs font-bold uppercase tracking-widest group-hover:pr-2 transition-all">Back to top</span>
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
              <FaArrowUp className="text-xs" />
            </div>
          </Link>
        </div>
      </div>
      
      {/* Dock Spacing */}
      <div className="h-12"></div>
    </footer>
  );
}
