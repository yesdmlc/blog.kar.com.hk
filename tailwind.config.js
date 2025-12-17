module.exports = {
  content: [
    "./layouts/**/*.html",
    "./content/**/*.{html,md}",
    "./themes/neso/layouts/**/*.html",
    "./themes/neso/content/**/*.{html,md}"
  ],
  safelist: [
    'open' // 👈 this ensures .open is preserved in final CSS
  ],
  theme: {
    extend: {
      colors: {
        'neso-fg0': 'var(--neso-fg0)',
        'neso-bg3': 'var(--neso-bg3)',
        'neso-deco2': 'var(--neso-deco2)',
      }
    },
  },
  plugins: [],
}
