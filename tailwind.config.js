/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bleu-nuit': '#0D1B2A',
        'bleu-ciel': '#A1C6EA',
        'gris-granit': '#8D99AE',
        'rouge-ambre': '#C04C3B',
        'cuivre-dore': '#C28840',
        'vert-sapin': '#5F7261',
        'brun-chene': '#5C4033',
        'Parchemin-clair': '#F5F1E1',
        'Parchemin-moyen': '#EDE3C5',
        'Parchemin-chaud': '#E2C799',
        'Parchemin-ancien': '#D8CBB3',
        'Papyrus-use': '#D4B996',
      },
      fontFamily: {
        title: ['MedievalSharp', 'cursive'],
        body: ['Vollkorn', 'serif'],
        subtitle: ['"Vollkorn SC"', 'serif'],
      }
    },
  },
  plugins: [],
}
