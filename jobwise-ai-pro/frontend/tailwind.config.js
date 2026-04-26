export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      colors: { brand: { 50:'#eef2ff', 100:'#e0e7ff', 500:'#6366f1', 600:'#4f46e5', 700:'#4338ca' } },
      boxShadow: { glow: '0 20px 80px rgba(99,102,241,.25)' },
      backgroundImage: { mesh: 'radial-gradient(circle at top left, rgba(99,102,241,.35), transparent 30%), radial-gradient(circle at top right, rgba(14,165,233,.26), transparent 25%), linear-gradient(135deg,#0f172a 0%,#111827 45%,#020617 100%)' }
    }
  },
  plugins: []
}
