"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [router.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Product', path: '/product' },
    { name: 'Latest Deal', path: '/latest-deal' },
    { name: 'About', path: '/about' },
    { name: 'Office Location', path: '/office-location' },
    { name: 'Gallery', path: '/gallery' },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <span className={`text-2xl font-bold cursor-pointer transition-colors duration-300 ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}>
                YourLogo
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link key={item.name} href={item.path}>
                  <span className={`relative cursor-pointer font-medium transition-all duration-300 hover:text-blue-500 ${
                    isScrolled 
                      ? router.pathname === item.path ? 'text-blue-600' : 'text-gray-700'
                      : router.pathname === item.path ? 'text-blue-300' : 'text-white'
                  } group`}>
                    {item.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full ${
                      router.pathname === item.path ? 'w-full' : ''
                    }`}></span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors duration-300 ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-gray-100' 
                  : 'text-white hover:bg-white hover:bg-opacity-10'
              } focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white`}
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen 
            ? 'max-h-96 opacity-100 translate-y-0' 
            : 'max-h-0 opacity-0 -translate-y-4'
        } overflow-hidden`}>
          <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 mt-4 rounded-lg ${
            isScrolled ? 'bg-white shadow-lg' : 'bg-black bg-opacity-90 backdrop-blur-sm'
          }`}>
            {navItems.map((item) => (
              <Link key={item.name} href={item.path}>
                <span className={`block px-3 py-2 rounded-md text-base font-medium cursor-pointer transition-all duration-300 hover:bg-blue-500 hover:text-white ${
                  isScrolled
                    ? router.pathname === item.path 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'text-gray-700'
                    : router.pathname === item.path
                    ? 'bg-blue-500 text-white'
                    : 'text-white'
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Background overlay for mobile menu */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;