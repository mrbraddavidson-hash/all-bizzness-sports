/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'var(--bg-base)',
        slatepanel: 'var(--bg-surface)',
        slateelevated: 'var(--bg-elevated)',
        line: 'var(--border-subtle)',
        crimson: 'var(--accent-primary)',
        ruby: 'var(--accent-secondary)'
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        glass: '0 20px 50px -24px rgba(0, 0, 0, 0.75)',
        crimson: '0 0 0 1px rgba(225, 29, 72, 0.35), 0 12px 32px -12px rgba(225, 29, 72, 0.45)'
      }
    }
  },
  plugins: []
};
