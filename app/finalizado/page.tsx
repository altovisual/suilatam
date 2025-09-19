export default function FinalizadoPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: "url('/24.gif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl text-white text-center">
        <h1 className="text-4xl font-bold mb-4">¡Finalizado!</h1>
        <p className="text-lg">Gracias por participar. Tus datos han sido enviados.</p>
      </div>
    </div>
  )
}
