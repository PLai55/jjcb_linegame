import filters from 'tailwindcss-filters';
/** @type {import('tailwindcss').Config} */
export default {
    mode: 'jit',
    content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
    theme: {
        extend: {
            screens: {
                xs: '575px'
            },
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
            },
            colors: {
                cream: '#fff8e4',
                lightGray: '#fafafa',
                lightYellow: '#f9edbd',
                brightRed: '#ff0000',
                softGreen: '#a6eab9',
                softPurple: '#dcc1ea',
                deepPurple: '#8572a6',
                bluishPurple: '#6666b5',
                dustyPurple: '#ab9bc6',
                lightLavender: '#eadefe',
                purpleLavender: '#c9a0df',
                coffee: '#452201',
                customRed: '#da2020',
                pineappleYellow: '#fbc323',
                sunnyYellow: '#ffea37',
                lavenderBlush: '#cfb2fb',
                royalPurple: '#764d8d',
                amethyst: '#a96dca',
                mediumGray: '#9b9b9b',
                rosewood: '#80496a',
                chocolateWine: '#522b33',
                warmBeige: '#a5937e'
            },
            backgroundImage: {
                official: "url('../src/assets/images/official/bg.webp')",
                login: "url('../src/assets/images/play-now/login-bg.webp')",
                navBg: "url('../src/assets/images/official/header-bg.webp')",
                main: "url('../src/assets/images/official/main_bg.webp')",
                maskA: "url('../src/assets/images/official/mask_a.png')",
                maskB: "url('../src/assets/images/official/mask_b.png')",
                jackpot01:
                    "url('../src/assets/images/official/jackpot-01.png')",
                jackpot03:
                    "url('../src/assets/images/official/jackpot-03.png')",
                'gradient-emerald': 'linear-gradient(110deg, #00dda4, #03a57b)',
                'gradient-shine':
                    'linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.3) 100%)',
                'gradient-pinkRose':
                    'linear-gradient(115deg, #ff70cd, #ff0663)',
                'gradient-green': 'linear-gradient(135deg, #a6eab9, #6cc083)',
                'gradient-purpleBlush':
                    'linear-gradient(180deg, rgba(178,171,224,1) 0%, rgba(183,169,226,1) 30% ,rgba(240,189,228,1) 100%)',
                'gradient-softPurple':
                    'linear-gradient(180deg, rgba(133,114,166,1) 0%, rgba(183,159,205,1) 35%)',
                'gradient-softPink':
                    'linear-gradient(180deg, rgba(166,114,126,1) 0%, rgba(205,159,163,1) 35%)',
                'gradient-blue': 'linear-gradient(115deg, #61a2ff, #03f)',
                'gradient-lightGray':
                    'linear-gradient(135deg, #fafafa, #e9f0f4)',
                'gradient-yellow':
                    'linear-gradient(to bottom, #fbc323, #fde397)',
                'gradient-darkRed':
                    'linear-gradient(180deg, rgba(151, 12, 12, 1) 0%, rgba(69, 21, 21, 1) 100%)',
                neonGlow: 'linear-gradient(115deg, #ff70cd, #ff0663)',
                friend: "url('../src/assets/images/event/birkin/friend_bg.webp')"
            },
            keyframes: {
                zoomInOut: {
                    '0%, 100%': { transform: 'scale(0.8)' },
                    '50%': { transform: 'scale(0.85)' }
                },
                'panahama-ani03': {
                    '0%': { transform: 'rotate(0deg) translate(0, 0)' },
                    '25%': {
                        transform: 'rotate(-90deg) translate(15px, 15px)'
                    },
                    '50%': { transform: 'rotate(-180deg) translate(0, 0)' },
                    '75%': {
                        transform: 'rotate(-270deg) translate(15px, 15px)'
                    },
                    '100%': { transform: 'rotate(-360deg) translate(0, 0)' }
                },
                shine: {
                    '0%': {
                        transform:
                            'translateX(-75%) translateY(-66.67%) skewX(-25deg)'
                    },
                    '100%': {
                        transform:
                            'translateX(125%) translateY(125%) skewX(-25deg)'
                    }
                }
            },
            animation: {
                zoomInOut: 'zoomInOut 1.5s ease-in-out infinite',
                'panahama-spin': 'panahama-ani03 270s linear infinite',
                shine: 'shine .75s ease-in-out'
            },
            textStroke: {
                title: '1.6px #8572a6'
            },
            boxShadow: {
                'custom-glow':
                    '0 8px 16px 0 rgba(3, 165, 123, 0.48), inset -2px -4px 2px 0 rgba(0, 221, 164, 0.72), inset 0 2px 1px 0 rgba(255, 253, 247, 0.48)',
                neonGlow:
                    '0 8px 16px 0 rgba(51, 89, 242, 0.48), inset -2px -4px 2px 0 rgba(35, 163, 251, 0.72), inset 0 2px 0 0 rgba(255, 253, 247, 0.32)',
                'inner-white': 'inset 0px 0px 20px 10px rgb(255 255 255 / 0.3)'
            },
            textShadow: {
                custom: '2px 2px 0 rgba(69, 34, 1, 0.48)',
                subtle: '1px 1px 0 rgba(69, 34, 1, 0.48)'
            },
            width: {
                30: '30%',
                90: '90%',
                450: '450px'
            },
            height: {
                '70dvh': '70dvh',
                '80dvh': '80dvh',
                '90dvh': '90dvh'
            },
            maxWidth: {
                400: '400px',
                430: '430px',
                450: '450px',
                inherit: 'inherit'
            },
            maxHeight: {
                '4/5': '80%'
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
                },
                '.text-stroke-title': {
                    '-webkit-text-stroke': '1.6px #8572a6'
                },
                '.text-shadow-title': {
                    'text-shadow': '2px 2px 0 #fff8e4'
                },
                '.text-shadow-subtitle': {
                    'text-shadow': '1px 1px 0 #fff8e4'
                },
                '.text-shadow-custom': {
                    'text-shadow': '2px 2px 0 rgba(69, 34, 1, 0.48)'
                },
                '.text-shadow-subtle': {
                    textShadow: '1px 1px 0 rgba(69, 34, 1, 0.48)'
                },
                '.text-shadow-sm': {
                    textShadow:
                        '1px 1px 1px rgba(0, 0, 0, 0.3), 1px 1px 3px rgba(0, 0, 0, 0.2),1px 1px 5px rgba(0, 0, 0, 0.1)'
                },
                '.text-shadow-md': {
                    textShadow:
                        '1px 1px 3px rgba(0, 0, 0, 0.3), 1px 1px 5px rgba(0, 0, 0, 0.3),1px 1px 8px rgba(0, 0, 0, 0.3)'
                },
                '.text-shadow-lg': {
                    textShadow:
                        '1px 1px 3px rgba(0, 0, 0, 0.6), 1px 1px 5px rgba(0, 0, 0, 0.6),1px 1px 8px rgba(0, 0, 0, 0.6), 1px 1px 10px rgba(0, 0, 0, 0.6), 1px 1px 12px rgba(0, 0, 0, 0.6)'
                }
            };
            addUtilities(newUtilities, ['responsive', 'hover']);
        }
    ]
};
