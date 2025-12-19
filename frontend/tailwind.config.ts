import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    // darkMode: "selector", // Removed to enforce default
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
            },
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                // NauticalSports Brand Palette
                navy: {
                    50: '#f0f4f8',
                    100: '#d9e2ec',
                    200: '#bcccdc',
                    300: '#9fb3c8',
                    400: '#829ab1',
                    500: '#627d98',
                    600: '#486581',
                    700: '#334e68',
                    800: '#243b53',
                    900: '#102a43',
                    950: '#020617', // Deepest Navy - Base
                },
                teal: {
                    DEFAULT: "#3CBFD9",
                    500: "#3CBFD9",
                    400: "#5DCCE2",
                    600: "#2BA8C0",
                },
                coral: {
                    DEFAULT: "#FF6A3C",
                    500: "#FF6A3C",
                    400: "#FF8A62",
                    600: "#E65A2E",
                },
                cobalt: {
                    DEFAULT: "#0072F5",
                    500: "#0072F5",
                    400: "#3D94FF",
                    600: "#005CC4",
                },
                lavender: {
                    DEFAULT: "#948EFF",
                    500: "#948EFF",
                },
                green: {
                    DEFAULT: "#00BFA6",
                    500: "#00BFA6",
                    400: "#00D9BE",
                    600: "#00A38E",
                },
                "off-white": "#F4FBFD",
            },
        },
    },
    plugins: [],
};
export default config;
