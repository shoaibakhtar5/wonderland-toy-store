/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#38bdf8', // Sky Blue
                secondary: '#fbbf24', // Sunshine Yellow
                accent: '#f472b6', // Bubblegum Pink
                success: '#4ade80', // Mint Green
                background: '#f0f9ff', // Very light blue bg
                surface: '#ffffff', // White
                text: '#1e293b', // Slate 800 for readability
            },
            fontFamily: {
                sans: ['"Comic Neue"', 'cursive', 'sans-serif'], // Playful font if available, else rounded sans
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem', // Extra rounded for kid friendly feel
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                'playful': '4px 4px 0px 0px rgba(56, 189, 248, 0.2)', // Offset shadow for buttons
            }
        },
    },
    plugins: [],
}
