import './Header.css';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Global Network', href: '#global' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className='header'>
      <h2 className = 'logo'>
        NEON <Globe size={22}/>
      </h2>

      <button
       className='menu-btn'
       onClick={() => setIsOpen(!isOpen)}
       aria-label="Toggle navigation"
          >
            {isOpen ? <X /> : <Menu /> }
          </button>

      <nav className={`nav-links ${isOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.name} 
          href={link.href}
          onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;