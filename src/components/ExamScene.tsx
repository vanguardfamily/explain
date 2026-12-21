/* Сцена «правильная комната»: шторы, стол, вторая камера, закрытая дверь. */
export function ExamScene({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 560 384" className="scene h-auto w-full" role="img" aria-label={label}>
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 370h540" />
        <path d="M24 56h116" />
        <path d="M34 56v124h48V56zM82 56v124h48V56z" fill="var(--accent-press)" />
        <path d="M50 66v104M66 66v104M98 66v104M114 66v104" opacity=".45" />
        <path d="M442 104h92v266h-92z" fill="var(--accent-press)" />
        <path d="M458 122h60v88h-60zM458 230h60v120h-60z" opacity=".4" />
        <path d="M456 222v14" stroke="var(--sun)" strokeWidth="6" />
        <circle cx="285" cy="176" r="118" fill="var(--sun)" opacity=".16" stroke="none" />
        <circle cx="196" cy="62" r="26" fill="#fff" stroke="var(--ink)" />
        <path d="M196 62v-13" stroke="var(--ink)" />
        <path className="scene-hand" d="M196 62l11 7" stroke="var(--ink)" />
        <path d="M205 296c0-46 32-70 80-70s80 24 80 70z" fill="#fff" stroke="var(--ink)" />
        <path d="M270 200v24c0 14 30 14 30 0v-24" fill="var(--paper)" stroke="var(--ink)" />
        <path d="M250 160c-12-3-12 18 2 18M320 160c12-3 12 18-2 18" fill="var(--paper)" stroke="var(--ink)" />
        <path d="M250 146v20a35 35 0 0070 0v-20z" fill="var(--paper)" stroke="var(--ink)" />
        <path d="M250 150c2-42 68-42 70 0-18 0-32-6-40-16-6 10-16 16-30 16z" fill="var(--ink)" stroke="var(--ink)" />
        <g className="scene-blink"><path d="M272 166h.01M298 166h.01" stroke="var(--ink)" strokeWidth="7" /></g>
        <path d="M277 182c5 4 11 4 16 0" stroke="var(--ink)" />
        <path d="M228 226h114a6 6 0 016 6v58H222v-58a6 6 0 016-6z" fill="var(--sun)" stroke="var(--ink)" />
        <circle cx="285" cy="258" r="7" fill="var(--ink)" stroke="none" />
        <path className="scene-view" d="M382 226L322 176M382 232l-40 44" stroke="var(--ink)" strokeDasharray="2 10" />
        <path d="M400 246v44M400 262l-15 28M400 262l15 28" />
        <rect x="386" y="194" width="28" height="52" rx="6" fill="#fff" stroke="var(--ink)" />
        <circle className="scene-rec" cx="400" cy="208" r="4.500" fill="var(--danger)" stroke="none" />
        <path d="M150 276h40v14h-40z" fill="var(--paper)" stroke="var(--ink)" />
        <path d="M112 292h326v14H112z" fill="var(--paper)" stroke="var(--ink)" />
        <path d="M138 306v64M412 306v64" />
      </g>
    </svg>
  );
}
