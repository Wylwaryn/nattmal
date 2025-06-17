interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const navSections = [
  {
    title: "Le festival",
    links: [
      { label: "Programmation", type: "page", target: "next-festival#programmation" },
      { label: "artistes", type: "page", target: "next-festival#artists" },
      { label: "Partenaires", type: "anchor", target: "/#partners" },
    ],
  },
  {
    title: "Infos",
    links: [
      { label: "galerie", type: "page", target: "galeries" },
      { label: "Infos pratiques", type: "page", target: "infos" },
      { label: "Actualités", type: "page", target: "actualities" },
    ],
  },
  {
    title: "Pratique",
    links: [
      { label: "Billets", type: "anchor", target: "/#tickets" },
      { label: "Contact", type: "page", target: "contact" },
      { label: "Carte", type: "page", target: "map" },
    ],
  },
];


const Navbar = ({ onNavigate, activePage, isOpen, setIsOpen }: NavbarProps) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-radial-header backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        id="main-nav"
        className={`fixed pt-20 top-0 right-0 h-screen w-full sm:w-2/3 lg:w-1/2 bg-radial-nav z-40 transform transition-transform duration-300 ease-in-out shadow-xl
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="w-full px-4 overflow-y-auto h-[calc(100%-4rem)] flex flex-col sm:flex-row text-center">
          {navSections.map((section, index) => (
            <div key={index} className="py-2 basis-4/12 justify-center">
              <h2 className="text-3xl font-bold text-center text-bleu-nuit mb-2">
                {section.title}
              </h2>
              <ul className="text-xl space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    {link.type === "anchor" ? (
                      <a
                        href={link.target}
                        onClick={() => setIsOpen(false)}
                        className="block hover:underline hover:text-cuivre-dore text-bleu-ciel"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          onNavigate(link.target);
                          setIsOpen(false);
                        }}
                        className={`block hover:underline hover:text-cuivre-dore text-bleu-ciel w-full ${
                          activePage === link.target
                            ? "text-brun-chene underline"
                            : ""
                        }`}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
