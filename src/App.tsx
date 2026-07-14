import { useState, useMemo, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Page = 'inicio' | 'temas' | 'buscador' | 'quiz' | 'resumenes'
type TopicKey = 'gramatica' | 'vocabulario' | 'verbos' | 'tiempos' | 'pronunciacion' | 'ejercicios'

interface Word {
  it: string
  es: string
  category: string
  level: 'A1' | 'A2' | 'B1'
  example?: string
}

interface QuizQ {
  question: string
  options: string[]
  correct: number
  explanation: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const WORDS: Word[] = [
  { it: 'Ciao', es: 'Hola / Adiós', category: 'Saludos', level: 'A1', example: 'Ciao, come stai?' },
  { it: 'Buongiorno', es: 'Buenos días', category: 'Saludos', level: 'A1', example: 'Buongiorno, signora!' },
  { it: 'Buonasera', es: 'Buenas tardes/noches', category: 'Saludos', level: 'A1', example: 'Buonasera a tutti!' },
  { it: 'Buonanotte', es: 'Buenas noches', category: 'Saludos', level: 'A1' },
  { it: 'Arrivederci', es: 'Hasta luego (formal)', category: 'Saludos', level: 'A1' },
  { it: 'A presto', es: 'Hasta pronto', category: 'Saludos', level: 'A1' },
  { it: 'Grazie', es: 'Gracias', category: 'Cortesía', level: 'A1', example: 'Grazie mille!' },
  { it: 'Prego', es: 'De nada', category: 'Cortesía', level: 'A1' },
  { it: 'Scusi', es: 'Disculpe (formal)', category: 'Cortesía', level: 'A1' },
  { it: 'Per favore', es: 'Por favor', category: 'Cortesía', level: 'A1', example: 'Un caffè, per favore.' },
  { it: 'Mi dispiace', es: 'Lo siento', category: 'Cortesía', level: 'A1' },
  { it: 'Pizza', es: 'Pizza', category: 'Comida', level: 'A1', example: 'Voglio una pizza margherita.' },
  { it: 'Pasta', es: 'Pasta', category: 'Comida', level: 'A1', example: 'La pasta al dente è perfetta.' },
  { it: 'Gelato', es: 'Helado', category: 'Comida', level: 'A1' },
  { it: 'Vino', es: 'Vino', category: 'Comida', level: 'A1' },
  { it: 'Caffè', es: 'Café', category: 'Comida', level: 'A1', example: 'Un caffè, per favore.' },
  { it: 'Acqua', es: 'Agua', category: 'Comida', level: 'A1' },
  { it: 'Pane', es: 'Pan', category: 'Comida', level: 'A1' },
  { it: 'Formaggio', es: 'Queso', category: 'Comida', level: 'A1' },
  { it: 'Rosso', es: 'Rojo', category: 'Colores', level: 'A1' },
  { it: 'Blu', es: 'Azul', category: 'Colores', level: 'A1' },
  { it: 'Verde', es: 'Verde', category: 'Colores', level: 'A1' },
  { it: 'Giallo', es: 'Amarillo', category: 'Colores', level: 'A1' },
  { it: 'Bianco', es: 'Blanco', category: 'Colores', level: 'A1' },
  { it: 'Nero', es: 'Negro', category: 'Colores', level: 'A1' },
  { it: 'Arancione', es: 'Naranja', category: 'Colores', level: 'A1' },
  { it: 'Uno', es: 'Uno', category: 'Números', level: 'A1' },
  { it: 'Due', es: 'Dos', category: 'Números', level: 'A1' },
  { it: 'Tre', es: 'Tres', category: 'Números', level: 'A1' },
  { it: 'Quattro', es: 'Cuatro', category: 'Números', level: 'A1' },
  { it: 'Cinque', es: 'Cinco', category: 'Números', level: 'A1' },
  { it: 'Sei', es: 'Seis', category: 'Números', level: 'A1' },
  { it: 'Sette', es: 'Siete', category: 'Números', level: 'A1' },
  { it: 'Otto', es: 'Ocho', category: 'Números', level: 'A1' },
  { it: 'Nove', es: 'Nueve', category: 'Números', level: 'A1' },
  { it: 'Dieci', es: 'Diez', category: 'Números', level: 'A1' },
  { it: 'Venti', es: 'Veinte', category: 'Números', level: 'A1' },
  { it: 'Cento', es: 'Cien', category: 'Números', level: 'A1' },
  { it: 'Città', es: 'Ciudad', category: 'Lugares', level: 'A1' },
  { it: 'Piazza', es: 'Plaza', category: 'Lugares', level: 'A1', example: 'La piazza è bellissima.' },
  { it: 'Museo', es: 'Museo', category: 'Lugares', level: 'A1' },
  { it: 'Ristorante', es: 'Restaurante', category: 'Lugares', level: 'A1' },
  { it: 'Ospedale', es: 'Hospital', category: 'Lugares', level: 'A2' },
  { it: 'Farmacia', es: 'Farmacia', category: 'Lugares', level: 'A2' },
  { it: 'Stazione', es: 'Estación', category: 'Lugares', level: 'A2' },
  { it: 'Aeroporto', es: 'Aeropuerto', category: 'Lugares', level: 'A2' },
  { it: 'Madre', es: 'Madre', category: 'Familia', level: 'A1' },
  { it: 'Padre', es: 'Padre', category: 'Familia', level: 'A1' },
  { it: 'Fratello', es: 'Hermano', category: 'Familia', level: 'A1' },
  { it: 'Sorella', es: 'Hermana', category: 'Familia', level: 'A1' },
  { it: 'Nonno', es: 'Abuelo', category: 'Familia', level: 'A1' },
  { it: 'Nonna', es: 'Abuela', category: 'Familia', level: 'A1' },
  { it: 'Libro', es: 'Libro', category: 'Escuela', level: 'A1', example: 'Sto leggendo un libro interessante.' },
  { it: 'Scuola', es: 'Escuela', category: 'Escuela', level: 'A1' },
  { it: 'Studente', es: 'Estudiante', category: 'Escuela', level: 'A1' },
  { it: 'Professore', es: 'Profesor', category: 'Escuela', level: 'A1' },
  { it: 'Classe', es: 'Clase/Aula', category: 'Escuela', level: 'A1' },
  { it: 'Macchina', es: 'Coche', category: 'Transporte', level: 'A2' },
  { it: 'Treno', es: 'Tren', category: 'Transporte', level: 'A2', example: 'Il treno parte alle otto.' },
  { it: 'Aereo', es: 'Avión', category: 'Transporte', level: 'A2' },
  { it: 'Autobus', es: 'Autobús', category: 'Transporte', level: 'A1' },
  { it: 'Bicicletta', es: 'Bicicleta', category: 'Transporte', level: 'A1' },
  { it: 'Bello', es: 'Bonito/Hermoso', category: 'Adjetivos', level: 'A1', example: 'Che bello!' },
  { it: 'Grande', es: 'Grande', category: 'Adjetivos', level: 'A1' },
  { it: 'Piccolo', es: 'Pequeño', category: 'Adjetivos', level: 'A1' },
  { it: 'Buono', es: 'Bueno', category: 'Adjetivos', level: 'A1', example: 'Questo vino è buono.' },
  { it: 'Cattivo', es: 'Malo', category: 'Adjetivos', level: 'A1' },
  { it: 'Nuovo', es: 'Nuevo', category: 'Adjetivos', level: 'A1' },
  { it: 'Vecchio', es: 'Viejo/Antiguo', category: 'Adjetivos', level: 'A1' },
  { it: 'Caldo', es: 'Caliente/Caluroso', category: 'Adjetivos', level: 'A1' },
  { it: 'Freddo', es: 'Frío', category: 'Adjetivos', level: 'A1' },
]

const QUIZ: QuizQ[] = [
  {
    question: '¿Cómo se dice "Buenos días" en italiano?',
    options: ['Buonasera', 'Buongiorno', 'Arrivederci', 'Ciao'],
    correct: 1,
    explanation: '"Buongiorno" se usa durante la mañana. "Buonasera" es para la tarde y noche.'
  },
  {
    question: '¿Cuál es el artículo determinado masculino singular?',
    options: ['la', 'le', 'il', 'gli'],
    correct: 2,
    explanation: '"il" es el artículo masculino singular (il libro, il cane). "la" es femenino singular.'
  },
  {
    question: '"Io sono" equivale en español a:',
    options: ['Yo tengo', 'Yo voy', 'Yo soy / Yo estoy', 'Yo hago'],
    correct: 2,
    explanation: '"Essere" es el equivalente de ser/estar. Io sono = Yo soy / Yo estoy.'
  },
  {
    question: '¿Qué significa "Grazie mille"?',
    options: ['Mil palabras', 'Muchísimas gracias', 'Buenos días', 'Por favor'],
    correct: 1,
    explanation: '"Mille" = mil. La expresión es muy común para dar gracias de forma enfática.'
  },
  {
    question: '"Ho mangiato la pasta" está en el tiempo:',
    options: ['Presente', 'Futuro semplice', 'Imperfetto', 'Passato prossimo'],
    correct: 3,
    explanation: '"Ho mangiato" = he comido. El passato prossimo indica una acción pasada y completada.'
  },
  {
    question: '¿Cómo se dice "Yo tengo" en italiano?',
    options: ['Io sono', 'Io ho', 'Io faccio', 'Io vado'],
    correct: 1,
    explanation: '"Avere" = tener → io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno.'
  },
  {
    question: '"Andavo a scuola ogni giorno" usa el tiempo:',
    options: ['Presente', 'Passato prossimo', 'Imperfetto', 'Futuro semplice'],
    correct: 2,
    explanation: 'El imperfetto expresa acciones habituales o continuas en el pasado (= iba a la escuela cada día).'
  },
  {
    question: '¿Cuál es el plural de "il libro"?',
    options: ['la libri', 'i libri', 'gli libri', 'le libri'],
    correct: 1,
    explanation: 'Masculino plural: il → i (i libri). Gli se usa antes de vocales, z o s+consonante.'
  },
  {
    question: '¿Cómo suena la "c" en "ciao"?',
    options: ['Como "k"', 'Como "ch" española', 'Como "s"', 'Como "ts"'],
    correct: 1,
    explanation: 'La "c" antes de "i" o "e" suena como "ch" española. Antes de "a", "o", "u" suena como "k".'
  },
  {
    question: '"Mangerò" es la forma de "mangiare" en futuro para:',
    options: ['2ª persona plural', '3ª persona singular', '1ª persona singular', '1ª persona plural'],
    correct: 2,
    explanation: 'Futuro semplice: mangerò (yo), mangerai (tú), mangerà (él/ella), mangeremo (nosotros)...'
  },
]

// ─── Shared helpers ───────────────────────────────────────────────────────────

const levelColor: Record<string, string> = {
  A1: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  A2: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  B1: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400',
}

function Badge({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${className}`}>
      {children}
    </span>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A1F3A] dark:text-amber-50 mb-1">
      {children}
    </h2>
  )
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-amber-100/80 dark:border-slate-800 rounded-2xl shadow-sm ${className}`}>
      {children}
    </div>
  )
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function NavBar({ page, setPage, dark, setDark }: {
  page: Page
  setPage: (p: Page) => void
  dark: boolean
  setDark: (d: boolean) => void
}) {
  const [open, setOpen] = useState(false)
  const links: { key: Page; label: string }[] = [
    { key: 'inicio', label: 'Inicio' },
    { key: 'temas', label: 'Temas' },
    { key: 'buscador', label: 'Buscador' },
    { key: 'quiz', label: 'Quiz' },
    { key: 'resumenes', label: 'Resúmenes' },
  ]

  return (
    <nav className="no-print fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-[#0B0F1A]/95 backdrop-blur-md border-b border-amber-100 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-4">
        <button
          onClick={() => { setPage('inicio'); setOpen(false) }}
          className="flex items-center gap-2 shrink-0"
        >
          <span className="text-2xl leading-none">🇮🇹</span>
          <span className="font-serif font-bold text-lg text-[#1A1F3A] dark:text-amber-50 tracking-tight">
            ItaliaStudia
          </span>
        </button>

        <div className="hidden md:flex items-center gap-0.5">
          {links.map(l => (
            <button
              key={l.key}
              onClick={() => setPage(l.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                page === l.key
                  ? 'bg-[#C85A2A] text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#1A1F3A] dark:hover:text-white hover:bg-amber-50 dark:hover:bg-slate-800'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setDark(!dark)}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base"
            aria-label="Cambiar modo"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            <span className="text-lg">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-amber-100 dark:border-slate-800 bg-white dark:bg-[#0B0F1A] px-4 py-3 flex flex-col gap-1">
          {links.map(l => (
            <button
              key={l.key}
              onClick={() => { setPage(l.key); setOpen(false) }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                page === l.key
                  ? 'bg-[#C85A2A] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-800'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

// ─── Inicio ──────────────────────────────────────────────────────────────────

function InicioPage({ setPage }: { setPage: (p: Page) => void }) {
  const features: { icon: string; title: string; desc: string; page: Page; color: string }[] = [
    { icon: '📚', title: 'Temas', desc: 'Gramática, verbos, tiempos y más', page: 'temas', color: 'from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-amber-200 dark:border-amber-900/40' },
    { icon: '🔍', title: 'Buscador', desc: `${WORDS.length}+ palabras en tu idioma`, page: 'buscador', color: 'from-blue-50 to-sky-50 dark:from-blue-950/30 dark:to-sky-950/30 border-blue-200 dark:border-blue-900/40' },
    { icon: '✏️', title: 'Quiz', desc: 'Pon a prueba lo que sabes', page: 'quiz', color: 'from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-900/40' },
    { icon: '📄', title: 'Resúmenes', desc: 'Fichas listas para imprimir', page: 'resumenes', color: 'from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border-violet-200 dark:border-violet-900/40' },
  ]

  const tips = [
    { it: '"Non c\'è male"', es: '— No está mal (respuesta típica a "¿cómo estás?")' },
    { it: '"Dai!"', es: '— ¡Vamos! / ¡Venga! (expresión de ánimo o sorpresa)' },
    { it: '"Mamma mia!"', es: '— ¡Dios mío! / ¡Madre mía! (asombro)' },
  ]
  const [tipIdx] = useState(() => Math.floor(Math.random() * tips.length))

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16">
      {/* Hero */}
      <div className="mb-12 md:mb-16 relative">
        <div className="absolute -top-4 -left-4 w-40 h-40 rounded-full bg-[#009246]/5 blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#C85A2A]/5 blur-3xl pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-1.5 rounded-full overflow-hidden w-16">
              <div className="flex-1 bg-[#009246]" />
              <div className="flex-1 bg-white dark:bg-slate-400" />
              <div className="flex-1 bg-[#CE2B37]" />
            </div>
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Corso di italiano
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#1A1F3A] dark:text-amber-50 leading-[1.1] mb-5">
            Benvenuto! <br className="hidden md:block" />
            <span className="text-[#C85A2A]">Studia l'italiano</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed mb-8">
            Tu plataforma completa para aprender italiano — desde los primeros saludos hasta los tiempos verbales avanzados. Todo en español.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setPage('temas')}
              className="px-6 py-3 rounded-xl bg-[#C85A2A] text-white font-semibold text-sm shadow-md hover:bg-[#B54E22] active:scale-95 transition-all"
            >
              Empezar ahora →
            </button>
            <button
              onClick={() => setPage('quiz')}
              className="px-6 py-3 rounded-xl border border-amber-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#1A1F3A] dark:text-amber-50 font-semibold text-sm hover:bg-amber-50 dark:hover:bg-slate-800 active:scale-95 transition-all"
            >
              Hacer quiz
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { n: `${WORDS.length}+`, label: 'Palabras' },
          { n: '6', label: 'Temas' },
          { n: `${QUIZ.length}`, label: 'Preguntas' },
          { n: '5', label: 'Resúmenes' },
        ].map(s => (
          <Card key={s.label} className="p-5 text-center">
            <div className="text-3xl font-serif font-bold text-[#C85A2A]">{s.n}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium uppercase tracking-wide">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Feature cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {features.map(f => (
          <button
            key={f.page}
            onClick={() => setPage(f.page)}
            className={`text-left p-5 rounded-2xl border bg-gradient-to-br ${f.color} hover:shadow-md active:scale-[0.98] transition-all duration-150 group`}
          >
            <span className="text-3xl mb-3 block">{f.icon}</span>
            <div className="font-semibold text-[#1A1F3A] dark:text-amber-50 mb-1 group-hover:text-[#C85A2A] transition-colors">{f.title}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{f.desc}</div>
          </button>
        ))}
      </div>

      {/* Tip of the day */}
      <Card className="p-6 border-l-4 border-l-[#C85A2A]">
        <div className="text-xs font-semibold text-[#C85A2A] uppercase tracking-widest mb-3">Espressione del giorno</div>
        <div className="font-serif text-2xl text-[#1A1F3A] dark:text-amber-50 mb-2">{tips[tipIdx].it}</div>
        <div className="text-slate-500 dark:text-slate-400 text-sm">{tips[tipIdx].es}</div>
      </Card>
    </div>
  )
}

// ─── Temas ───────────────────────────────────────────────────────────────────

const TOPICS: { key: TopicKey; icon: string; title: string; subtitle: string; color: string }[] = [
  { key: 'gramatica', icon: '📖', title: 'Gramática', subtitle: 'Artículos, adjetivos y estructura', color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40' },
  { key: 'vocabulario', icon: '🗂️', title: 'Vocabulario', subtitle: 'Palabras esenciales por categoría', color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40' },
  { key: 'verbos', icon: '⚙️', title: 'Verbos', subtitle: 'Conjugaciones y verbos irregulares', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40' },
  { key: 'tiempos', icon: '⏱️', title: 'Tiempos verbales', subtitle: 'Presente, pasado, futuro y más', color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40' },
  { key: 'pronunciacion', icon: '🔊', title: 'Pronunciación', subtitle: 'Reglas de sonidos y acentos', color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40' },
  { key: 'ejercicios', icon: '✏️', title: 'Ejercicios', subtitle: 'Practica lo aprendido', color: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40' },
]

function GramaticaContent() {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-4">Artículos determinados</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-amber-50 dark:bg-slate-800/60">
                {['Número', 'Género', 'Artículo', 'Uso', 'Ejemplo'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-amber-100 dark:border-slate-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-50 dark:divide-slate-800">
              {[
                ['Singular', 'Masc.', 'il', 'Antes de consonante', 'il cane, il libro'],
                ['Singular', 'Masc.', 'lo', 'Antes de z, s+cons, gn, ps, x', 'lo studente, lo zio'],
                ['Singular', 'Masc.', "l'", 'Antes de vocal', "l'uomo, l'amico"],
                ['Singular', 'Fem.', 'la', 'Antes de consonante', 'la donna, la casa'],
                ['Singular', 'Fem.', "l'", 'Antes de vocal', "l'amica, l'ora"],
                ['Plural', 'Masc.', 'i', 'General masculino', 'i libri, i cani'],
                ['Plural', 'Masc.', 'gli', 'Antes de vocal, z, s+cons', 'gli studenti, gli uomini'],
                ['Plural', 'Fem.', 'le', 'Todos femeninos', 'le donne, le case'],
              ].map((row, i) => (
                <tr key={i} className="hover:bg-amber-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-4 py-3 text-slate-700 dark:text-slate-300 ${j === 2 ? 'font-mono text-[#C85A2A] font-semibold' : ''}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-4">Artículos indeterminados</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { art: 'un', gen: 'Masculino', uso: 'Antes de consonante o vocal', ej: 'un libro, un amico' },
            { art: 'uno', gen: 'Masculino', uso: 'Antes de z, s+cons, gn', ej: 'uno studente, uno zaino' },
            { art: 'una', gen: 'Femenino', uso: 'Antes de consonante', ej: 'una casa, una donna' },
            { art: "un'", gen: 'Femenino', uso: 'Antes de vocal', ej: "un'amica, un'ora" },
          ].map(r => (
            <div key={r.art} className="flex items-start gap-4 p-4 bg-amber-50/50 dark:bg-slate-800/40 rounded-xl border border-amber-100 dark:border-slate-700/50">
              <span className="font-mono text-2xl font-bold text-[#C85A2A] w-10 shrink-0">{r.art}</span>
              <div>
                <div className="font-medium text-sm text-[#1A1F3A] dark:text-amber-100">{r.gen}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.uso}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-1 italic">{r.ej}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-4">Concordancia de adjetivos</h3>
        <div className="space-y-3 text-sm">
          <p className="text-slate-600 dark:text-slate-400">Los adjetivos concuerdan en género y número con el sustantivo.</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-amber-50 dark:bg-slate-800/60">
                  {['', 'Masculino singular', 'Femenino singular', 'Masculino plural', 'Femenino plural'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-amber-100 dark:border-slate-700 text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-50 dark:divide-slate-800">
                {[
                  ['bello', 'il libro bello', 'la casa bella', 'i libri belli', 'le case belle'],
                  ['grande', 'un uomo grande', 'una donna grande', 'uomini grandi', 'donne grandi'],
                  ['italiano', 'un ragazzo italiano', 'una ragazza italiana', 'ragazzi italiani', 'ragazze italiane'],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-amber-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-mono text-[#C85A2A] font-semibold">{row[0]}</td>
                    {row.slice(1).map((c, j) => <td key={j} className="px-4 py-2 text-slate-600 dark:text-slate-300 italic text-xs">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-4">Preposiciones básicas</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { prep: 'di', es: 'de', ej: 'Il libro di Marco' },
            { prep: 'a', es: 'a / en', ej: 'Vado a Roma' },
            { prep: 'da', es: 'de / desde', ej: 'Vengo da Milano' },
            { prep: 'in', es: 'en', ej: 'Vivo in Italia' },
            { prep: 'con', es: 'con', ej: 'Parlo con Marco' },
            { prep: 'su', es: 'sobre / en', ej: 'Il libro è sul tavolo' },
            { prep: 'per', es: 'para / por', ej: 'Questo è per te' },
            { prep: 'tra/fra', es: 'entre', ej: 'Tra amici' },
          ].map(p => (
            <div key={p.prep} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-amber-100 dark:border-slate-800">
              <span className="font-mono font-bold text-[#C85A2A] text-base">{p.prep}</span>
              <span className="text-slate-500 dark:text-slate-400 text-xs ml-2">= {p.es}</span>
              <div className="text-xs text-slate-400 dark:text-slate-500 mt-1 italic">{p.ej}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function VocabularioContent() {
  const cats = [...new Set(WORDS.map(w => w.category))]
  const [active, setActive] = useState(cats[0])
  const filtered = WORDS.filter(w => w.category === active)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {cats.map(c => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              active === c
                ? 'bg-[#C85A2A] text-white'
                : 'bg-amber-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map(w => (
          <div key={w.it} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-amber-100 dark:border-slate-800 hover:border-[#C85A2A]/40 transition-colors">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-[#1A1F3A] dark:text-amber-50 text-lg font-serif">{w.it}</div>
                <div className="text-slate-600 dark:text-slate-400 text-sm mt-0.5">{w.es}</div>
                {w.example && (
                  <div className="text-xs text-slate-400 dark:text-slate-500 mt-2 italic">"{w.example}"</div>
                )}
              </div>
              <Badge className={levelColor[w.level]}>{w.level}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function VerbosContent() {
  const verbs = [
    {
      name: 'Essere (ser/estar)',
      forms: [
        ['io', 'sono', 'yo soy/estoy'],
        ['tu', 'sei', 'tú eres/estás'],
        ['lui/lei', 'è', 'él/ella es/está'],
        ['noi', 'siamo', 'nosotros somos/estamos'],
        ['voi', 'siete', 'vosotros sois/estáis'],
        ['loro', 'sono', 'ellos son/están'],
      ],
      note: 'Verbo auxiliar para tiempos compuestos y la voz pasiva.',
    },
    {
      name: 'Avere (tener)',
      forms: [
        ['io', 'ho', 'yo tengo'],
        ['tu', 'hai', 'tú tienes'],
        ['lui/lei', 'ha', 'él/ella tiene'],
        ['noi', 'abbiamo', 'nosotros tenemos'],
        ['voi', 'avete', 'vosotros tenéis'],
        ['loro', 'hanno', 'ellos tienen'],
      ],
      note: 'También usado como auxiliar para formar el passato prossimo.',
    },
    {
      name: 'Andare (ir)',
      forms: [
        ['io', 'vado', 'yo voy'],
        ['tu', 'vai', 'tú vas'],
        ['lui/lei', 'va', 'él/ella va'],
        ['noi', 'andiamo', 'nosotros vamos'],
        ['voi', 'andate', 'vosotros vais'],
        ['loro', 'vanno', 'ellos van'],
      ],
      note: 'Verbo irregular muy usado. Con essere en passato prossimo: sono andato/a.',
    },
    {
      name: 'Fare (hacer)',
      forms: [
        ['io', 'faccio', 'yo hago'],
        ['tu', 'fai', 'tú haces'],
        ['lui/lei', 'fa', 'él/ella hace'],
        ['noi', 'facciamo', 'nosotros hacemos'],
        ['voi', 'fate', 'vosotros hacéis'],
        ['loro', 'fanno', 'ellos hacen'],
      ],
      note: 'Muy frecuente: fare colazione (desayunar), fare una passeggiata (dar un paseo).',
    },
  ]
  const [sel, setSel] = useState(0)
  const v = verbs[sel]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {verbs.map((v, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              sel === i
                ? 'bg-[#C85A2A] text-white'
                : 'bg-amber-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-700'
            }`}
          >
            {v.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-1">{v.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{v.note}</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {v.forms.map(([pron, form, tr]) => (
            <div key={pron} className="flex items-center gap-4 px-4 py-3 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-xl">
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500 w-16 shrink-0">{pron}</span>
              <span className="font-mono font-semibold text-[#C85A2A] text-base flex-1">{form}</span>
              <span className="text-xs text-slate-400 dark:text-slate-500">{tr}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 bg-amber-50/60 dark:bg-slate-800/40 rounded-2xl border border-amber-100 dark:border-slate-700/50">
        <div className="font-semibold text-sm text-[#1A1F3A] dark:text-amber-100 mb-3">Verbos regulares — terminaciones</div>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          {[
            { end: '-ARE', ej: 'parlare', forms: ['parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano'] },
            { end: '-ERE', ej: 'scrivere', forms: ['scrivo', 'scrivi', 'scrive', 'scriviamo', 'scrivete', 'scrivono'] },
            { end: '-IRE', ej: 'dormire', forms: ['dormo', 'dormi', 'dorme', 'dormiamo', 'dormite', 'dormono'] },
          ].map(g => (
            <div key={g.end}>
              <div className="font-mono font-bold text-[#C85A2A] mb-1">{g.end} <span className="text-xs font-normal text-slate-400">({g.ej})</span></div>
              {['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'].map((p, i) => (
                <div key={p} className="flex gap-2 py-0.5">
                  <span className="text-slate-400 dark:text-slate-500 w-16 text-xs">{p}</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{g.forms[i]}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TiemposContent() {
  const tiempos = [
    {
      name: 'Presente indicativo',
      uso: 'Acciones habituales, estados actuales y verdades generales.',
      ejemplo_it: 'Ogni giorno mangio la pasta.',
      ejemplo_es: 'Cada día como pasta.',
      tag: 'Hábito / Estado',
    },
    {
      name: 'Passato prossimo',
      uso: 'Acciones pasadas y completadas, con relación con el presente.',
      ejemplo_it: 'Ieri ho mangiato una pizza.',
      ejemplo_es: 'Ayer comí una pizza.',
      tag: 'Pasado completado',
    },
    {
      name: 'Imperfetto',
      uso: 'Acciones habituales en el pasado, descripciones, estados y acciones interrumpidas.',
      ejemplo_it: 'Da bambino mangiavo sempre la pasta.',
      ejemplo_es: 'De niño siempre comía pasta.',
      tag: 'Pasado continuo',
    },
    {
      name: 'Futuro semplice',
      uso: 'Acciones futuras, predicciones e hipótesis.',
      ejemplo_it: 'Domani mangerò sushi.',
      ejemplo_es: 'Mañana comeré sushi.',
      tag: 'Futuro',
    },
    {
      name: 'Condizionale',
      uso: 'Condiciones, deseos, peticiones corteses.',
      ejemplo_it: 'Mangerei volentieri una pizza.',
      ejemplo_es: 'Comería de buena gana una pizza.',
      tag: 'Condicional',
    },
  ]

  return (
    <div className="space-y-4">
      {tiempos.map((t, i) => (
        <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-2xl">
          <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
            <h3 className="font-serif text-lg font-semibold text-[#1A1F3A] dark:text-amber-50">{t.name}</h3>
            <Badge className="bg-[#C85A2A]/10 text-[#C85A2A] dark:bg-[#C85A2A]/20">{t.tag}</Badge>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{t.uso}</p>
          <div className="bg-amber-50/60 dark:bg-slate-800/40 rounded-xl px-4 py-3 border-l-2 border-[#C85A2A]">
            <div className="font-serif text-base text-[#1A1F3A] dark:text-amber-100 italic mb-1">{t.ejemplo_it}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{t.ejemplo_es}</div>
          </div>
        </div>
      ))}

      <div className="p-5 bg-amber-50/50 dark:bg-slate-800/40 rounded-2xl border border-amber-100 dark:border-slate-700/50">
        <div className="font-semibold text-sm text-[#1A1F3A] dark:text-amber-100 mb-3">Passato prossimo — ¿con ESSERE o AVERE?</div>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-medium text-emerald-700 dark:text-emerald-400 mb-2 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-xs">✓</span>
              Con AVERE (transitivos)
            </div>
            {['Ho mangiato (comer)', 'Ho visto (ver)', 'Ho comprato (comprar)', 'Ho letto (leer)'].map(e => (
              <div key={e} className="text-slate-600 dark:text-slate-400 py-0.5 font-mono text-xs">{e}</div>
            ))}
          </div>
          <div>
            <div className="font-medium text-violet-700 dark:text-violet-400 mb-2 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center text-xs">★</span>
              Con ESSERE (movimiento/cambio)
            </div>
            {['Sono andato/a (ir)', 'Sono arrivato/a (llegar)', 'Sono partito/a (partir)', 'Sono nato/a (nacer)'].map(e => (
              <div key={e} className="text-slate-600 dark:text-slate-400 py-0.5 font-mono text-xs">{e}</div>
            ))}
            <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">* El participio concuerda con el sujeto.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PronunciacionContent() {
  const rules = [
    {
      title: 'Vocales — siempre claras',
      items: [
        { sym: 'A', desc: 'Como en español "casa"', ej: 'casa, pasta, arrivare' },
        { sym: 'E', desc: 'Abierta [ɛ] o cerrada [e]', ej: 'bello, verde, essere' },
        { sym: 'I', desc: 'Como en español "sí"', ej: 'libro, vino, cinema' },
        { sym: 'O', desc: 'Abierta [ɔ] o cerrada [o]', ej: 'sole, voce, mondo' },
        { sym: 'U', desc: 'Como en español "uno"', ej: 'uno, uomo, musica' },
      ],
    },
    {
      title: 'La C y la G',
      items: [
        { sym: 'C + e/i', desc: 'Suena como "ch" española', ej: 'ciao, cinema, cena' },
        { sym: 'C + a/o/u', desc: 'Suena como "k"', ej: 'casa, cosa, cucina' },
        { sym: 'CH', desc: 'Siempre suena "k"', ej: 'chiave, che, chiesa' },
        { sym: 'G + e/i', desc: 'Suena suave como "y" en "ya"', ej: 'gelato, giro, giorno' },
        { sym: 'G + a/o/u', desc: 'Suena como "g" española', ej: 'gatto, gusto, golf' },
        { sym: 'GH', desc: 'Siempre "g" suave', ej: 'ghetto, spaghetti' },
      ],
    },
    {
      title: 'Combinaciones especiales',
      items: [
        { sym: 'SC + e/i', desc: 'Como "sh" inglesa', ej: 'scena, sci, prosciutto' },
        { sym: 'SC + a/o/u', desc: 'Como "sk"', ej: 'scuola, scala, disco' },
        { sym: 'GN', desc: 'Como "ñ" española', ej: 'gnocchi, agnello, ogni' },
        { sym: 'GL + i', desc: 'Como "ll" castellana', ej: 'figlio, luglio, meglio' },
        { sym: 'Z', desc: '[ts] o [dz] según posición', ej: 'pizza [ts], zero [dz]' },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {rules.map(group => (
        <section key={group.title}>
          <h3 className="font-serif text-lg font-semibold text-[#1A1F3A] dark:text-amber-50 mb-3">{group.title}</h3>
          <div className="space-y-2">
            {group.items.map(item => (
              <div key={item.sym} className="flex items-start gap-4 p-3 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-xl">
                <span className="font-mono font-bold text-[#C85A2A] w-24 shrink-0 text-sm">{item.sym}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-700 dark:text-slate-300">{item.desc}</div>
                  <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 italic">{item.ej}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="p-5 bg-amber-50/60 dark:bg-slate-800/40 rounded-2xl border border-amber-200 dark:border-slate-700/50">
        <div className="font-semibold text-sm text-[#1A1F3A] dark:text-amber-100 mb-2">Consonantes dobles</div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
          Las consonantes dobles se pronuncian con más duración y énfasis. Cambian el significado de la palabra.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
          {[
            ['pala (pala)', 'palla (pelota)'],
            ['nono (noveno)', 'nonno (abuelo)'],
            ['caro (querido)', 'carro (carro)'],
          ].map(([a, b]) => (
            <div key={a} className="flex flex-col gap-1">
              <span className="text-slate-600 dark:text-slate-300">{a}</span>
              <span className="text-[#C85A2A]">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function EjerciciosContent() {
  // Exercise 1: Choose translation
  const ex1Words = WORDS.slice(0, 6)
  const [ex1Answers, setEx1Answers] = useState<Record<number, string>>({})
  const [ex1Checked, setEx1Checked] = useState(false)

  const shuffled = useMemo(() => [...ex1Words].sort(() => Math.random() - 0.5).map(w => w.es), [])

  // Exercise 2: Complete the verb
  const ex2 = [
    { sentence: 'Io ___ Marco. (essere)', answer: 'sono' },
    { sentence: 'Tu ___ una macchina. (avere)', answer: 'hai' },
    { sentence: 'Lei ___ a Roma. (andare)', answer: 'va' },
    { sentence: 'Noi ___ colazione. (fare)', answer: 'facciamo' },
  ]
  const [ex2Inputs, setEx2Inputs] = useState<string[]>(Array(ex2.length).fill(''))
  const [ex2Checked, setEx2Checked] = useState(false)

  return (
    <div className="space-y-8">
      {/* Exercise 1 */}
      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-1">Ejercicio 1 — Unir palabras</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Relaciona cada palabra italiana con su traducción al español.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Italiano</div>
            {ex1Words.map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-xl font-serif text-[#1A1F3A] dark:text-amber-50">
                  {w.it}
                </div>
                <select
                  value={ex1Answers[i] || ''}
                  onChange={e => setEx1Answers(a => ({ ...a, [i]: e.target.value }))}
                  disabled={ex1Checked}
                  className={`flex-1 px-3 py-2.5 rounded-xl border text-sm transition-colors outline-none ${
                    ex1Checked
                      ? ex1Answers[i] === w.es
                        ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400'
                        : 'border-red-400 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400'
                      : 'border-amber-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <option value="">— elegir —</option>
                  {shuffled.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setEx1Checked(true)}
            disabled={Object.keys(ex1Answers).length < ex1Words.length}
            className="px-5 py-2 bg-[#C85A2A] text-white rounded-xl text-sm font-medium hover:bg-[#B54E22] disabled:opacity-40 transition-colors"
          >
            Comprobar
          </button>
          {ex1Checked && (
            <button onClick={() => { setEx1Answers({}); setEx1Checked(false) }} className="px-5 py-2 bg-amber-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium hover:bg-amber-100 dark:hover:bg-slate-700">
              Reintentar
            </button>
          )}
        </div>
      </section>

      {/* Exercise 2 */}
      <section>
        <h3 className="font-serif text-xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-1">Ejercicio 2 — Conjugar verbos</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Completa con la forma correcta del verbo indicado.</p>
        <div className="space-y-3">
          {ex2.map((q, i) => {
            const isCorrect = ex2Inputs[i].trim().toLowerCase() === q.answer
            return (
              <div key={i} className="flex items-center gap-3 flex-wrap">
                <div className="flex-1 font-serif text-[#1A1F3A] dark:text-amber-100 text-sm min-w-[180px]">{q.sentence}</div>
                <input
                  value={ex2Inputs[i]}
                  onChange={e => {
                    const arr = [...ex2Inputs]; arr[i] = e.target.value; setEx2Inputs(arr)
                  }}
                  disabled={ex2Checked}
                  placeholder="Escribir..."
                  className={`w-36 px-3 py-2 rounded-xl border text-sm font-mono outline-none transition-colors ${
                    ex2Checked
                      ? isCorrect
                        ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                        : 'border-red-400 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300'
                      : 'border-amber-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:border-[#C85A2A]'
                  }`}
                />
                {ex2Checked && !isCorrect && (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">{q.answer}</span>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setEx2Checked(true)}
            disabled={ex2Inputs.some(v => !v.trim())}
            className="px-5 py-2 bg-[#C85A2A] text-white rounded-xl text-sm font-medium hover:bg-[#B54E22] disabled:opacity-40 transition-colors"
          >
            Comprobar
          </button>
          {ex2Checked && (
            <button onClick={() => { setEx2Inputs(Array(ex2.length).fill('')); setEx2Checked(false) }} className="px-5 py-2 bg-amber-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium hover:bg-amber-100 dark:hover:bg-slate-700">
              Reintentar
            </button>
          )}
        </div>
      </section>
    </div>
  )
}

function TemasPage() {
  const [active, setActive] = useState<TopicKey | null>(null)
  const topic = active ? TOPICS.find(t => t.key === active) : null

  const contentMap: Record<TopicKey, React.ReactNode> = {
    gramatica: <GramaticaContent />,
    vocabulario: <VocabularioContent />,
    verbos: <VerbosContent />,
    tiempos: <TiemposContent />,
    pronunciacion: <PronunciacionContent />,
    ejercicios: <EjerciciosContent />,
  }

  if (active && topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <button
          onClick={() => setActive(null)}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-[#C85A2A] transition-colors mb-6 group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          Volver a Temas
        </button>
        <div className="flex items-center gap-3 mb-8">
          <span className={`w-12 h-12 flex items-center justify-center rounded-2xl text-2xl ${topic.color}`}>{topic.icon}</span>
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#1A1F3A] dark:text-amber-50">{topic.title}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{topic.subtitle}</p>
          </div>
        </div>
        {contentMap[active]}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <SectionTitle>Temas de estudio</SectionTitle>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Elige un tema para empezar a aprender.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {TOPICS.map(t => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className="text-left p-6 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-2xl hover:border-[#C85A2A]/50 hover:shadow-md active:scale-[0.98] transition-all duration-150 group"
          >
            <span className={`w-12 h-12 flex items-center justify-center rounded-2xl text-2xl mb-4 ${t.color}`}>{t.icon}</span>
            <div className="font-serif font-semibold text-lg text-[#1A1F3A] dark:text-amber-50 mb-1 group-hover:text-[#C85A2A] transition-colors">{t.title}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{t.subtitle}</div>
            <div className="mt-4 text-xs font-medium text-[#C85A2A] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              Ver contenido →
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Buscador ─────────────────────────────────────────────────────────────────

function BuscadorPage() {
  const [query, setQuery] = useState('')
  const [catFilter, setCatFilter] = useState('Todas')
  const [levelFilter, setLevelFilter] = useState('Todos')

  const cats = ['Todas', ...new Set(WORDS.map(w => w.category))]
  const levels = ['Todos', 'A1', 'A2', 'B1']

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    return WORDS.filter(w => {
      const matchQ = !q || w.it.toLowerCase().includes(q) || w.es.toLowerCase().includes(q) || (w.example?.toLowerCase().includes(q))
      const matchCat = catFilter === 'Todas' || w.category === catFilter
      const matchLvl = levelFilter === 'Todos' || w.level === levelFilter
      return matchQ && matchCat && matchLvl
    })
  }, [query, catFilter, levelFilter])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <SectionTitle>Buscador de vocabulario</SectionTitle>
        <p className="text-slate-500 dark:text-slate-400 mt-1">{WORDS.length} palabras disponibles — busca en italiano o español.</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base">🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar palabra..."
            className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-700 rounded-2xl text-sm outline-none focus:border-[#C85A2A] transition-colors text-[#1A1F3A] dark:text-amber-50 placeholder-slate-400"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">✕</button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex flex-wrap gap-1.5">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  catFilter === c
                    ? 'bg-[#1A1F3A] dark:bg-amber-50 text-white dark:text-[#1A1F3A]'
                    : 'bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#C85A2A]/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 ml-auto">
            {levels.map(l => (
              <button
                key={l}
                onClick={() => setLevelFilter(l)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  levelFilter === l
                    ? 'bg-[#C85A2A] text-white'
                    : 'bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#C85A2A]/40'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 dark:text-slate-500 mb-4">{results.length} resultado{results.length !== 1 ? 's' : ''}</div>

      <div className="grid sm:grid-cols-2 gap-3">
        {results.length === 0 ? (
          <div className="sm:col-span-2 py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <div className="text-slate-400">No se encontraron resultados para "{query}"</div>
          </div>
        ) : results.map(w => (
          <div key={w.it} className="p-4 bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-xl hover:border-[#C85A2A]/40 transition-colors">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className="font-serif font-semibold text-[#1A1F3A] dark:text-amber-50 text-lg">{w.it}</span>
                <span className="mx-2 text-slate-300 dark:text-slate-600">·</span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">{w.es}</span>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <Badge className={levelColor[w.level]}>{w.level}</Badge>
                <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">{w.category}</Badge>
              </div>
            </div>
            {w.example && (
              <div className="text-xs text-slate-400 dark:text-slate-500 italic border-t border-amber-50 dark:border-slate-800 pt-2 mt-1">
                {w.example}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

function QuizPage() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUIZ.length).fill(null))
  const [finished, setFinished] = useState(false)

  const q = QUIZ[current]
  const score = answers.filter((a, i) => a === QUIZ[i].correct).length

  const handleSelect = (idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    const newAnswers = [...answers]
    newAnswers[current] = idx
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (current < QUIZ.length - 1) {
      setCurrent(c => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleReset = () => {
    setCurrent(0)
    setSelected(null)
    setAnswers(Array(QUIZ.length).fill(null))
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / QUIZ.length) * 100)
    const grade = pct >= 90 ? { label: 'Eccellente! 🏆', color: 'text-emerald-600 dark:text-emerald-400' }
      : pct >= 70 ? { label: 'Molto bene! 🌟', color: 'text-blue-600 dark:text-blue-400' }
      : pct >= 50 ? { label: 'Non c\'è male 📖', color: 'text-amber-600 dark:text-amber-400' }
      : { label: 'Devi studiare di più 💪', color: 'text-rose-600 dark:text-rose-400' }

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="text-6xl mb-6">{pct >= 70 ? '🎉' : '📚'}</div>
        <h2 className="font-serif text-4xl font-bold text-[#1A1F3A] dark:text-amber-50 mb-2">
          {score} / {QUIZ.length}
        </h2>
        <div className={`text-xl font-semibold mb-2 ${grade.color}`}>{grade.label}</div>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Has respondido correctamente {score} de {QUIZ.length} preguntas ({pct}%).</p>

        <div className="mb-8 space-y-2">
          {QUIZ.map((q, i) => {
            const correct = answers[i] === q.correct
            return (
              <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left ${correct ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50' : 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50'}`}>
                <span className={correct ? 'text-emerald-500' : 'text-red-500'}>{correct ? '✓' : '✗'}</span>
                <span className="flex-1 text-slate-700 dark:text-slate-300">{q.question}</span>
                {!correct && <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{q.options[q.correct]}</span>}
              </div>
            )
          })}
        </div>

        <button
          onClick={handleReset}
          className="px-8 py-3 bg-[#C85A2A] text-white rounded-xl font-semibold hover:bg-[#B54E22] active:scale-95 transition-all"
        >
          Repetir quiz
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <SectionTitle>Quiz de italiano</SectionTitle>
          <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
            {current + 1} / {QUIZ.length}
          </span>
        </div>
        <div className="w-full h-2 bg-amber-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#C85A2A] rounded-full transition-all duration-300"
            style={{ width: `${((current) / QUIZ.length) * 100}%` }}
          />
        </div>
      </div>

      <Card className="p-6 md:p-8 mb-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#C85A2A] mb-4">Pregunta {current + 1}</div>
        <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#1A1F3A] dark:text-amber-50 mb-6 leading-snug">
          {q.question}
        </h3>

        <div className="grid gap-3">
          {q.options.map((opt, i) => {
            const isSelected = selected === i
            const isCorrect = i === q.correct
            const showResult = selected !== null

            let style = 'border-amber-100 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#C85A2A]/50 hover:bg-amber-50/50 dark:hover:bg-slate-800/50 cursor-pointer'
            if (showResult) {
              if (isCorrect) style = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 cursor-default'
              else if (isSelected && !isCorrect) style = 'border-red-400 bg-red-50 dark:bg-red-950/40 cursor-default'
              else style = 'border-amber-100/50 dark:border-slate-800 opacity-60 cursor-default'
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`w-full text-left flex items-center gap-4 px-4 py-3.5 border rounded-xl transition-all duration-150 ${style}`}
              >
                <span className={`w-7 h-7 flex items-center justify-center rounded-full border text-xs font-bold shrink-0 transition-colors ${
                  showResult && isCorrect ? 'border-emerald-400 bg-emerald-400 text-white' :
                  showResult && isSelected && !isCorrect ? 'border-red-400 bg-red-400 text-white' :
                  'border-amber-200 dark:border-slate-600 text-slate-500 dark:text-slate-400'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{opt}</span>
              </button>
            )
          })}
        </div>
      </Card>

      {selected !== null && (
        <Card className={`p-5 mb-5 border-l-4 ${selected === q.correct ? 'border-l-emerald-400' : 'border-l-red-400'}`}>
          <div className={`text-sm font-semibold mb-1 ${selected === q.correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {selected === q.correct ? '✓ ¡Correcto!' : '✗ Incorrecto'}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">{q.explanation}</div>
        </Card>
      )}

      {selected !== null && (
        <button
          onClick={handleNext}
          className="w-full py-3.5 bg-[#C85A2A] text-white rounded-xl font-semibold hover:bg-[#B54E22] active:scale-[0.98] transition-all"
        >
          {current < QUIZ.length - 1 ? 'Siguiente pregunta →' : 'Ver resultados'}
        </button>
      )}
    </div>
  )
}

// ─── Resúmenes ────────────────────────────────────────────────────────────────

const SUMMARIES = [
  { id: 'articulos', label: 'Artículos' },
  { id: 'verbos', label: 'Verbos esenciales' },
  { id: 'tiempos', label: 'Tiempos verbales' },
  { id: 'vocabulario', label: 'Vocabulario A1' },
  { id: 'pronunciacion', label: 'Pronunciación' },
]

function PrintSheet({ id }: { id: string }) {
  if (id === 'articulos') return (
    <div className="print-sheet">
      <div className="print-header">
        <h2 className="font-serif text-2xl font-bold text-[#1A1F3A] dark:text-amber-50">Los artículos en italiano</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Resumen completo — ItaliaStudia</p>
      </div>
      <h3 className="font-semibold text-base text-[#1A1F3A] dark:text-amber-100 mb-3">Artículos determinados</h3>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr className="bg-amber-50 dark:bg-slate-800/60">
            {['Número', 'Género', 'Artículo', 'Uso', 'Ejemplo'].map(h => (
              <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-amber-200 dark:border-slate-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['Singular', 'M', 'il', 'Antes de consonante', 'il cane, il libro'],
            ['Singular', 'M', 'lo', 'Antes de z, s+cons, gn', 'lo studente, lo zio'],
            ['Singular', 'M', "l'", 'Antes de vocal', "l'uomo, l'amico"],
            ['Singular', 'F', 'la', 'Antes de consonante', 'la donna, la casa'],
            ['Singular', 'F', "l'", 'Antes de vocal', "l'amica, l'ora"],
            ['Plural', 'M', 'i', 'General masculino', 'i libri, i cani'],
            ['Plural', 'M', 'gli', 'Antes de vocal, z, s+cons', 'gli studenti, gli uomini'],
            ['Plural', 'F', 'le', 'Todos femeninos', 'le donne, le case'],
          ].map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2 border border-amber-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 ${j === 2 ? 'font-mono font-bold text-[#C85A2A]' : ''}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="font-semibold text-base text-[#1A1F3A] dark:text-amber-100 mb-3">Artículos indeterminados</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-amber-50 dark:bg-slate-800/60">
            {['Artículo', 'Género', 'Uso', 'Ejemplo'].map(h => (
              <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-amber-200 dark:border-slate-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['un', 'M', 'Antes de consonante o vocal', 'un libro, un amico'],
            ['uno', 'M', 'Antes de z, s+cons, gn', 'uno studente, uno zaino'],
            ['una', 'F', 'Antes de consonante', 'una casa, una donna'],
            ["un'", 'F', 'Antes de vocal', "un'amica, un'ora"],
          ].map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2 border border-amber-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 ${j === 0 ? 'font-mono font-bold text-[#C85A2A]' : ''}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  if (id === 'verbos') return (
    <div className="print-sheet">
      <div className="print-header">
        <h2 className="font-serif text-2xl font-bold text-[#1A1F3A] dark:text-amber-50">Verbos esenciales en italiano</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Presente indicativo — ItaliaStudia</p>
      </div>
      <div className="grid grid-cols-2 gap-6">
        {[
          { name: 'ESSERE (ser/estar)', forms: [['io','sono'],['tu','sei'],['lui/lei','è'],['noi','siamo'],['voi','siete'],['loro','sono']] },
          { name: 'AVERE (tener)', forms: [['io','ho'],['tu','hai'],['lui/lei','ha'],['noi','abbiamo'],['voi','avete'],['loro','hanno']] },
          { name: 'ANDARE (ir)', forms: [['io','vado'],['tu','vai'],['lui/lei','va'],['noi','andiamo'],['voi','andate'],['loro','vanno']] },
          { name: 'FARE (hacer)', forms: [['io','faccio'],['tu','fai'],['lui/lei','fa'],['noi','facciamo'],['voi','fate'],['loro','fanno']] },
        ].map(v => (
          <div key={v.name} className="mb-2">
            <div className="font-semibold text-sm text-[#C85A2A] mb-2 uppercase tracking-wide">{v.name}</div>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {v.forms.map(([p, f]) => (
                  <tr key={p}>
                    <td className="px-2 py-1.5 border border-amber-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 w-20">{p}</td>
                    <td className="px-2 py-1.5 border border-amber-100 dark:border-slate-700 font-mono font-semibold text-[#1A1F3A] dark:text-amber-50">{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  )

  if (id === 'tiempos') return (
    <div className="print-sheet">
      <div className="print-header">
        <h2 className="font-serif text-2xl font-bold text-[#1A1F3A] dark:text-amber-50">Tiempos verbales en italiano</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Resumen comparativo — ItaliaStudia</p>
      </div>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-amber-50 dark:bg-slate-800/60">
            {['Tiempo', 'Uso principal', 'Ejemplo italiano', 'Traducción'].map(h => (
              <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-amber-200 dark:border-slate-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['Presente', 'Hábitos, estados, verdades', 'Mangio pasta ogni giorno.', 'Como pasta todos los días.'],
            ['Passato prossimo', 'Acciones pasadas completadas', 'Ho mangiato la pizza.', 'Comí / He comido la pizza.'],
            ['Imperfetto', 'Pasado habitual o continuo', 'Da bambino mangiavo pasta.', 'De niño comía pasta.'],
            ['Futuro semplice', 'Acciones futuras, predicciones', 'Domani mangerò sushi.', 'Mañana comeré sushi.'],
            ['Condizionale', 'Deseos, hipótesis, cortesía', 'Mangerei volentieri.', 'Comería de buena gana.'],
          ].map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2.5 border border-amber-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 ${j === 0 ? 'font-semibold text-[#C85A2A]' : j === 2 ? 'italic text-xs' : 'text-xs'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-5 p-4 bg-amber-50/60 dark:bg-slate-800/40 rounded-xl border border-amber-200 dark:border-slate-700/50 text-sm">
        <div className="font-semibold text-[#C85A2A] mb-2">Passato prossimo — auxiliares</div>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <div className="font-medium text-slate-700 dark:text-slate-300 mb-1">Con AVERE (transitivos)</div>
            <div className="text-slate-500 font-mono">Ho parlato, Ho mangiato, Ho visto</div>
          </div>
          <div>
            <div className="font-medium text-slate-700 dark:text-slate-300 mb-1">Con ESSERE (movimiento/reflexivos)</div>
            <div className="text-slate-500 font-mono">Sono andato/a, Sono arrivato/a</div>
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'vocabulario') return (
    <div className="print-sheet">
      <div className="print-header">
        <h2 className="font-serif text-2xl font-bold text-[#1A1F3A] dark:text-amber-50">Vocabulario esencial A1</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Palabras fundamentales — ItaliaStudia</p>
      </div>
      {['Saludos', 'Cortesía', 'Comida', 'Números', 'Colores', 'Familia'].map(cat => {
        const words = WORDS.filter(w => w.category === cat && w.level === 'A1')
        if (!words.length) return null
        return (
          <div key={cat} className="mb-4">
            <div className="font-semibold text-sm text-[#C85A2A] uppercase tracking-wide mb-1.5">{cat}</div>
            <table className="w-full text-xs border-collapse">
              <tbody className="divide-y">
                {words.map(w => (
                  <tr key={w.it}>
                    <td className="px-3 py-1.5 border border-amber-100 dark:border-slate-700 font-semibold text-[#1A1F3A] dark:text-amber-50 w-1/3">{w.it}</td>
                    <td className="px-3 py-1.5 border border-amber-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 w-1/3">{w.es}</td>
                    <td className="px-3 py-1.5 border border-amber-100 dark:border-slate-700 text-slate-400 dark:text-slate-500 italic">{w.example || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </div>
  )

  if (id === 'pronunciacion') return (
    <div className="print-sheet">
      <div className="print-header">
        <h2 className="font-serif text-2xl font-bold text-[#1A1F3A] dark:text-amber-50">Guía de pronunciación italiana</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Reglas esenciales — ItaliaStudia</p>
      </div>
      <table className="w-full text-xs border-collapse mb-5">
        <thead>
          <tr className="bg-amber-50 dark:bg-slate-800/60">
            {['Sonido', 'Descripción', 'Ejemplos'].map(h => (
              <th key={h} className="text-left px-3 py-2 font-semibold text-slate-600 dark:text-slate-300 border border-amber-200 dark:border-slate-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['C + e/i', 'Suena como "ch" española', 'ciao, cinema, dolce, cena'],
            ['C + a/o/u', 'Suena como "k"', 'casa, cosa, cucina, cane'],
            ['CH', 'Siempre "k"', 'chiave, che, chiamare'],
            ['G + e/i', 'Suena suave como "y" en ya', 'gelato, giro, gentile'],
            ['G + a/o/u', '"g" española suave', 'gatto, golf, gusto'],
            ['GH', 'Siempre "g" suave', 'ghetto, spaghetti'],
            ['SC + e/i', '"sh" inglesa', 'scena, sci, prosciutto'],
            ['SC + a/o/u', '"sk"', 'scuola, scala, scopa'],
            ['GN', '"ñ" española', 'gnocchi, agnello, ogni'],
            ['GL + i', '"ll" castellana', 'figlio, luglio, meglio'],
            ['Z', '"ts" o "dz"', 'pizza [ts], zero [dz]'],
          ].map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2 border border-amber-100 dark:border-slate-700 ${j === 0 ? 'font-mono font-bold text-[#C85A2A] w-24' : 'text-slate-600 dark:text-slate-300'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-3 bg-amber-50/60 dark:bg-slate-800/40 rounded-xl border border-amber-200 dark:border-slate-700/50 text-xs">
        <div className="font-semibold text-[#C85A2A] mb-1">Consonantes dobles — importante</div>
        <p className="text-slate-600 dark:text-slate-400">Se pronuncian más largas y con más énfasis. Cambian el significado: <span className="font-mono">pala</span> (pala) vs <span className="font-mono">palla</span> (pelota), <span className="font-mono">nono</span> (noveno) vs <span className="font-mono">nonno</span> (abuelo).</p>
      </div>
    </div>
  )

  return null
}

function ResumenesPage() {
  const [active, setActive] = useState('articulos')

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="no-print mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionTitle>Resúmenes imprimibles</SectionTitle>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Fichas en formato A4 — listos para imprimir o exportar a PDF.</p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-5 py-3 bg-[#1A1F3A] dark:bg-amber-50 text-white dark:text-[#1A1F3A] rounded-xl font-semibold text-sm hover:bg-[#2A2F4A] dark:hover:bg-amber-100 active:scale-95 transition-all shrink-0"
        >
          <span>🖨️</span>
          Imprimir / PDF
        </button>
      </div>

      <div className="no-print flex flex-wrap gap-2 mb-8">
        {SUMMARIES.map(s => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              active === s.id
                ? 'bg-[#C85A2A] text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#C85A2A]/40'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Preview card */}
      <div className="no-print">
        <Card className="overflow-hidden">
          <div className="bg-amber-50/50 dark:bg-slate-800/30 border-b border-amber-100 dark:border-slate-700/50 px-6 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
              {SUMMARIES.find(s => s.id === active)?.label} — Vista previa A4
            </span>
          </div>
          <div className="p-6 overflow-auto max-h-[65vh]">
            <PrintSheet id={active} />
          </div>
        </Card>
      </div>

      {/* Actual print area */}
      <div className="hidden print:block">
        <PrintSheet id={active} />
      </div>
    </div>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>('inicio')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FAF8F2] dark:bg-[#0B0F1A] text-[#1A1F3A] dark:text-[#E8E4DC] transition-colors duration-200">
        <NavBar page={page} setPage={setPage} dark={dark} setDark={setDark} />
        <main className="pt-[60px]">
          {page === 'inicio' && <InicioPage setPage={setPage} />}
          {page === 'temas' && <TemasPage />}
          {page === 'buscador' && <BuscadorPage />}
          {page === 'quiz' && <QuizPage />}
          {page === 'resumenes' && <ResumenesPage />}
        </main>
      </div>
    </div>
  )
}
