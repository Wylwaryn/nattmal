import { motion } from "framer-motion"; // Pour les animations d’apparition

// Type pour un billet (pass)
interface Ticket {
  id: number;
  name: string;
  description: string;
  price: number;
  picture: string;
}

// Props attendues : liste des billets et fonction à appeler quand l’utilisateur clique sur "Acheter"
interface Props {
  tickets: Ticket[];
  onBuy: (ticketId: number) => void;
}

const TicketsOffice = ({ tickets, onBuy }: Props) => {
  return (
    <section
      className="py-12 bg-parchemin-ancien border-section-left"
      id="tickets"
    >
      {/* Titre principal */}
      <h2 className="text-3xl lg:text-6xl font-title text-center text-brun-chene mb-8">
        Billetterie
      </h2>

      {/* Liste des billets */}
      <div className="flex flex-wrap justify-center gap-8 px-4">
        {tickets.map((ticket) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-bleu-nuit rounded-xl shadow-lg w-72 p-6 flex flex-col items-center text-bleu-ciel"
          >
            {/* Image du pass */}
            <img
              src={`/passes/${ticket.picture.split("/").pop()}`}
              alt={ticket.name}
              className="w-48 h-28 object-contain mb-4"
            />

            {/* Nom du billet */}
            <h3 className="text-xl font-semibold mb-2">{ticket.name}</h3>

            {/* Description courte */}
            <p className="text-sm text-center mb-4">{ticket.description}</p>

            {/* Prix */}
            <p className="text-lg font-bold mb-4">{ticket.price} €</p>

            {/* Bouton acheter */}
            <button
              onClick={() => onBuy(ticket.id)}
              className="buttons-buy font-bold py-2 px-4 rounded"
            >
              Acheter
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TicketsOffice;
