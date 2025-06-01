import { useState, useEffect } from "react";
import Intro from "../components/intro";
import Festivals from "../components/festivals";
import TicketsOffice from "../components/ticketsOffice";
import PurchasePage from "../components/purchasePage";
import Partners from "../components/parteners";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";

// Interface TypeScript représentant un billet
interface Ticket {
  id: number;
  name: string;
  description: string;
  price: number;
  picture: string;
}

// Composant principal de la page d'accueil
const Home = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  // ID du billet actuellement sélectionné (pour affichage de la page d'achat)
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  // Liste des billets disponibles, récupérés depuis l'API
  const [tickets, setTickets] = useState<Ticket[]>([]);

  // Effet de récupération des billets à l'affichage de la page
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await authFetch(api("passes/"));
        if (!res.ok) throw new Error("Erreur chargement billets");
        const data = await res.json();
        setTickets(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTickets();
  }, []);

  // Callback déclenché lors de l'achat d'un billet
  const handleBuy = (id: number) => {
    setSelectedTicketId(id);
  };

  // Callback pour revenir à la liste des billets
  const handleBack = () => {
    setSelectedTicketId(null);
  };

  // Recherche du billet sélectionné
  const selectedTicket = tickets.find((t) => t.id === selectedTicketId);

  return (
    <>
      <div id="home">
        {/* Introduction du festival */}
        <Intro onNavigate={onNavigate} />

        {/* Section de présentation des festivals */}
        <Festivals onNavigate={onNavigate} />

        {/* Affiche les billets disponibles ou la page d'achat selon le contexte */}
        {!selectedTicket && <TicketsOffice onBuy={handleBuy} tickets={tickets} />}

        {selectedTicket && (
          <PurchasePage ticket={selectedTicket} onBack={handleBack} />
        )}

        {/* Présentation des partenaires */}
        <Partners />
      </div>
    </>
  );
};

export default Home;
