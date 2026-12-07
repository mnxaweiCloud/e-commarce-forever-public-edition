/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'dusty-mauve': '#C288A4',
        'dusty-mauve-hover': '#A66A87',
        'dusty-mauve-soft': '#FFECF2',
        'charcoal-ink': '#3A383A',
        'slate-muted': '#6E6A6F',
        success: '#2F6F4E',
        error: '#BA1A1A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        headline: ['"Playfair Display"', 'Georgia', 'serif'],
        title: ['Raleway', 'system-ui', 'sans-serif'],
        body: ['Raleway', 'system-ui', 'sans-serif'],
        label: ['Raleway', 'system-ui', 'sans-serif'],
        mono: ['"Source Code Pro"', 'monospace'],
      },
    },
  },
  plugins: [],
};
