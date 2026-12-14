/**
 * Grafismos geométricos afro-brasileiros inspirados diretamente no logotipo oficial
 * da RG Assessoria & Consultoria Jurídica (arcos radiais em Vinho, Ocre e Azul Marinho).
 */

export function RGEmblem({ className = "h-11 w-11", onDark = false }: { className?: string; onDark?: boolean }) {
  const navy = onDark ? "#C5A059" : "#0D1B2A";
  const burgundy = onDark ? "#E5C98B" : "#4A1025";
  const ochre = "#C5A059";
  const innerBg = onDark ? "#132238" : "#0D1B2A";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Anel externo radial com chevrons nas 3 cores da identidade */}
      <g strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Topo — Ocre */}
        <path d="M32 7 L40 16 L48 7" stroke={ochre} />
        <path d="M36 5 L40 10 L44 5" stroke={ochre} />
        {/* Direita superior — Marinho */}
        <path d="M58 14 L56 26 L68 24" stroke={navy} />
        {/* Direita centro — Vinho */}
        <path d="M73 32 L64 40 L73 48" stroke={burgundy} />
        <path d="M75 36 L70 40 L75 44" stroke={burgundy} />
        {/* Direita inferior — Ocre */}
        <path d="M68 56 L56 54 L58 66" stroke={ochre} />
        {/* Base — Ocre */}
        <path d="M32 73 L40 64 L48 73" stroke={ochre} />
        {/* Esquerda inferior — Ocre */}
        <path d="M12 56 L24 54 L22 66" stroke={ochre} />
        {/* Esquerda centro — Vinho */}
        <path d="M7 32 L16 40 L7 48" stroke={burgundy} />
        <path d="M5 36 L10 40 L5 44" stroke={burgundy} />
        {/* Esquerda superior — Marinho */}
        <path d="M22 14 L24 26 L12 24" stroke={navy} />
      </g>

      {/* Pontos rítmicos entre os setores geométricos */}
      <circle cx="27" cy="11" r="1.6" fill={ochre} />
      <circle cx="53" cy="11" r="1.6" fill={ochre} />
      <circle cx="69" cy="27" r="1.6" fill={burgundy} />
      <circle cx="69" cy="53" r="1.6" fill={ochre} />
      <circle cx="53" cy="69" r="1.6" fill={ochre} />
      <circle cx="27" cy="69" r="1.6" fill={ochre} />
      <circle cx="11" cy="53" r="1.6" fill={ochre} />
      <circle cx="11" cy="27" r="1.6" fill={burgundy} />

      {/* Núcleo central com monograma RG */}
      <circle cx="40" cy="40" r="20" fill={innerBg} stroke={ochre} strokeWidth="1.5" />
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Newsreader, Georgia, serif"
        fontSize="18"
        fontWeight="600"
        letterSpacing="1"
      >
        RG
      </text>
    </svg>
  );
}

/**
 * Divisor geométrico sutil em faixa fina usando os chevrons afro-brasileiros da marca.
 */
export function AfroGeometricDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 16"
        preserveAspectRatio="none"
        className="h-3.5 w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="0" y1="8" x2="540" y2="8" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        <g transform="translate(550, 0)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12 L12 4 L20 12" stroke="#4A1025" />
          <circle cx="28" cy="8" r="1.6" fill="#C5A059" />
          <path d="M36 4 L44 12 L52 4 L60 12 L68 4" stroke="#C5A059" />
          <circle cx="76" cy="8" r="1.6" fill="#C5A059" />
          <path d="M84 12 L92 4 L100 12" stroke="#0D1B2A" />
        </g>
        <line x1="660" y1="8" x2="1200" y2="8" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      </svg>
    </div>
  );
}

/**
 * Marca d'água geométrica radial para seções de destaque em Vinho Profundo ou Azul Marinho.
 */
export function AfroWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="196" stroke="#C5A059" strokeWidth="1" strokeOpacity="0.22" />
      <circle cx="210" cy="210" r="154" stroke="#C5A059" strokeWidth="1" strokeOpacity="0.16" strokeDasharray="4 8" />
      <circle cx="210" cy="210" r="112" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.1" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = idx * 30;
        return (
          <g key={angle} transform={`rotate(${angle} 210 210)`}>
            <path
              d="M196 22 L210 48 L224 22"
              stroke="#C5A059"
              strokeWidth="1.5"
              strokeOpacity="0.25"
            />
            <path
              d="M202 58 L210 74 L218 58"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeOpacity="0.16"
            />
            <circle cx="210" cy="88" r="2.2" fill="#C5A059" fillOpacity="0.3" />
          </g>
        );
      })}
    </svg>
  );
}
