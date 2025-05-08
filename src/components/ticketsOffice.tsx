import tickets from "../data/pass.json";

interface Props {
  onBuy: (ticketId: number) => void;
}

const TicketsOffice = ({ onBuy }: Props) => {
  return (
    <section className="py-12 bg-gris-granit">
      <h2 className="text-3xl font-title text-center text-rouge-ambre mb-8">Billetterie</h2>
      <div className="flex flex-wrap justify-center gap-8 px-4">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="bg-bleu-nuit rounded-xl shadow-lg max-w-xs p-6 flex flex-col items-center text-bleu-ciel">
            <img src={ticket.picture} alt={ticket.name} className="w-48 h-28 object-contain mb-4" />
            <h3 className="text-xl font-semibold mb-2">{ticket.name}</h3>
            <p className="text-sm text-center mb-4">{ticket.description}</p>
            <p className="text-lg font-bold mb-4">{ticket.price} €</p>
            <button
              onClick={() => onBuy(ticket.id)}
              className="buttons-buy font-bold py-2 px-4 rounded"
            >
              Acheter
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TicketsOffice;
