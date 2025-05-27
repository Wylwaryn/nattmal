import { useEffect, useState } from "react";
import { api } from "../utils/api";

interface Ticket {
  name: string;
  pass: string;
  pdf_url: string;
}

const MyTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    fetch(api("my-tickets/"), {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setTickets)
      .finally(() => setLoading(false));
  }, []);

  if (!localStorage.getItem("accessToken")) {
    return <p className="text-center text-bleu-nuit">Connecte-toi pour voir tes billets.</p>;
  }

  if (loading) return <p className="text-center text-bleu-nuit">Chargement des billets...</p>;

  return (
    <div className="max-w-xl mx-auto py-12 px-4 text-bleu-nuit font-serif">
      <h2 className="text-2xl font-title text-brun-chene text-center mb-6">Mes billets</h2>
      {tickets.length === 0 ? (
        <p className="text-center text-gris-granit">Aucun billet trouvé pour cet utilisateur.</p>
      ) : (
        <ul className="space-y-4">
          {tickets.map((ticket, index) => (
            <li key={index} className="p-4 border border-gris-granit rounded-lg bg-parchemin-ancien">
              <p><strong>Nom :</strong> {ticket.name}</p>
              <p><strong>Pass :</strong> {ticket.pass}</p>
              <a
                href={`${import.meta.env.VITE_API_URL}${ticket.pdf_url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-cuivre-dore hover:underline"
              >
                📄 Voir le billet (PDF)
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyTickets;
