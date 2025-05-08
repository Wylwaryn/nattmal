import { useState } from "react";
import Intro from "../components/intro";
import Festivals from "../components/festivals";
import TicketsOffice from "../components/ticketsOffice";
import PurchasePage from "../components/purchasePage"; // on le crée après

import tickets from "../data/pass.json";

const Home = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);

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

        {!selectedTicket && <TicketsOffice onBuy={handleBuy} />}

        {selectedTicket && (
          <PurchasePage ticket={selectedTicket} onBack={handleBack} />
        )}
      </div>
    </>
  );
};

export default Home;
