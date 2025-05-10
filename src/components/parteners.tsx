import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import partners from "../data/partners.json";
import type { Partner } from "../types/partenerListType";
import PartnerCard from "./partenerCard";

const Partners = () => {
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number; width: number; height: number } | null>(null);


  return (
    <section id="partners" className="py-16 px-4 bg-parchemin-chaud">
      <h2 className="text-center text-3xl lg:text-6xl text-brun-chene font-title mb-12">Partenaires</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4 max-w-6xl mx-auto">
        {partners.map((partner) => (
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            key={partner.id}
            layoutId={`partner-${partner.id}`}
            onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setOrigin({
                  x: rect.left,
                  y: rect.top,
                  width: rect.width,
                  height: rect.height,
                });
                setSelectedPartner(partner);
              }}              
            className="bg-white rounded-lg overflow-hidden p-2 hover:scale-105 transition-transform"
          >
            <img
              src={partner.picture}
              alt={partner.name}
              className="w-full h-auto object-contain"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedPartner && (
          <PartnerCard
            key="card"
            partner={selectedPartner}
            origin={origin}
            onClose={() => setSelectedPartner(null)}
          />        
        )}
      </AnimatePresence>
    </section>
  );
};

export default Partners;
