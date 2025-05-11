const Transport = () => {
  return (
    <div
      id="transport"
      className="bg-parchemin-ancien/90 text-bleu-nuit font-serif px-4 py-10 max-w-screen-lg mx-auto space-y-10"
    >
      <h1 className="text-3xl font-title text-center mb-8 text-brun-chene">
        Accès & Transports
      </h1>

      {/* Voiture */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Venir en voiture
        </h2>
        <p>
          Plusieurs parkings gratuits sont accessibles à proximité immédiate des
          entrées du festival :
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>
            📍{" "}
            <a
              href="https://maps.google.com/?q=43.44575,3.17437"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cuivre-dore"
            >
              Parking nord-ouest
            </a>{" "}
          </li>
          <li>
            📍{" "}
            <a
              href="https://maps.google.com/?q=43.44394,3.17523"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cuivre-dore"
            >
              Parking sud-ouest
            </a>{" "}
          </li>
          <li>
            📍{" "}
            <a
              href="https://maps.google.com/?q=43.44414,3.17819"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cuivre-dore"
            >
              Parking sud-est
            </a>{" "}
          </li>
          <li>
            📍{" "}
            <a
              href="https://maps.google.com/?q=43.44631,3.17805"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cuivre-dore"
            >
              Parking est
            </a>{" "}
          </li>
          <li>
            📍{" "}
            <a
              href="https://maps.google.com/?q=43.44676,3.17751"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cuivre-dore"
            >
              Parking nord
            </a>{" "}
          </li>
        </ul>
      </section>

      {/* Train */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Venir en train
        </h2>
        <p>Les gares les plus proches sont :</p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>🚆 Béziers (recommandée pour les navettes)</li>
          <li>🚆 Narbonne</li>
          <li>🚆 Montpellier Saint-Roch</li>
        </ul>
        <p className="mt-2">
          Des navettes seront mises en place depuis la gare de Béziers (voir
          section ci-dessous).
        </p>
      </section>

      {/* Navette */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">Navette</h2>
        <p>
          Une navette spéciale partira régulièrement de la gare de Béziers vers
          le site du festival. Les horaires seront communiqués dans les semaines
          précédant l’événement.
        </p>
      </section>

      {/* Covoiturage */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">Covoiturage</h2>
        <p>
          Pour limiter l’impact écologique, nous encourageons le covoiturage.
          Vous pouvez proposer ou chercher un trajet via les plateformes
          habituelles (BlaBlaCar, Facebook, etc.).
        </p>
      </section>
    </div>
  );
};

export default Transport;
