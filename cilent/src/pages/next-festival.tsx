import Artists from "../components/artists";
import Programmation from "../components/programmation";



const NextFestival = () => {
  return (
    <section
      id="next-festival"
      className="w-full flex flex-col gap-8 py-16 scroll-mt-[100px]"
    >
      <h1 className="w-3/4 self-center text-brun-chene text-5xl text-center border-rouge-ambre border-2 py-6 rounded-lg">
        Infos du prochain festival
      </h1>
      <Artists />
      <Programmation />
    </section>
  );
};

export default NextFestival;
