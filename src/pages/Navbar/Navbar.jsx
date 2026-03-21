import { Link, NavLink } from "react-router-dom";
import { Github, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                      : "text-gray-600 hover:text-blue-600"
                  }`
                }
      >
        Home
      </NavLink>

      <NavLink
        to="/apps"
        className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                      : "text-gray-600 hover:text-blue-600"
                  }`
                }
      >
        Apps
      </NavLink>

      <NavLink
        to="/installation"
        className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                      : "text-gray-600 hover:text-blue-600"
                  }`
                }
      >
        Installation
      </NavLink>
    </>
  );

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
            </div>
            <span className="text-xl font-bold text-gray-800">AppVibe</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NavLinks}
          </div>

          {/* Contribution Button */}
          <div className="hidden md:block">
            <a
              href="https://github.com/humainislam11" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all"
            >
              <Github size={18} />
              Contribution
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4">
          {NavLinks}
          <a
            href="https://github.com/your-username"
            className="flex items-center justify-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm w-full"
          >
            <Github size={18} />
            Contribution
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;