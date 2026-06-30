/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        pitch: '#020617',
        arena: '#07111f',
        cyanNeon: '#22d3ee',
        blueNeon: '#38bdf8',
        limeSignal: '#a3e635',
        danger: '#fb7185',
      },
      boxShadow: {
        neon: '0 0 24px rgba(34, 211, 238, 0.28)',
        panel: '0 18px 60px rgba(2, 6, 23, 0.45)',
      },
      backgroundImage: {
        stadium:
          'radial-gradient(circle at top left, rgba(34, 211, 238, 0.18), transparent 36%), radial-gradient(circle at 80% 20%, rgba(163, 230, 53, 0.12), transparent 28%), linear-gradient(135deg, #020617 0%, #07111f 52%, #0f172a 100%)',
      },
    },
  },
  plugins: [],
};
