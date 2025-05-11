import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import partners from "../data/partners.json";
import type { Partner } from "../types/partenerListType";
import PartnerCard from "./partenerCard";

const Partners = () => {
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number; width: number; height: number } | null>(null);


  return (
    <section id="partners" className="py-16 px-4 bg-parchemin-chaud border-section-right">
      <h2 className="text-center text-3xl lg:text-6xl text-brun-chene font-title mb-12">Partenaires</h2>

      <div className="flex flex-wrap gap-4 max-w-6xl mx-auto justify-center">
        {partners.map((partner) => (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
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
            className="bg-white rounded-lg overflow-hidden p-2 max-w-20 sm:max-w-40"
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
