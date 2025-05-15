import { useState } from "react";

const footerSections = [
  {
    title: "Infos",
    links: [
      { label: "Transport", href: "#" },
      { label: "Carte", href: "/map" },
      { label: "Actualités", href: "#" },
      { label: "Infos générales", href: "#" },
    ],
  },
  {
    title: "Le Festival",
    links: [
      { label: "Programmation", href: "/next-festival#programmation" },
      { label: "Artistes", href: "/next-festival#artists" },
      { label: "Galerie", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Billetterie", href: "/#tickets" },
      { label: "Newsletter", href: "#" },
      { label: "Accréditation Média", href: "#" },
      { label: "Partenaires", href: "/#partners" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "/legal#mentions" },
      { label: "Conditions générales de vente", href: "/legal#cgv" },
      { label: "Politique de confidentialité", href: "/legal#confidentialite" },
    ],
  },
];

const FooterPlanDuSite = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="text-sm w-full">
      <h3 className="text-lg font-semibold mb-4 text-center lg:text-left">
        Plan du site
      </h3>

      {footerSections.map((section, index) => (
        <div key={index} className="border-t border-gris-granit py-2">
          {/* Titre de section (accordéon sur mobile, statique sur lg+) */}
          <button
            className="w-full flex justify-between items-center font-bold text-cuivre-dore lg:cursor-default lg:pb-1"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span>{section.title}</span>
            <span className="text-xl lg:hidden">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>

          {/* Liste des liens */}
          <ul
            className={`
              space-y-2 pl-2 pt-2
              transition-all duration-300 overflow-hidden
              ${openIndex === index ? "max-h-96" : "max-h-0"}
              lg:max-h-none lg:space-y-2 lg:pl-2 lg:block
            `}
          >
            {section.links.map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  className="block hover:underline hover:text-cuivre-dore text-bleu-ciel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterPlanDuSite;
