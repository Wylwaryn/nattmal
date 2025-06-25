interface Snack {
  id: string;                  // ID unique du stand
  name: string;                // Nom du stand
  type: string;                // Type (ex : "Barbecue", "Sucré", etc.)
  plats: string[];             // Liste des plats principaux
  accompagnements: string[];  // Liste des accompagnements proposés
}

interface Props {
  snack: Snack;                // Snack à afficher
}

const SnackMenuCard = ({ snack }: Props) => {
  return (
    <div className="flex flex-col min-h-104 border-2 border-cuivre rounded-lg bg-vert-sapin/20 p-4 shadow-lg w-full max-w-md">
      {/* Nom du stand */}
      <h3 className="text-2xl font-bold text-rouge-ambre mb-1">{snack.name}</h3>

      {/* Type du snack en sous-titre */}
      <p className="text-sm text-gris-granit mb-4 italic">
        Type : {snack.type}
      </p>

      {/* Liste des plats */}
      <div className="mb-4">
        <h4 className="text-lg font-semibold text-brun-chene mb-2">Plats</h4>
        <ul className="list-disc list-inside space-y-1">
          {snack.plats.map((plat, i) => (
            <li key={i}>{plat}</li>
          ))}
        </ul>
      </div>

      {/* Liste des accompagnements */}
      <div>
        <h4 className="text-lg font-semibold text-brun-chene mb-2">
          Accompagnements
        </h4>
        <ul className="list-disc list-inside space-y-1">
          {snack.accompagnements.map((side, i) => (
            <li key={i}>{side}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SnackMenuCard;
