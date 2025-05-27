import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { authFetch } from "../utils/authFetch";
import type { Partner } from "../types/partenerListType";
import { api } from "../utils/api";
import PartnerCard from "./partenerCard";

const Partners = () => {
  const [partnerList, setPartnerList] = useState<Partner[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const res = await authFetch(api("partners/"));
        if (!res.ok) throw new Error("Erreur lors du chargement des partenaires");
        const data = await res.json();
        setPartnerList(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPartners();
  }, []);

  return (
    <section id="partners" className="py-16 px-4 bg-parchemin-ancien border-section-right">
      <h2 className="text-center text-3xl lg:text-6xl text-brun-chene font-title mb-12">Partenaires</h2>

      <div className="flex flex-wrap gap-4 max-w-6xl mx-auto justify-center">
        {partnerList.map((partner) => (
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
              src={`/partners/${partner.picture.split("/").pop()}`}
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
