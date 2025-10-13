import { useState, useEffect } from "react";
import logo from "@/assets/LOGO-NR-HEADER.jpg";

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 w-full bg-[#00a2c9] py-4 transition-transform duration-300 ease-in-out z-50 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-center items-center">
          <img 
            src={logo}
            alt="Logo" 
            className="h-12"
            draggable="false"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;