"use client";

const LUCES = [
  { color: "#ef4444", glow: "rgba(239,68,68,0.65)", delay: "0s" },
  { color: "#facc15", glow: "rgba(250,204,21,0.65)", delay: "0.4s" },
  { color: "#38bdf8", glow: "rgba(56,189,248,0.65)", delay: "0.8s" },
  { color: "#22c55e", glow: "rgba(34,197,94,0.65)", delay: "1.2s" },
  { color: "#f59e0b", glow: "rgba(245,158,11,0.65)", delay: "0.2s" },
  { color: "#ef4444", glow: "rgba(239,68,68,0.65)", delay: "0.6s" },
  { color: "#ffffff", glow: "rgba(255,255,255,0.7)", delay: "1.0s" },
  { color: "#38bdf8", glow: "rgba(56,189,248,0.65)", delay: "1.4s" },
  { color: "#22c55e", glow: "rgba(34,197,94,0.65)", delay: "0.3s" },
  { color: "#facc15", glow: "rgba(250,204,21,0.65)", delay: "0.9s" },
];

const DESTELLOS = [
  { top: "10%", left: "6%", size: "h-2 w-2", delay: "0s" },
  { top: "18%", left: "88%", size: "h-2.5 w-2.5", delay: "1.1s" },
  { top: "36%", left: "4%", size: "h-1.5 w-1.5", delay: "0.7s" },
  { top: "48%", left: "93%", size: "h-2 w-2", delay: "1.8s" },
  { top: "70%", left: "8%", size: "h-2.5 w-2.5", delay: "2.3s" },
  { top: "82%", left: "90%", size: "h-2 w-2", delay: "0.4s" },
  { top: "24%", left: "48%", size: "h-1.5 w-1.5", delay: "1.5s" },
  { top: "90%", left: "52%", size: "h-2 w-2", delay: "2.0s" },
];

export function GuirnaldaLuces() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto flex w-full max-w-6xl items-start justify-between overflow-hidden px-4 pt-1 pb-2"
    >
      <div className="absolute inset-x-4 top-2.5 h-0.5 rounded-full bg-emerald-300/35" />
      {LUCES.map((luz, idx) => (
        <div key={idx} className="relative flex flex-col items-center">
          <span className="h-2.5 w-2 rounded-t-sm bg-slate-700" />
          <span
            className="animate-twinkle h-4 w-3 rounded-full border border-white/40"
            style={{
              backgroundColor: luz.color,
              boxShadow: `0 0 12px 3px ${luz.glow}`,
              animationDelay: luz.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function EstrellasAustrales() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {DESTELLOS.map((item, idx) => (
        <span
          key={idx}
          className={`animate-firefly absolute rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.85)] ${item.size}`}
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
          }}
        />
      ))}
    </div>
  );
}

export function PapaNoelAnimado() {
  return (
    <div className="animate-float-bob relative shrink-0 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 160 160"
        className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40 drop-shadow-[0_12px_20px_rgba(0,0,0,0.42)]"
        fill="none"
      >
        <defs>
          <radialGradient id="nocheAustral" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#162d52" />
          </radialGradient>
        </defs>

        {/* Medallón circular de cielo nocturno argentino */}
        <circle cx="80" cy="80" r="72" fill="url(#nocheAustral)" stroke="#fbbf24" strokeWidth="5" />
        <circle cx="80" cy="80" r="65" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="6 5" />

        {/* Cinta celeste y blanca inferior de horizonte festivo */}
        <path
          d="M16 105 Q80 92 144 105 A72 72 0 0 1 16 105 Z"
          fill="#38bdf8"
          opacity="0.32"
        />

        {/* Estrellas titilantes alrededor */}
        <g className="animate-twinkle">
          <path
            d="M32 42 L34.5 47.5 L40.5 48.3 L36 52.3 L37.2 58.2 L32 55.2 L26.8 58.2 L28 52.3 L23.5 48.3 L29.5 47.5 Z"
            fill="#fde047"
          />
          <circle cx="128" cy="44" r="3" fill="#fde047" />
          <circle cx="24" cy="82" r="2.4" fill="#bae6fd" />
        </g>

        {/* Brazo derecho saludando (animado) */}
        <g className="animate-santa-wave">
          <path
            d="M112 104 C126 94, 134 80, 132 66"
            stroke="#dc2626"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M126 70 C131 66, 137 68, 138 73"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="133" cy="60" r="9" fill="#15803d" />
          <circle cx="125" cy="58" r="4" fill="#15803d" />
        </g>

        {/* Cuerpo y traje de Papá Noel */}
        <path d="M36 144 C38 104, 122 104, 124 144 Z" fill="#dc2626" />
        {/* Cinturón dorado y hebilla */}
        <path d="M44 128 Q80 133 116 128 L118 136 Q80 141 42 136 Z" fill="#1c1917" />
        <rect x="70" y="125" width="20" height="14" rx="3" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
        <rect x="75" y="129" width="10" height="6" rx="1" fill="#1c1917" />

        {/* Bufanda celeste y blanca argentina */}
        <rect x="50" y="101" width="60" height="12" rx="6" fill="#38bdf8" />
        <rect x="56" y="104.5" width="48" height="4.5" rx="2.2" fill="#ffffff" />
        <path d="M96 108 L104 128 L92 128 Z" fill="#38bdf8" />
        <path d="M97 110 L101 126 L95 126 Z" fill="#ffffff" />

        {/* Brazo izquierdo sosteniendo un regalito */}
        <path
          d="M48 108 C36 112, 34 123, 44 127"
          stroke="#dc2626"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <circle cx="46" cy="127" r="8" fill="#15803d" />
        {/* Regalito con moño celeste/dorado */}
        <rect x="24" y="114" width="24" height="20" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
        <rect x="33.5" y="114" width="5" height="20" fill="#38bdf8" />
        <rect x="24" y="122" width="24" height="4.5" fill="#ffffff" />

        {/* Cabeza y rostro expresivo */}
        <circle cx="80" cy="70" r="28" fill="#fed7aa" />
        {/* Orejas */}
        <circle cx="52" cy="72" r="5" fill="#fdba74" />
        <circle cx="108" cy="72" r="5" fill="#fdba74" />

        {/* Barba esponjosa */}
        <path
          d="M52 72 C50 100, 65 112, 80 112 C95 112, 110 100, 108 72 C101 81, 92 82, 80 82 C68 82, 59 81, 52 72 Z"
          fill="#ffffff"
        />
        {/* Bigote curvo */}
        <path
          d="M80 79 C71 75, 62 79, 60 85 C67 86, 75 85, 80 82 C85 85, 93 86, 100 85 C98 79, 89 75, 80 79 Z"
          fill="#f8fafc"
          stroke="#e2e8f0"
          strokeWidth="1"
        />

        {/* Ojos con parpadeo animado */}
        <g className="animate-santa-blink">
          <circle cx="69" cy="65" r="3.4" fill="#1c1917" />
          <circle cx="91" cy="65" r="3.4" fill="#1c1917" />
          <circle cx="70" cy="63.8" r="1.2" fill="#ffffff" />
          <circle cx="92" cy="63.8" r="1.2" fill="#ffffff" />
        </g>

        {/* Cejas blancas */}
        <path d="M63 59 Q69 56 74 59" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M86 59 Q91 56 97 59" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

        {/* Mejillas sonrojadas */}
        <circle cx="61" cy="73" r="4.8" fill="#fb7185" opacity="0.55" />
        <circle cx="99" cy="73" r="4.8" fill="#fb7185" opacity="0.55" />

        {/* Nariz y sonrisa cálida */}
        <circle cx="80" cy="72" r="5.2" fill="#ef4444" />
        <circle cx="78.5" cy="70.5" r="1.5" fill="#fecaca" />
        <path
          d="M73 87 Q80 93 87 87"
          stroke="#991b1b"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Gorro navideño animado */}
        <g className="animate-santa-hat">
          <path d="M51 56 C56 23, 102 18, 121 44 L106 56 Z" fill="#dc2626" />
          <rect x="48" y="50" width="64" height="12" rx="6" fill="#ffffff" />
          <circle cx="123" cy="46" r="8.5" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}

export function EstampillaArgentina() {
  return (
    <div
      className="flex h-20 w-20 shrink-0 flex-col items-center justify-between rounded-lg border-2 border-dashed border-sky-700/60 bg-gradient-to-b from-sky-100 via-white to-sky-100 p-1.5 text-center shadow-sm"
      aria-label="Estampilla Correo Polar destino Argentina"
    >
      <span className="text-[9px] font-extrabold tracking-wider text-sky-900 uppercase">
        Polo Norte
      </span>
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <circle cx="18" cy="18" r="8" fill="#f59e0b" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="18"
            y1="3"
            x2="18"
            y2="7"
            stroke="#d97706"
            strokeWidth="2.2"
            strokeLinecap="round"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
      </svg>
      <span className="text-[8px] font-bold tracking-wide text-red-700 uppercase">
        Correo ARG
      </span>
    </div>
  );
}

export function TrineoEnCamino() {
  return (
    <div className="animate-sleigh flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 140 70" className="h-24 w-44">
        <circle cx="14" cy="40" r="3" fill="#fde047" />
        <circle cx="28" cy="26" r="2.2" fill="#38bdf8" />
        <circle cx="24" cy="48" r="2.5" fill="#fca5a5" />
        <rect
          x="40"
          y="22"
          width="52"
          height="32"
          rx="6"
          fill="#fffbeb"
          stroke="#dc2626"
          strokeWidth="3"
        />
        <path
          d="M42 24 L66 41 L90 24"
          fill="none"
          stroke="#dc2626"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="66" cy="41" r="5" fill="#0ea5e9" />
        <path d="M98 35 L112 22 L124 37 Z" fill="#16a34a" />
        <circle cx="112" cy="20" r="4" fill="#fde047" />
      </svg>
    </div>
  );
}
