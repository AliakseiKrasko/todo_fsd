import type { Config } from 'tailwindcss'

export default {
    // Покрываем все FSD-папки + сторибуки
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './stories/**/*.{js,ts,jsx,tsx,mdx}',
        './.storybook/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    // Управление темой через класс .dark (удобно для переключателей)
    darkMode: 'class',
    theme: {
        // Удобные контейнеры по центру
        container: {
            center: true,
            padding: '1rem',
            screens: {
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1536px',
            },
        },
        extend: {
            // Базовый бренд (при желании поменяешь в одном месте)
            colors: {
                brand: {
                    DEFAULT: '#3B82F6', // синий как у btn по умолчанию
                    foreground: '#ffffff',
                    muted: '#E5F0FF',
                },
            },
            // Чуть более «воздушные» радиусы/тени для современного UI
            borderRadius: {
                xl: '1rem',
                '2xl': '1.25rem',
            },
            boxShadow: {
                soft: '0 8px 24px rgba(0,0,0,0.08)',
            },
        },
    },
    plugins: [],
} satisfies Config