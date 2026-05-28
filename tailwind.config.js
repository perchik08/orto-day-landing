/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F7F8F6',
        'background-alt': '#F4F6F4',
        foreground: '#17211D',
        surface: '#FFFFFF',
        card: '#FFFFFF',
        border: '#E1E7E3',
        primary: '#1F7A6D',
        'primary-dark': '#155E54',
        'teal-soft': '#E6F4F1',
        secondary: '#2F80ED',
        'blue-dark': '#1E3A5F',
        'blue-soft': '#EAF6FF',
        'sky-soft': '#D8F0FF',
        warm: '#F2B66D',
        'amber-soft': '#FFF4E6',
        'peach-soft': '#FFE6D3',
        graphite: '#243B53',
        navy: '#102A43',
        muted: '#667085',
        'brand-lime': '#9BBF2E',
        'brand-amber': '#F5A623',
      },
      backgroundImage: {
        'hero-mesh':
          'linear-gradient(135deg, #F7F8F6 0%, #EAF6FF 45%, #FFF4E6 100%)',
        'section-quiz': 'linear-gradient(135deg, #EAF6FF 0%, #FFF4E6 100%)',
        'section-warm': 'linear-gradient(180deg, #FFF4E6 0%, #EAF6FF 100%)',
        'section-form': 'linear-gradient(135deg, #EAF6FF 0%, #FFF4E6 100%)',
        'btn-primary': 'linear-gradient(135deg, #1F7A6D 0%, #2F80ED 100%)',
        'timeline': 'linear-gradient(180deg, #1F7A6D 0%, #2F80ED 100%)',
        'step-badge': 'linear-gradient(135deg, #1F7A6D 0%, #2F80ED 100%)',
      },
      borderRadius: {
        card: '24px',
        'card-sm': '20px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(16, 42, 67, 0.06)',
        'card-hover': '0 12px 40px rgba(30, 58, 95, 0.12)',
        header: '0 4px 20px rgba(16, 42, 67, 0.06)',
        float: '0 8px 32px rgba(16, 42, 67, 0.1), 0 2px 8px rgba(16, 42, 67, 0.06)',
        glow: '0 0 24px rgba(47, 128, 237, 0.15)',
        'glow-warm': '0 0 24px rgba(242, 182, 109, 0.2)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
