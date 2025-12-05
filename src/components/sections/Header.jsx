import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleTheme = () => setIsDark(!isDark);

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <nav className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="w-8 h-1 bg-primary rounded"></span>
              <span className="w-8 h-1 bg-primary rounded mt-1"></span>
            </div>
            <span className="text-xl lg:text-2xl font-bold">SNAPPY TALES</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a 
              href="#home" 
              onClick={(e) => scrollToSection(e, 'home')}
              className="text-gray-700 hover:text-black font-medium transition bg-primary/20 px-4 py-2 rounded-full"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Our Story
            </a>
            <div className="relative group">
              <button className="text-gray-700 hover:text-black font-medium transition flex items-center gap-1">
                Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Contact Us
            </a>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 transition hidden md:block"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Book A Call Button */}
            
            <a  href="#newsletter"
              onClick={(e) => scrollToSection(e, 'newsletter')}
              className="bg-primary hover:bg-primary/90 text-black font-bold px-6 py-2.5 rounded-full transition shadow-md hover:shadow-lg hidden md:block"
            >
              Book A Call
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              
             <a   href="#home"
                onClick={(e) => scrollToSection(e, 'home')}
                className="text-gray-700 hover:text-black font-medium transition bg-primary/20 px-4 py-2 rounded-full"
              >
                Home
              </a>
              
             <a   href="#about"
                onClick={(e) => scrollToSection(e, 'about')}
                className="text-gray-700 hover:text-black font-medium transition px-4 py-2"
              >
                Our Story
              </a>
              
             <a   href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="text-gray-700 hover:text-black font-medium transition px-4 py-2"
              >
                Services
              </a>
              
             <a   href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="text-gray-700 hover:text-black font-medium transition px-4 py-2"
              >
                Contact Us
              </a>
              
             <a   href="#newsletter"
                onClick={(e) => scrollToSection(e, 'newsletter')}
                className="bg-primary hover:bg-primary/90 text-black font-bold px-6 py-2.5 rounded-full transition text-center"
              >
                Book A Call
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;