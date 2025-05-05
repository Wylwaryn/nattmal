import Artists from "../components/artists";
import Programmation from "../components/programmation";

function NextFestival() {
  return (
    <section
      id="next-festival"
      className="w-full flex flex-col gap-20 py-16 bg-gris-granit scroll-mt-[100px]"
    >
      <Artists />
      <Programmation />
    </section>
  );
}

export default NextFestival;
