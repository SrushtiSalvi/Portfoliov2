import { type Config } from 'tailwindcss'
export default <Config>{
  darkMode: 'class', // we control dark mode with a class from next-themes
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: []
}
