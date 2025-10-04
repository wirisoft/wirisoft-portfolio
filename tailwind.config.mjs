// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7fc',
          100: '#cceff9',
          200: '#99dff3',
          300: '#66cfed',
          400: '#33bfe7',
          500: '#207499',  // Color base
          600: '#1a6280',
          700: '#184d66',
          800: '#12394d',
          900: '#0c2533',
        },
        accent: {
          50: '#e6fcf7',
          100: '#ccf9ef',
          200: '#99f3df',
          300: '#66edcf',
          400: '#33e7bf',
          500: '#20997a',  // Verde azulado
          600: '#1a8066',
          700: '#14664d',
          800: '#0f4d39',
          900: '#093326',
        },
        success: {
          500: '#209974',
          600: '#1a8062',
        },
        warm: {
          500: '#997420',
          600: '#805f1a',
        }
      },
    },
  },
  plugins: [],
}