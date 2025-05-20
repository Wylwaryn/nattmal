import { useState, useEffect } from "react";
import Intro from "../components/intro";
import Festivals from "../components/festivals";
import TicketsOffice from "../components/ticketsOffice";
import PurchasePage from "../components/purchasePage";
import Partners from "../components/parteners";
import { authFetch } from "../utils/authFetch";

interface Ticket {
  id: number;
  name: string;
  description: string;
  price: number;
  picture: string;
}

const Home = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await authFetch("/api/passes/");
        if (!res.ok) throw new Error("Erreur chargement billets");
        const data = await res.json();
        setTickets(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTickets();
  }, []);

  const handleBuy = (id: number) => {
    setSelectedTicketId(id);
  };

  const handleBack = () => {
    setSelectedTicketId(null);
  };

  const selectedTicket = tickets.find((t) => t.id === selectedTicketId);

  return (
    <>
      <div id="home">
        <Intro />
        <Festivals onNavigate={onNavigate} />

        {!selectedTicket && <TicketsOffice onBuy={handleBuy} tickets={tickets} />}

        {selectedTicket && (
          <PurchasePage ticket={selectedTicket} onBack={handleBack} />
        )}

        <Partners />
      </div>
    </>
  );
};

export default Home;
