export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-950 text-white overflow-hidden selection:bg-emerald-500 selection:text-emerald-950 px-6 py-12">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-green-400/15 rounded-full blur-2xl pointer-events-none" />

      {/* Main Glass Card Container */}
      <div className="relative z-10 max-w-3xl w-full text-center space-y-8 p-10 md:p-16 rounded-3xl bg-emerald-900/30 border border-emerald-500/20 backdrop-blur-xl shadow-2xl shadow-emerald-950/50 transition-all duration-300 hover:border-emerald-500/40">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Landing Page Oficial
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white drop-shadow-sm">
          ¡Hola mundo!
        </h1>

        {/* Subtitle / Description */}
        <p className="text-lg sm:text-xl text-emerald-100/90 max-w-xl mx-auto leading-relaxed font-light">
          Bienvenido a tu sitio web. Esta landing page está diseñada con tonos verdes vibrantes y tipografía en blanco, optimizada y lista para despliegue continuo.
        </p>

        {/* Action Button & Status Indicators */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="px-6 py-3 rounded-xl bg-white text-emerald-950 font-bold text-sm shadow-lg shadow-emerald-950/30 transition-transform duration-200 hover:scale-105">
            Estado: 100% Desplegado
          </div>
          <div className="px-6 py-3 rounded-xl bg-emerald-800/50 border border-emerald-400/30 text-white font-medium text-sm">
            Vercel Preview Ready
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-xs text-emerald-300/60 font-medium tracking-wide">
        Primer Página Web &bull; Next.js 15 &bull; Tailwind CSS
      </footer>
    </main>
  );
}
