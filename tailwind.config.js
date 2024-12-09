import filters from 'tailwindcss-filters';
/** @type {import('tailwindcss').Config} */
export default {
    mode: 'jit',
    content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
    theme: {
        extend: {
            zIndex: {
                100: '100'
            },
            filter: {
                // defaults to {}
                none: 'none',
                grayscale: 'grayscale(1)',
                invert: 'invert(1)',
                sepia: 'sepia(1)'
            },
            backdropFilter: {
                // defaults to {}
                none: 'none',
                blur: 'blur(20px)'
            },
            fontStretch: {
                90: '90%'
            }
        }
    },
    variants: {
        filter: ['responsive'], // defaults to ['responsive']
        backdropFilter: ['responsive'] // defaults to ['responsive']
    },
    plugins: [
        filters, // https://www.npmjs.com/package/tailwindcss-filters
        function ({ addUtilities }) {
            const newUtilities = {
                '.font-stretch-90': {
                    fontStretch: '90%'
                }
            };
            addUtilities(newUtilities, ['responsive', 'hover']);
        }
    ]
};
