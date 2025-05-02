import { useEffect, useState } from "react";

function Intro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="intro"
      className={`w-full py-16 px-4 transition-opacity duration-1000 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-title mb-6 text-rouge-ambre">
          Un voyage sonore au cœur des traditions vikings
        </h1>
        <p className="text-lg md:text-xl font-body text-linear-intro">
          Náttmál Festival t'invite à une immersion totale dans l’univers nordique. Musiques tribales, danses anciennes, rituels oubliés… Entre fjords et tambours, ressens le souffle des dieux.
        </p>
      </div>
    </section>
  );
}

export default Intro;