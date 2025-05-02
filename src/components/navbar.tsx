import { useState, useEffect } from "react";

interface NavbarProps {
  setActivePage: (page: string) => void;
}

const Navbar = ({ setActivePage }: NavbarProps) => {
    const [isOpen, setIsOpen] = useState(false);
  
    useEffect(() => {
      if (!isOpen) return;
  
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsOpen(false);
      };
  
      const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.closest("button, nav")) return;
        setIsOpen(false);
      };
  
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
  
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen]);
  
    return (
        <div className="relative z-50 w-full lg:w-auto">
        {/* Burger */}
        <button
          className="flex items-center h-full lg:hidden"
          onClick={() => setIsOpen(prev => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="w-6 h-6 text-cuivre-dore" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-cuivre-dore" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      
        {/* Menu */}
        <nav
          id="mobile-nav"
          className={`
            ${isOpen ? 'flex' : 'hidden'}
            flex-col items-center gap-4 py-4 text-white bg-radial-header
            absolute top-full left-0 right-0
            lg:flex lg:flex-row lg:static lg:bg-transparent lg:py-0
          `}
        >
          <button onClick={() => { setActivePage("accueil"); setIsOpen(false); }} className="subtitle">Accueil</button>
          <button onClick={() => { setActivePage("festival"); setIsOpen(false); }} className="subtitle">Le Festival</button>
          <button onClick={() => { setActivePage("galeries"); setIsOpen(false); }} className="subtitle">Galeries</button>
          <button onClick={() => { setActivePage("infos"); setIsOpen(false); }} className="subtitle">Infos</button>
          <button onClick={() => { setActivePage("contact"); setIsOpen(false); }} className="subtitle">Contact</button>
        </nav>
      </div>      
    );
};  

export default Navbar;
