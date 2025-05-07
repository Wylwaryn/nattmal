interface Snack {
    id: string;
    name: string;
    type: string;
    menu: {
      plats: string[];
      accompagnements: string[];
    };
  }
  
  interface Props {
    snack: Snack;
  }
  
  const SnackMenuCard = ({ snack }: Props) => {
    return (
      <div className="flex flex-col h-96 border-2 border-cuivre rounded-lg bg-vert-sapin/20 p-4 shadow-lg w-full max-w-md">
        <h3 className="text-2xl font-bold text-rouge-ambre mb-1">{snack.name}</h3>
        <p className="text-sm text-gris-granit mb-4 italic">Type : {snack.type}</p>
  
        <div className="mb-4">
          <h4 className="text-lg font-semibold text-brun-chene mb-2">Plats</h4>
          <ul className="list-disc list-inside space-y-1">
            {snack.menu.plats.map((plat, i) => (
              <li key={i}>{plat}</li>
            ))}
          </ul>
        </div>
  
        <div>
          <h4 className="text-lg font-semibold text-brun-chene mb-2">Accompagnements</h4>
          <ul className="list-disc list-inside space-y-1">
            {snack.menu.accompagnements.map((side, i) => (
              <li key={i}>{side}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };
  
  export default SnackMenuCard;
  