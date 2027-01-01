import mermaid from 'mermaid';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

import React, { useState, useEffect, useRef } from 'react';
import {
    Send,
    Square,
    Mic,
    MicOff,
    Camera,
    X,
    Volume2,
    VolumeX,
    Bookmark,
    BookmarkCheck,
    Sparkles,
    BookOpen,
    Calculator,
    FlaskConical,
    Lightbulb,
    ListChecks,
    Menu,
    Trash2,
    Languages,
    GraduationCap,
    RefreshCw,
    HelpCircle,
    MessageSquare,
    Sun,
    Moon,
} from 'lucide-react';


// ==========================================
// 1. CONFIGURATION & LOCALIZATION DATA
// ==========================================
const LANGUAGES = [
    { code: 'te', name: 'Telugu', native: 'తెలుగు', speechLang: 'te-IN', welcome: 'స్వాగతం • Welcome!', greeting: 'నమస్కారం! ఈరోజు మీరు ఏ Maths లేదా Science డౌట్ అడగాలనుకుంటున్నారు?' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', speechLang: 'hi-IN', welcome: 'स्वागत है • Welcome!', greeting: 'नमस्ते! आज आप Maths या Science में क्या समझना चाहते हैं?' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', speechLang: 'ta-IN', welcome: 'வரவேற்கிறோம் • Welcome!', greeting: 'வணக்கம்! இன்று நீங்கள் எந்த Maths அல்லது Science சந்தேகத்தைக் கேட்க விரும்புகிறீர்கள்?' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', speechLang: 'kn-IN', welcome: 'ಸ್ವಾಗತ • Welcome!', greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ನೀವು ಯಾವ Maths ಅಥವಾ Science ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಲು ಬಯಸುತ್ತೀರಿ?' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം', speechLang: 'ml-IN', welcome: 'സ്വാഗതം • Welcome!', greeting: 'നമസ്കാരം! ഇന്ന് നിങ്ങൾക്ക് ഏത് Maths അല്ലെങ്കിൽ Science സംശയമാണ് ചോദിക്കേണ്ടത്?' },
    { code: 'en', name: 'English', native: 'English', speechLang: 'en-IN', welcome: 'Welcome!', greeting: 'Hello! Which Maths or Science concept can I help you master today?' },
];

const BOARDS = ['NCERT', 'CBSE', 'ICSE', 'State Board'];

const GRADES = [6, 7, 8, 9, 10, 11, 12];

const SAMPLE_PROMPTS = {
    Maths: {
        te: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 అనే quadratic equation ని సులభంగా ఎలా solve చేయాలి?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem అంటే ఏమిటి? ఒక real-life example తో వివరించండి.' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ ఎలా గుర్తుపెట్టుకోవాలి? (SOH CAH TOA)' },
        ],
        hi: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 इस quadratic equation को आसानी से कैसे solve करें?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem क्या है? एक real-life उदाहरण के साथ समझाएँ।' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ को आसानी से कैसे याद रखें?' },
        ],
        ta: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 என்ற quadratic equation-ஐ எளிதாக எப்படி solve செய்வது?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem என்றால் என்ன? ஒரு real-life உதாரணத்துடன் விளக்குங்கள்.' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ ஆகியவற்றை எளிதாக நினைவில் கொள்வது எப்படி?' },
        ],
        kn: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 ಈ quadratic equation ಅನ್ನು ಸುಲಭವಾಗಿ ಹೇಗೆ solve ಮಾಡುವುದು?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem ಎಂದರೇನು? ಒಂದು real-life ಉದಾಹರಣೆಯೊಂದಿಗೆ ವಿವರಿಸಿ.' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ ಗಳನ್ನು ಸುಲಭವಾಗಿ ನೆನಪಿಟ್ಟುಕೊಳ್ಳುವುದು ಹೇಗೆ?' },
        ],
        ml: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 എന്ന quadratic equation എളുപ്പത്തിൽ എങ്ങനെ solve ചെയ്യാം?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem എന്നാൽ എന്താണ്? ഒരു real-life ഉദാഹരണത്തിലൂടെ വിശദീകരിക്കാമോ?' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ എന്നിവ എളുപ്പത്തിൽ ഓർമ്മിക്കുന്നത് എങ്ങനെ?' },
        ],
        en: [
            { label: 'Quadratic Equations', text: 'How do I easily solve the quadratic equation x² - 5x + 6 = 0?' },
            { label: 'Pythagoras Theorem', text: 'Explain Pythagoras theorem with a simple real-life example.' },
            { label: 'Trigonometry Basics', text: 'What is the easiest trick to remember sin θ, cos θ, and tan θ?' },
        ],
    },
    Science: {
        te: [
            { label: 'Photosynthesis', text: 'Photosynthesis అంటే ఏమిటి? మొక్కలు ఆహారం ఎలా తయారు చేసుకుంటాయి?' },
            { label: "Newton's Laws", text: "Newton's 3 laws of motion ని రోజువారీ ఉదాహరణలతో వివరించండి." },
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) అంటే ఏమిటి? Circuit లో ఇది ఎలా పనిచేస్తుంది?" },
        ],
        hi: [
            { label: 'Photosynthesis', text: 'Photosynthesis क्या होता है? पौधे अपना भोजन कैसे बनाते हैं?' },
            { label: "Newton's Laws", text: "Newton's 3 laws of motion को रोज़मर्रा के उदाहरणों के साथ समझाएँ।" },
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) क्या है और यह circuit में कैसे काम करता है?" },
        ],
        ta: [
            { label: 'Photosynthesis', text: 'Photosynthesis என்றால் என்ன? தாவரங்கள் எப்படி உணவு தயாரிக்கின்றன?' },
            { label: "Newton's Laws", text: "Newton's 3 laws of motion-ஐ அன்றாட உதாரணங்களுடன் விளக்குங்கள்." },
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) என்றால் என்ன? இது circuit-ல் எப்படி செயல்படுகிறது?" },
        ],
        kn: [
            { label: 'Photosynthesis', text: 'Photosynthesis ಎಂದರೇನು? ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?' },
            { label: "Newton's Laws", text: "Newton's 3 laws of motion ಅನ್ನು ದೈನಂದಿನ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ವಿವರಿಸಿ." },
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) ಎಂದರೇನು? ಇದು circuit ನಲ್ಲಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?" },
        ],
        ml: [
            { label: 'Photosynthesis', text: 'Photosynthesis എന്നാൽ എന്താണ്? സസ്യങ്ങൾ എങ്ങനെയാണ് ആഹാരം ഉണ്ടാക്കുന്നത്?' },
            { label: "Newton's Laws", text: "Newton's 3 laws of motion നിത്യജീവിതത്തിലെ ഉദാഹരണങ്ങളിലൂടെ വിശദീകരിക്കാമോ?" },
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) എന്നാൽ എന്താണ്? ഇത് circuit-ൽ എങ്ങനെ പ്രവർത്തിക്കുന്നു?" },
        ],
        en: [
            { label: 'Photosynthesis', text: 'What is photosynthesis and how do plants make their food?' },
            { label: "Newton's Laws", text: "Explain Newton's 3 laws of motion with everyday examples." },
            { label: "Ohm's Law", text: "What is Ohm's Law (V = IR) and how does it work in a circuit?" },
        ],
    },
};

function MermaidDiagram({ chart, darkMode = false }) {
    const ref = useRef(null);
    const [svg, setSvg] = useState('');

    useEffect(() => {
        if (!chart) return;
        let cancelled = false;

        mermaid.initialize({
            startOnLoad: false,
            theme: darkMode ? 'dark' : 'default',
            securityLevel: 'loose',
        });

        const id = `mermaid-${Math.random().toString(36).slice(2, 9)}`;
        mermaid
            .render(id, chart.trim())
            .then(({ svg: rendered }) => {
                if (!cancelled) setSvg(rendered);
            })
            .catch(() => {
                if (!cancelled) setSvg('');
            });

        return () => {
            cancelled = true;
        };
    }, [chart, darkMode]);

    if (!svg) return null;

    return (
        <div
            ref={ref}
            className={`my-3 p-3 rounded-xl border overflow-x-auto flex justify-center ${darkMode
                ? 'bg-slate-950 border-slate-700'
                : 'bg-white border-slate-200'
                }`}
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}

function OhmsLawSim({ darkMode }) {
    const [voltage, setVoltage] = useState(12);
    const [resistance, setResistance] = useState(4);
    const current = (voltage / resistance).toFixed(2);

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Ohm&apos;s Law Lab: V = I × R</span>
                <span className={`px-2 py-0.5 rounded-full font-mono font-bold ${darkMode ? 'bg-teal-950 text-teal-300' : 'bg-teal-50 text-teal-700'}`}>
                    I = {current} A
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Voltage (V)</span>
                        <span className="font-mono font-semibold">{voltage} V</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="24"
                        value={voltage}
                        onChange={(e) => setVoltage(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                    />
                </label>

                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Resistance (R)</span>
                        <span className="font-mono font-semibold">{resistance} Ω</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="20"
                        value={resistance}
                        onChange={(e) => setResistance(Number(e.target.value))}
                        className="w-full accent-teal-500"
                    />
                </label>
            </div>

            {/* Live Circuit Indicator */}
            <div className="flex items-center justify-center pt-1">
                <svg viewBox="0 0 260 90" className="w-full max-w-xs h-24">
                    <rect x="20" y="15" width="220" height="60" rx="8" fill="none" stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="2.5" />
                    {/* Battery */}
                    <line x1="20" y1="35" x2="20" y2="55" stroke={darkMode ? '#0f172a' : '#ffffff'} strokeWidth="6" />
                    <line x1="12" y1="40" x2="28" y2="40" stroke="#6366f1" strokeWidth="3" />
                    <line x1="16" y1="50" x2="24" y2="50" stroke="#6366f1" strokeWidth="3" />
                    {/* Bulb Brightness scales with Current */}
                    <circle
                        cx="130"
                        cy="15"
                        r="12"
                        fill="#f59e0b"
                        fillOpacity={Math.min(1, Number(current) / 6)}
                        stroke={darkMode ? '#cbd5e1' : '#334155'}
                        strokeWidth="2"
                    />
                    <text x="130" y="45" textAnchor="middle" fontSize="11" fill={darkMode ? '#cbd5e1' : '#334155'}>
                        I = {voltage} / {resistance} = {current} A
                    </text>
                </svg>
            </div>
        </div>
    );
}

function QuadraticSim({ darkMode }) {
    const [a, setA] = useState(1);
    const [b, setB] = useState(-2);
    const [c, setC] = useState(-3);

    // Map math coordinates [-10..10] to SVG [0..240, 0..160]
    const w = 240, h = 160;
    const toX = (x) => ((x + 8) / 16) * w;
    const toY = (y) => h - ((y + 10) / 22) * h;

    const points = [];
    for (let x = -8; x <= 8; x += 0.25) {
        const y = a * x * x + b * x + c;
        if (y >= -12 && y <= 14) {
            points.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }
    }

    const disc = b * b - 4 * a * c;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold">
                    y = {a}x² {b >= 0 ? `+ ${b}` : b}x {c >= 0 ? `+ ${c}` : c}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                    {disc > 0 ? '2 Real Roots' : disc === 0 ? '1 Real Root' : 'No Real Roots'} (D = {disc})
                </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
                {[
                    { label: 'a', val: a, set: setA, min: -3, max: 3, step: 0.5 },
                    { label: 'b', val: b, set: setB, min: -6, max: 6, step: 1 },
                    { label: 'c', val: c, set: setC, min: -6, max: 6, step: 1 },
                ].map((ctrl) => (
                    <label key={ctrl.label} className="space-y-1">
                        <div className="flex justify-between font-mono">
                            <span>{ctrl.label}</span>
                            <span>{ctrl.val}</span>
                        </div>
                        <input
                            type="range"
                            min={ctrl.min}
                            max={ctrl.max}
                            step={ctrl.step}
                            value={ctrl.val}
                            onChange={(e) => ctrl.set(Number(e.target.value))}
                            className="w-full accent-indigo-500"
                        />
                    </label>
                ))}
            </div>

            <div className="flex justify-center">
                <svg viewBox={`0 0 ${w} ${h}`} className={`w-full max-w-xs h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    {/* Axes */}
                    <line x1={0} y1={toY(0)} x2={w} y2={toY(0)} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <line x1={toX(0)} y1={0} x2={toX(0)} y2={h} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    {/* Parabola */}
                    {points.length > 1 && (
                        <polyline fill="none" stroke="#14b8a6" strokeWidth="2.2" points={points.join(' ')} />
                    )}
                </svg>
            </div>
        </div>
    );
}

function SimulationCard({ type, darkMode = false }) {
    const cleanType = (type || '').trim().toLowerCase();

    return (
        <div
            className={`my-3 p-3.5 rounded-xl border ${darkMode
                ? 'bg-slate-950/90 border-slate-700 text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
        >
            {cleanType === 'ohms-law' && <OhmsLawSim darkMode={darkMode} />}
            {cleanType === 'quadratic' && <QuadraticSim darkMode={darkMode} />}
        </div>
    );
}

// ==========================================
// 2. RICH MESSAGE FORMATTER & QUIZ CARD
// ==========================================
function FormattedMessage({ text, darkMode = false }) {
    // Fix unescaped '&' inside \text{...} which breaks KaTeX and turns equations red
    const safeText = (text || '').replace(
        /\\text\{([^}]*)\}/g,
        (match, inner) => `\\text{${inner.replace(/(?<!\\)&/g, '\\&')}}`
    );

    return (
        <div
            className={`text-sm leading-relaxed space-y-2 break-words [&_.katex-display]:my-2.5 [&_.katex-display]:block [&_.katex-display]:w-full [&_.katex-display]:text-center [&_.katex-display]:overflow-x-auto ${darkMode ? 'text-slate-200 [&_.katex]:text-slate-100' : 'text-slate-700'
                }`}
        >
            <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    table: ({ node, ...props }) => (
                        <div className="overflow-x-auto my-3">
                            <table
                                className={`w-full text-xs text-left border-collapse rounded-lg border ${darkMode ? 'border-slate-700' : 'border-slate-200'
                                    }`}
                                {...props}
                            />
                        </div>
                    ),
                    thead: ({ node, ...props }) => (
                        <thead
                            className={
                                darkMode
                                    ? 'bg-slate-800 text-indigo-300 font-semibold'
                                    : 'bg-indigo-50 text-indigo-950 font-semibold'
                            }
                            {...props}
                        />
                    ),
                    th: ({ node, ...props }) => (
                        <th
                            className={`px-3 py-2 border ${darkMode ? 'border-slate-700' : 'border-slate-200'
                                }`}
                            {...props}
                        />
                    ),
                    td: ({ node, ...props }) => (
                        <td
                            className={`px-3 py-2 border align-top ${darkMode ? 'border-slate-700 text-slate-200' : 'border-slate-200 text-slate-700'
                                }`}
                            {...props}
                        />
                    ),
                    h1: ({ node, ...props }) => (
                        <h1
                            className={`text-base font-bold mt-3 mb-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-950'
                                }`}
                            {...props}
                        />
                    ),
                    h2: ({ node, ...props }) => (
                        <h2
                            className={`text-sm font-bold mt-3 mb-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-950'
                                }`}
                            {...props}
                        />
                    ),
                    h3: ({ node, ...props }) => (
                        <h3
                            className={`text-sm font-semibold mt-2 mb-1 ${darkMode ? 'text-teal-300' : 'text-indigo-900'
                                }`}
                            {...props}
                        />
                    ),
                    hr: () => (
                        <hr className={`my-2 ${darkMode ? 'border-slate-700' : 'border-slate-200'}`} />
                    ),
                    strong: ({ node, ...props }) => (
                        <strong
                            className={`font-semibold ${darkMode ? 'text-indigo-300' : 'text-indigo-950'
                                }`}
                            {...props}
                        />
                    ),
                    code: ({ node, inline, className, children, ...props }) => {
                        const langMatch = /language-(\w+)/.exec(className || '');
                        const lang = langMatch ? langMatch[1] : '';

                        if (!inline && lang === 'mermaid') {
                            return <MermaidDiagram chart={String(children)} darkMode={darkMode} />;
                        }

                        if (!inline && lang === 'simulation') {
                            return <SimulationCard darkMode={darkMode} type={String(children)} />;
                        }

                        return (
                            <code
                                className={`px-1.5 py-0.5 rounded font-mono text-[0.9em] ${darkMode
                                    ? 'bg-slate-800 text-teal-300'
                                    : 'bg-indigo-50 text-indigo-700'
                                    }`}
                                {...props}
                            >
                                {children}
                            </code>
                        );
                    },
                    ul: ({ node, ...props }) => <ul className="list-disc pl-5 space-y-1 my-1" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal pl-5 space-y-2 my-1 w-full" {...props} />,
                    li: ({ node, ...props }) => <li className="w-full" {...props} />,
                }}
            >
                {safeText}
            </ReactMarkdown>
        </div>
    );
}

function QuizCard({ rawText, onNextQuestion, darkMode = false }) {
    const [selectedIdx, setSelectedIdx] = useState(null);

    let quiz = null;
    try {
        // 1. Try fenced ```json ... ``` block first
        const fenced = rawText.match(/```json\s*([\s\S]*?)```/i);
        // 2. Otherwise grab the first { ... } JSON object anywhere in the text
        const braced = rawText.match(/\{[\s\S]*\}/);
        const jsonStr = fenced ? fenced[1].trim() : braced ? braced[0].trim() : rawText.trim();
        quiz = JSON.parse(jsonStr);
    } catch {
        return <FormattedMessage text={rawText} darkMode={darkMode} />;
    }

    if (!quiz || !Array.isArray(quiz.options)) {
        return <FormattedMessage text={rawText} darkMode={darkMode} />;
    }

    const isAnswered = selectedIdx !== null;
    const isCorrect = selectedIdx === quiz.correctIndex;

    return (
        <div className="space-y-3">
            <div className={`text-sm font-medium ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                <FormattedMessage text={quiz.question} darkMode={darkMode} />
            </div>

            <div className="space-y-2">
                {quiz.options.map((opt, idx) => {
                    let btnStyle = darkMode
                        ? 'border-slate-700 bg-slate-800 hover:border-indigo-400 hover:bg-slate-700/80 text-slate-200'
                        : 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';

                    if (isAnswered) {
                        if (idx === quiz.correctIndex) {
                            btnStyle = darkMode
                                ? 'border-emerald-500 bg-emerald-950/60 text-emerald-200 font-semibold'
                                : 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (idx === selectedIdx) {
                            btnStyle = darkMode
                                ? 'border-rose-500 bg-rose-950/60 text-rose-200'
                                : 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                            btnStyle = darkMode
                                ? 'border-slate-800 bg-slate-900 text-slate-500 opacity-75'
                                : 'border-slate-100 bg-slate-50 text-slate-400 opacity-75';
                        }
                    }

                    return (
                        <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => setSelectedIdx(idx)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${btnStyle}`}
                        >
                            <FormattedMessage text={opt} darkMode={darkMode} />
                        </button>
                    );
                })}
            </div>

            {isAnswered && (
                <div
                    className={`p-3 rounded-xl text-xs leading-relaxed border ${isCorrect
                        ? darkMode
                            ? 'bg-emerald-950/50 border-emerald-800 text-emerald-200'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : darkMode
                            ? 'bg-amber-950/50 border-amber-800 text-amber-200'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                >
                    <p className="font-bold mb-1">
                        {isCorrect ? '🎉 Correct! Great job!' : '💡 Not quite — here is the explanation:'}
                    </p>
                    <FormattedMessage text={quiz.explanation} darkMode={darkMode} />
                    <button
                        onClick={onNextQuestion}
                        className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        Next Practice Question →
                    </button>
                </div>
            )}
        </div>
    );
}

// ==========================================
// 3. MAIN APPLICATION COMPONENT
// ==========================================
export default function VidyaMitraTutor() {
    // Splash screen state
    const [showSplash, setShowSplash] = useState(true);
    const [splashPhase, setSplashPhase] = useState('orbit'); // 'orbit' -> 'converge' -> 'welcome'

    // Settings state
    const [selectedLang, setSelectedLang] = useState(() => {
        try {
            const savedCode = localStorage.getItem('vidyamitra_language');
            if (savedCode) {
                const found = LANGUAGES.find((l) => l.code === savedCode);
                if (found) return found;
            }
        } catch {
            // Ignore storage errors
        }
        return LANGUAGES.find((l) => l.code === 'kn') || LANGUAGES[3]; // Kannada default
    });

    const [board, setBoard] = useState(() => {
        try {
            const saved = localStorage.getItem('vidyamitra_board');
            return BOARDS.includes(saved) ? saved : 'NCERT';
        } catch {
            return 'NCERT';
        }
    });

    const [grade, setGrade] = useState(10);
    const [subject, setSubject] = useState('Maths');
    const [codeMix, setCodeMix] = useState(false);
    const [voiceMode, setVoiceMode] = useState(false);
    const voiceModeRef = useRef(false);
    const [tutorMode, setTutorMode] = useState('direct'); // 'direct' | 'socratic' | 'guided' | 'quiz'
    const abortControllerRef = useRef(null);
    const stoppedByUserRef = useRef(false);
    const [sidebarTab, setSidebarTab] = useState('settings'); // 'settings' | 'saved'

    const stopGeneration = () => {
        stoppedByUserRef.current = true;
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
        setIsLoading(false);
    };

    // Dark Theme (default ON for first-time visitors)
    const [darkMode, setDarkMode] = useState(() => {
        try {
            const saved = localStorage.getItem('vidyamitra_theme');
            return saved ? saved === 'dark' : true;
        } catch {
            return true;
        }
    });

    // Chat state
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [failedRequest, setFailedRequest] = useState(null);

    // Image upload state (Snap-and-Solve)
    const [imagePreview, setImagePreview] = useState(null);
    const [imageBase64, setImageBase64] = useState(null);
    const fileInputRef = useRef(null);

    // Voice & TTS state
    const [isListening, setIsListening] = useState(false);
    const [speakingMsgId, setSpeakingMsgId] = useState(null);
    const recognitionRef = useRef(null);

    // Saved Doubts / Bookmarks (localStorage)
    const [savedDoubts, setSavedDoubts] = useState(() => {
        try {
            const stored = localStorage.getItem('vidyamitra_saved_doubts');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Start open on desktop (>= 1024px), closed on mobile
    const [sidebarOpen, setSidebarOpen] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
    );

    const [showUpdates, setShowUpdates] = useState(false);

    const messagesEndRef = useRef(null);

    // Persist board
    useEffect(() => {
        try {
            localStorage.setItem('vidyamitra_board', board);
        } catch {
            // Ignore storage quota errors
        }
    }, [board]);

    // Persist language
    useEffect(() => {
        try {
            localStorage.setItem('vidyamitra_language', selectedLang.code);
        } catch {
            // Ignore storage quota errors
        }
    }, [selectedLang]);

    // Persist theme
    useEffect(() => {
        try {
            localStorage.setItem('vidyamitra_theme', darkMode ? 'dark' : 'light');
        } catch {
            // Ignore storage quota errors
        }
    }, [darkMode]);

    // Sync Hands-Free Voice Mode ref & clean up when turned off
    useEffect(() => {
        voiceModeRef.current = voiceMode;
        if (!voiceMode) {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch { }
            }
            setIsListening(false);
            setSpeakingMsgId(null);
        }
    }, [voiceMode]);

    // Splash screen timeline
    useEffect(() => {
        const t1 = setTimeout(() => setSplashPhase('converge'), 1800);
        const t2 = setTimeout(() => setSplashPhase('welcome'), 3000);
        const t3 = setTimeout(() => setShowSplash(false), 4500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, []);

    // Load Google Fonts for Indic scripts dynamically
    useEffect(() => {
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }, []);

    // Persist saved doubts
    useEffect(() => {
        try {
            localStorage.setItem('vidyamitra_saved_doubts', JSON.stringify(savedDoubts));
        } catch {
            // Ignore storage quota errors
        }
    }, [savedDoubts]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    // Stop speech when unmounting
    useEffect(() => {
        return () => {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch { }
            }
        };
    }, []);

    const retryMessage = (aiMsgId) => {
        if (isLoading) return;

        const msgIndex = messages.findIndex((m) => m.id === aiMsgId);
        if (msgIndex <= 0) return;

        // Find the user message right before this AI reply
        let userMsg = null;
        for (let i = msgIndex - 1; i >= 0; i--) {
            if (messages[i].role === 'user') {
                userMsg = messages[i];
                break;
            }
        }
        if (!userMsg) return;

        // Remove the old truncated AI message (and anything after it)
        setMessages((prev) => prev.slice(0, msgIndex));

        // Re-send the same question (small timeout ensures state updates cleanly)
        setTimeout(() => {
            sendMessage(userMsg.text);
        }, 0);
    };

    // ==========================================
    // 4. ASP.NET CORE BACKEND INTEGRATION
    // ==========================================
    
    const sendMessage = async (overrideText) => {
        const textToSend = (overrideText !== undefined ? overrideText : input).trim();
        if (!textToSend && !imageBase64) return;
        setErrorMsg('');

        const userMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: textToSend || 'Please look at this problem image and help me solve it.',
            image: imagePreview,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        const currentBase64 = imageBase64;

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setImagePreview(null);
        setImageBase64(null);
        setIsLoading(true);

        // Setup AbortController for Stop button + 45s timeout
        stoppedByUserRef.current = false;
        const controller = new AbortController();
        abortControllerRef.current = controller;
        const timeoutId = setTimeout(() => controller.abort(), 45000);

        try {
            const apiBase = import.meta.env.VITE_API_URL || '';
            const history = messages.map((m) => ({
                role: m.role, // 'user' or 'assistant'
                text: m.text,
            }));

            const response = await fetch(`${apiBase}/api/tutor/ask`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: controller.signal,
                body: JSON.stringify({
                    question: `[${board} Class ${grade} ${subject}] ${userMessage.text}`,
                    language: selectedLang.name,
                    subject: subject,
                    board: board,
                    codeMixMode: codeMix,
                    tutorMode: tutorMode,
                    imageBase64: currentBase64,
                    history: history,
                }),
            });

            clearTimeout(timeoutId);
            abortControllerRef.current = null;

            if (!response.ok) {
                if (response.status === 429 || response.status === 503) {
                    throw new Error('VidyaMitraAI Server is busy right now. Please try again in a few seconds.');
                }
                throw new Error('VidyaMitraAI Server is busy. Please try again in a moment.');
            }
            
            const data = await response.json();
            const aiMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                text: data.answer,
                isTruncated: Boolean(data.isTruncated),
                lang: selectedLang.name,
                subject,
                grade,
                board,
                mode: tutorMode,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            setMessages((prev) => [...prev, aiMessage]);

            // Hands-Free Voice Mode: auto-speak reply and re-open mic when done
            if (voiceModeRef.current && window.speechSynthesis) {
                window.speechSynthesis.cancel();

                const cleanText = aiMessage.text
                    .replace(/```json[\s\S]*?```/gi, 'Here is a practice quiz question for you.')
                    .replace(/\$\$?[\s\S]*?\$\$?/g, '')
                    .replace(/[*`#]/g, '')
                    .replace(/విద్యామిత్ర/g, 'విద్యా మిత్ర')
                    .trim();

                const utterance = new SpeechSynthesisUtterance(cleanText);
                utterance.lang = selectedLang.speechLang;
                utterance.rate = 0.95;

                utterance.onend = () => {
                    setSpeakingMsgId(null);
                    if (voiceModeRef.current) {
                        setTimeout(() => toggleVoiceInput(), 350);
                    }
                };

                utterance.onerror = () => {
                    setSpeakingMsgId(null);
                };

                setSpeakingMsgId(aiMessage.id);
                window.speechSynthesis.speak(utterance);
            }
        } catch (err) {
            clearTimeout(timeoutId);
            abortControllerRef.current = null;

            // If user clicked Stop manually, show a calm message and don't log an error
            if (err.name === 'AbortError' && stoppedByUserRef.current) {
                setErrorMsg('Response stopped.');
                setFailedRequest({
                    text: userMessage.text,
                    base64: currentBase64,
                    preview: userMessage.image,
                });
                return;
            }

            const isTimeout = err.name === 'AbortError';
            const isOffline = !navigator.onLine;

            setErrorMsg(
                isOffline
                    ? 'No internet connection. Please check your network and tap Retry.'
                    : isTimeout
                        ? 'Request took too long on your connection. Please tap Retry.'
                        : err.message || 'VidyaMitraAI Server is busy right now. Please try again in a moment.'
            );

            // Save the failed request so the user can retry without retyping
            setFailedRequest({
                text: userMessage.text,
                base64: currentBase64,
                preview: userMessage.image,
            });
            console.error('Tutor API error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    // ==========================================
    // 5. IMAGE UPLOAD (SNAP-AND-SOLVE)
    // ==========================================
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setErrorMsg('Please select a valid image file (PNG, JPG, etc.).');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const dataUrl = reader.result;
            setImagePreview(dataUrl);
            setImageBase64(dataUrl);
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    // ==========================================
    // 6. VOICE INPUT (WEB SPEECH API)
    // ==========================================
    const toggleVoiceInput = () => {
        if (isListening && recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setErrorMsg('Voice input is not supported in this browser. Try Chrome or Edge, or type your doubt.');
            return;
        }

        try {
            const recognition = new SpeechRecognition();
            recognition.lang = selectedLang.speechLang;
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => {
                setIsListening(true);
                setErrorMsg('');
            };

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (voiceModeRef.current) {
                    sendMessage(transcript);
                } else {
                    setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
                }
            };

            recognition.onerror = () => {
                setIsListening(false);
                setErrorMsg('Could not capture voice. Please speak clearly or type your question.');
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
            recognition.start();
        } catch {
            setIsListening(false);
            setErrorMsg('Unable to start microphone.');
        }
    };

    // ==========================================
    // 7. READ ALOUD (TEXT-TO-SPEECH)
    // ==========================================
    const toggleSpeak = (msg) => {
        if (!window.speechSynthesis) {
            setErrorMsg('Read-aloud is not supported in this browser.');
            return;
        }

        if (speakingMsgId === msg.id) {
            window.speechSynthesis.cancel();
            setSpeakingMsgId(null);
            return;
        }

        window.speechSynthesis.cancel();
        const cleanText = msg.text
            .replace(/[*`#]/g, '')
            .replace(/విద్యామిత్ర/g, 'విద్యా మిత్ర');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = selectedLang.speechLang;
        utterance.rate = 0.95;

        utterance.onend = () => setSpeakingMsgId(null);
        utterance.onerror = () => setSpeakingMsgId(null);

        setSpeakingMsgId(msg.id);
        window.speechSynthesis.speak(utterance);
    };

    // ==========================================
    // 8. SAVE / BOOKMARK DOUBTS
    // ==========================================
    const isSaved = (msgId) => savedDoubts.some((item) => item.id === msgId);

    const toggleSaveDoubt = (msg) => {
        if (isSaved(msg.id)) {
            setSavedDoubts((prev) => prev.filter((item) => item.id !== msg.id));
        } else {
            const preview = msg.text.slice(0, 90) + (msg.text.length > 90 ? '...' : '');
            setSavedDoubts((prev) => [
                {
                    id: msg.id,
                    title: `${msg.board || board} • Class ${msg.grade || grade} • ${msg.subject || subject}`,
                    preview,
                    fullText: msg.text,
                    lang: msg.lang || selectedLang.name,
                    timestamp: msg.timestamp,
                },
                ...prev,
            ]);
        }
    };

    const deleteSavedDoubt = (id) => {
        setSavedDoubts((prev) => prev.filter((item) => item.id !== id));
    };

    const clearChat = () => {
        setMessages([]);
        setErrorMsg('');
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        setSpeakingMsgId(null);
    };

    const activeSamples = SAMPLE_PROMPTS[subject][selectedLang.code] || SAMPLE_PROMPTS[subject].en;

    // ==========================================
    // ANIMATED SPLASH SCREEN (unchanged)
    // ==========================================
    if (showSplash) {
        const orbitingItems = [
            { text: '∑', label: 'Maths', color: 'text-amber-400', delay: '0s', angle: 0 },
            { text: 'E=mc²', label: 'Physics', color: 'text-cyan-400', delay: '0.2s', angle: 51 },
            { text: '⚛', label: 'Science', color: 'text-indigo-400', delay: '0.4s', angle: 102 },
            { text: '6', label: 'Class 6', color: 'text-emerald-400', delay: '0.1s', angle: 153 },
            { text: '10', label: 'Class 10', color: 'text-teal-400', delay: '0.3s', angle: 204 },
            { text: '12', label: 'Class 12', color: 'text-rose-400', delay: '0.5s', angle: 255 },
            { text: 'π', label: 'Maths', color: 'text-violet-400', delay: '0.6s', angle: 306 },
        ];

        return (
            <div
                className="fixed inset-0 bg-[#0f172a] z-50 flex flex-col items-center justify-center overflow-hidden"
                style={{
                    fontFamily: "'Noto Sans', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Kannada', 'Noto Sans Malayalam', sans-serif",
                }}
            >
                <style>{`
                    @keyframes floatPulse {
                        0%, 100% { margin-top: 0px; }
                        50% { margin-top: -8px; }
                    }
                    @keyframes convergeIn {
                        0% { transform: scale(1.1); opacity: 1; }
                        100% { transform: scale(0.1) translate(0px, 0px); opacity: 0; }
                    }
                `}</style>

                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500 rounded-full filter blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-teal-500 rounded-full filter blur-3xl animate-pulse" />
                </div>

                <div className="relative flex flex-col items-center justify-center w-full max-w-md p-6 text-center">
                    <div className="relative w-72 h-72 flex items-center justify-center mb-8">
                        {splashPhase === 'orbit' &&
                            orbitingItems.map((item, idx) => {
                                const radius = 110;
                                const rad = (item.angle * Math.PI) / 180;
                                const x = Math.cos(rad) * radius;
                                const y = Math.sin(rad) * radius;

                                return (
                                    <div
                                        key={idx}
                                        style={{
                                            transform: `translate(${x}px, ${y}px)`,
                                            animation: 'floatPulse 2s ease-in-out infinite',
                                            animationDelay: item.delay,
                                        }}
                                        className={`absolute px-3 py-1.5 bg-[#1e293b]/90 border border-slate-700/50 rounded-full text-sm font-bold shadow-lg ${item.color} flex items-center gap-1.5`}
                                    >
                                        <span className="text-base">{item.text}</span>
                                        <span className="text-[10px] text-slate-300 font-medium tracking-wider uppercase">
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}

                        {splashPhase === 'converge' &&
                            orbitingItems.map((item, idx) => (
                                <div
                                    key={`conv-${idx}`}
                                    style={{
                                        animation: 'convergeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                                        animationDelay: `${idx * 0.05}s`,
                                    }}
                                    className={`absolute px-2.5 py-1 bg-[#1e293b] rounded-full text-xs font-bold ${item.color} shadow-lg opacity-80`}
                                >
                                    {item.text}
                                </div>
                            ))}

                        {/* Center Icon / App Emblem */}
                        <div
                            className={`absolute w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-amber-400 p-1 flex items-center justify-center shadow-2xl transition-all duration-1000 ${splashPhase === 'orbit' ? 'scale-75 opacity-60' : 'scale-100 opacity-100'
                                }`}
                        >
                            <div className="w-full h-full rounded-full bg-[#0f172a] flex flex-col items-center justify-center overflow-hidden relative">
                                <Sparkles className="w-9 h-9 text-cyan-400 mb-1" />
                                <div className="text-white font-black text-xs tracking-wider uppercase text-center leading-none">
                                    VIDYA
                                    <br />
                                    MITRA
                                </div>
                            </div>
                        </div>

                        <div
                            className={`absolute w-44 h-44 border-2 border-indigo-500/30 rounded-full animate-ping ${splashPhase === 'orbit' ? 'opacity-20' : 'opacity-0'
                                }`}
                        />
                    </div>

                    <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
                        VidyaMitra <span className="text-cyan-400 font-medium">AI</span>
                    </h1>
                    <p className="text-slate-400 text-xs tracking-widest uppercase font-semibold mb-6">
                        Local Language STEM Tutor • Class 6 – 12
                    </p>

                    <div className="h-8 flex items-center justify-center">
                        {splashPhase === 'welcome' ? (
                            <p className="text-amber-400 font-semibold text-lg animate-pulse tracking-wide">
                                {selectedLang.welcome}
                            </p>
                        ) : (
                            <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" />
                                <span className="ml-1 text-[11px] tracking-wider uppercase">
                                    Initializing Tutor...
                                </span>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => setShowSplash(false)}
                        className="mt-6 text-xs text-slate-400 hover:text-white underline transition-colors"
                    >
                        Skip Intro
                    </button>

                    <p className="fixed bottom-6 text-[10px] text-slate-500 tracking-wider">
                        @2026 Design and Developed by <span className="text-slate-300 font-semibold">Rohith Naidu Kakarla</span>
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`h-dvh w-screen max-w-full flex overflow-hidden transition-colors duration-200 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
                }`}
            style={{
                fontFamily: "'Noto Sans', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Kannada', 'Noto Sans Malayalam', sans-serif",
            }}
        >
            {/* Mobile Sidebar Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ==========================================
    SIDEBAR: SETTINGS & SAVED DOUBTS
    ========================================== */}
            <aside
                className={`fixed lg:relative inset-y-0 left-0 z-40 border-r flex flex-col transition-all duration-300 ease-in-out shrink-0 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    } ${sidebarOpen ? 'translate-x-0 w-80' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden lg:border-r-0'}`}
            >
                {/* Brand Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-indigo-700 to-teal-600 text-white whitespace-nowrap shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-base leading-tight">VidyaMitra AI</h1>
                            <p className="text-[11px] text-indigo-100">Local Language STEM Tutor</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-white/20"
                        aria-label="Close sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Two Main Regions: Settings | Saved Doubts */}
                <div
                    className={`grid grid-cols-2 gap-1 p-1.5 mx-4 mt-3 rounded-xl border shrink-0 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                        }`}
                >
                    <button
                        type="button"
                        onClick={() => setSidebarTab('settings')}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all ${sidebarTab === 'settings'
                                ? darkMode
                                    ? 'bg-slate-800 text-white shadow-sm'
                                    : 'bg-white text-slate-900 shadow-sm'
                                : darkMode
                                    ? 'text-slate-400 hover:text-slate-200'
                                    : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Settings
                    </button>

                    <button
                        type="button"
                        onClick={() => setSidebarTab('saved')}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all ${sidebarTab === 'saved'
                                ? darkMode
                                    ? 'bg-slate-800 text-white shadow-sm'
                                    : 'bg-white text-slate-900 shadow-sm'
                                : darkMode
                                    ? 'text-slate-400 hover:text-slate-200'
                                    : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <Bookmark className="w-3.5 h-3.5" />
                        Saved ({savedDoubts.length})
                    </button>
                </div>

                {/* Active Tab Region */}
                <div className="flex-1 overflow-y-auto p-4">
                    {sidebarTab === 'settings' ? (
                        /* Learning Preferences */
                        <div className="space-y-4">
                            {/* Class & Board Selectors */}
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        Class
                                    </p>
                                    <div
                                        className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 border ${darkMode
                                                ? 'bg-slate-800 border-slate-700'
                                                : 'bg-slate-50 border-slate-200'
                                            }`}
                                    >
                                        <GraduationCap className="w-4 h-4 text-teal-500 shrink-0" />
                                        <select
                                            value={grade}
                                            onChange={(e) => setGrade(Number(e.target.value))}
                                            className={`w-full bg-transparent text-xs font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'
                                                }`}
                                            aria-label="Select class"
                                        >
                                            {GRADES.map((g) => (
                                                <option
                                                    key={g}
                                                    value={g}
                                                    className={darkMode ? 'bg-slate-900 text-slate-100' : ''}
                                                >
                                                    Class {g}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        Board
                                    </p>
                                    <div
                                        className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 border ${darkMode
                                                ? 'bg-slate-800 border-slate-700'
                                                : 'bg-slate-50 border-slate-200'
                                            }`}
                                    >
                                        <BookOpen className="w-4 h-4 text-amber-500 shrink-0" />
                                        <select
                                            value={board}
                                            onChange={(e) => {
                                                setBoard(e.target.value);
                                                clearChat();
                                            }}
                                            className={`w-full bg-transparent text-xs font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'
                                                }`}
                                            aria-label="Select curriculum board"
                                        >
                                            {BOARDS.map((b) => (
                                                <option
                                                    key={b}
                                                    value={b}
                                                    className={darkMode ? 'bg-slate-900 text-slate-100' : ''}
                                                >
                                                    {b}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Code-Mix Toggle */}
                            <div
                                className={`flex items-center justify-between p-3 rounded-xl border ${darkMode
                                        ? 'bg-indigo-950/40 border-indigo-800/60'
                                        : 'bg-indigo-50/70 border-indigo-100'
                                    }`}
                            >
                                <div className="pr-2">
                                    <p className={`text-xs font-semibold ${darkMode ? 'text-indigo-200' : 'text-indigo-950'}`}>
                                        Code-Mix Mode
                                    </p>
                                    <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Keep STEM terms in English
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setCodeMix(!codeMix)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${codeMix
                                            ? 'bg-teal-600 justify-end'
                                            : darkMode
                                                ? 'bg-slate-700 justify-start'
                                                : 'bg-slate-300 justify-start'
                                        }`}
                                    aria-label="Toggle Code-Mix Mode"
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Hands-Free Voice Mode Toggle */}
                            <div
                                className={`flex items-center justify-between p-3 rounded-xl border ${darkMode
                                        ? 'bg-teal-950/40 border-teal-800/60'
                                        : 'bg-teal-50/70 border-teal-100'
                                    }`}
                            >
                                <div className="pr-2">
                                    <p className={`text-xs font-semibold ${darkMode ? 'text-teal-200' : 'text-teal-950'}`}>
                                        Hands-Free Voice Mode
                                    </p>
                                    <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Auto-speak &amp; auto-listen
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setVoiceMode((prev) => !prev)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${voiceMode
                                            ? 'bg-teal-600 justify-end'
                                            : darkMode
                                                ? 'bg-slate-700 justify-start'
                                                : 'bg-slate-300 justify-start'
                                        }`}
                                    aria-label="Toggle Hands-Free Voice Mode"
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Theme Toggle (Light / Dark) */}
                            <div
                                className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${darkMode
                                        ? 'bg-slate-800/80 border-slate-700'
                                        : 'bg-slate-50 border-slate-200'
                                    }`}
                            >
                                <div className="pr-2 flex items-center gap-2">
                                    {darkMode ? (
                                        <Moon className="w-4 h-4 text-amber-400 shrink-0" />
                                    ) : (
                                        <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                                    )}
                                    <div>
                                        <p className={`text-xs font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                                            {darkMode ? 'Dark Mode' : 'Light Mode'}
                                        </p>
                                        <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                            Switch app theme
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setDarkMode((prev) => !prev)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${darkMode ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'
                                        }`}
                                    aria-label="Toggle Dark Mode"
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Tutor Mode Toggle */}
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                    Tutor Mode
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setTutorMode('socratic')}
                                        className={`p-2 rounded-xl border text-left transition-all ${tutorMode === 'socratic'
                                                ? darkMode
                                                    ? 'border-amber-500 bg-amber-950/50 text-amber-200 shadow-sm'
                                                    : 'border-amber-400 bg-amber-50 text-amber-900 shadow-sm'
                                                : darkMode
                                                    ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                                                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        <div className="flex items-center gap-1.5 font-semibold text-xs">
                                            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                                            Hint Mode
                                        </div>
                                        <p className="text-[10px] opacity-75 mt-0.5">Socratic guide</p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setTutorMode('direct')}
                                        className={`p-2 rounded-xl border text-left transition-all ${tutorMode === 'direct'
                                                ? darkMode
                                                    ? 'border-indigo-500 bg-indigo-950/60 text-indigo-200 shadow-sm'
                                                    : 'border-indigo-500 bg-indigo-50 text-indigo-900 shadow-sm'
                                                : darkMode
                                                    ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                                                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        <div className="flex items-center gap-1.5 font-semibold text-xs">
                                            <ListChecks className="w-3.5 h-3.5 text-indigo-500" />
                                            Step-by-Step
                                        </div>
                                        <p className="text-[10px] opacity-75 mt-0.5">Full solution</p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setTutorMode('guided')}
                                        className={`p-2 rounded-xl border text-left transition-all ${tutorMode === 'guided'
                                                ? darkMode
                                                    ? 'border-teal-500 bg-teal-950/60 text-teal-200 shadow-sm'
                                                    : 'border-teal-500 bg-teal-50 text-teal-900 shadow-sm'
                                                : darkMode
                                                    ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                                                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        <div className="flex items-center gap-1.5 font-semibold text-xs">
                                            <BookOpen className="w-3.5 h-3.5 text-teal-500" />
                                            Guided
                                        </div>
                                        <p className="text-[10px] opacity-75 mt-0.5">1 step at a time</p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setTutorMode('quiz')}
                                        className={`p-2 rounded-xl border text-left transition-all ${tutorMode === 'quiz'
                                                ? darkMode
                                                    ? 'border-violet-500 bg-violet-950/60 text-violet-200 shadow-sm'
                                                    : 'border-violet-500 bg-violet-50 text-violet-900 shadow-sm'
                                                : darkMode
                                                    ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                                                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        <div className="flex items-center gap-1.5 font-semibold text-xs">
                                            <HelpCircle className="w-3.5 h-3.5 text-violet-500" />
                                            Quiz Mode
                                        </div>
                                        <p className="text-[10px] opacity-75 mt-0.5">Practice MCQs</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Saved Doubts & Formulas */
                        <div className="h-full flex flex-col">
                            <div className="flex items-center justify-between mb-3 shrink-0">
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                    <Bookmark className="w-3.5 h-3.5" />
                                    Saved Doubts ({savedDoubts.length})
                                </h2>
                            </div>

                            {savedDoubts.length === 0 ? (
                                <div
                                    className={`text-center py-8 px-4 rounded-xl border border-dashed ${darkMode
                                            ? 'bg-slate-800/50 border-slate-700'
                                            : 'bg-slate-50 border-slate-200'
                                        }`}
                                >
                                    <Bookmark
                                        className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-slate-600' : 'text-slate-300'
                                            }`}
                                    />
                                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Tap the bookmark icon on any tutor answer to save formulas and explanations here.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {savedDoubts.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`p-3 rounded-xl border transition-colors ${darkMode
                                                    ? 'bg-slate-800/70 border-slate-700 hover:border-indigo-500'
                                                    : 'bg-slate-50 border-slate-200 hover:border-indigo-200'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <span
                                                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${darkMode
                                                            ? 'bg-indigo-950 text-indigo-300'
                                                            : 'bg-indigo-100 text-indigo-700'
                                                        }`}
                                                >
                                                    {item.title} • {item.lang}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteSavedDoubt(item.id)}
                                                    className="text-slate-400 hover:text-rose-500 p-0.5"
                                                    title="Remove bookmark"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                            <p
                                                className={`text-xs line-clamp-3 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'
                                                    }`}
                                            >
                                                {item.preview}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setMessages((prev) => [
                                                        ...prev,
                                                        {
                                                            id: Date.now().toString(),
                                                            role: 'assistant',
                                                            text: item.fullText,
                                                            lang: item.lang,
                                                            timestamp: 'Saved Note',
                                                        },
                                                    ]);
                                                    if (window.innerWidth < 1024) setSidebarOpen(false);
                                                }}
                                                className={`mt-2 text-[11px] font-medium hover:underline ${darkMode ? 'text-teal-400' : 'text-teal-700'
                                                    }`}
                                            >
                                                Open in chat →
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </aside>

            {/* ==========================================
          MAIN CHAT WORKSPACE
          ========================================== */}
            <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
                {/* Top Control Bar */}
                <header
                    className={`border-b px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 z-20 shrink-0 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                >
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                        {!sidebarOpen && (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className={`p-2 rounded-lg transition-colors shrink-0 ${darkMode
                                    ? 'hover:bg-slate-800 text-slate-300'
                                    : 'hover:bg-slate-100 text-slate-600'
                                    }`}
                                aria-label="Open menu"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}

                        {/* Language Selector */}
                        <div
                            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border ${darkMode
                                ? 'bg-slate-800 border-slate-700'
                                : 'bg-slate-100 border-slate-200'
                                }`}
                        >
                            <Languages className="w-4 h-4 text-indigo-500 shrink-0" />
                            <select
                                value={selectedLang.code}
                                onChange={(e) => {
                                    const found = LANGUAGES.find((l) => l.code === e.target.value);
                                    if (found) {
                                        setSelectedLang(found);
                                        clearChat(); // Switches back to the Home page
                                    }
                                }}
                                className={`bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'
                                    }`}
                            >
                                {LANGUAGES.map((l) => (
                                    <option key={l.code} value={l.code} className={darkMode ? 'bg-slate-900 text-slate-100' : ''}>
                                        {l.native} ({l.name})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Subject Selector */}
                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 shrink-0">
                            <button
                                onClick={() => {
                                    setSubject('Maths');
                                    setTutorMode('direct');
                                    clearChat();
                                }}
                                className={`flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${subject === 'Maths'
                                    ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                                    : darkMode
                                        ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                <Calculator className="w-3.5 h-3.5" />
                                Maths
                            </button>
                            <button
                                onClick={() => {
                                    setSubject('Science');
                                    setTutorMode('socratic');
                                    clearChat();
                                }}
                                className={`flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${subject === 'Science'
                                    ? 'border-teal-500 bg-teal-600 text-white shadow-sm'
                                    : darkMode
                                        ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                <FlaskConical className="w-3.5 h-3.5" />
                                Science
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        {/* Dark / Light Mode Toggle */}
                        <button
                            onClick={() => setDarkMode((prev) => !prev)}
                            className={`p-2 rounded-xl border transition-colors shrink-0 ${darkMode
                                ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-amber-400'
                                : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-600'
                                }`}
                            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        >
                            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>

                        {/* New Chat / Refresh */}
                        {messages.length > 0 && (
                            <button
                                onClick={clearChat}
                                className={`p-2 rounded-xl border transition-colors shrink-0 ${darkMode
                                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300'
                                    : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-500'
                                    }`}
                                title="New Chat"
                                aria-label="New Chat"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </header>

                {/* Chat Messages Area */}
                <div
                    className={`flex-1 overflow-y-auto overflow-x-hidden px-5 sm:px-6 py-5 transition-colors ${darkMode ? 'bg-slate-950' : 'bg-slate-50'
                        }`}
                >
                    {messages.length === 0 ? (
                        <div className="max-w-4xl mx-auto w-full pt-4 sm:pt-10 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/20 mb-5">
                                <MessageSquare className="w-8 h-8" />
                            </div>
                            <h2
                                className={`text-xl sm:text-2xl font-bold mb-2 ${darkMode ? 'text-slate-100' : 'text-slate-900'
                                    }`}
                            >
                                {selectedLang.greeting}
                            </h2>
                            <p
                                className={`text-sm mb-6 max-w-lg mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-500'
                                    }`}
                            >
                                Ask a doubt by typing, speaking, or snapping a photo of your textbook problem.
                                {codeMix && (
                                    <span className="inline-block ml-1.5 text-teal-400 font-medium">
                                        (Code-Mix ON)
                                    </span>
                                )}
                            </p>

                            {/* Quick-Start Sample Prompts */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                                {activeSamples.map((sample, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => sendMessage(sample.text)}
                                        className={`p-4 rounded-2xl border transition-all group flex flex-col justify-between ${darkMode
                                            ? 'bg-slate-900 border-slate-700 hover:border-indigo-400 hover:bg-slate-800/80'
                                            : 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md'
                                            }`}
                                    >
                                        <div>
                                            <span
                                                className={`inline-flex items-center gap-1 text-[11px] font-semibold mb-1.5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'
                                                    }`}
                                            >
                                                <HelpCircle className="w-3.5 h-3.5" />
                                                {sample.label}
                                            </span>
                                            <p
                                                className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'
                                                    }`}
                                            >
                                                {sample.text}
                                            </p>
                                        </div>
                                        <span
                                            className={`mt-3 text-[11px] font-semibold group-hover:translate-x-0.5 transition-transform inline-block ${darkMode ? 'text-teal-400' : 'text-teal-600'
                                                }`}
                                        >
                                            Ask now →
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-5xl mx-auto w-full space-y-5">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex w-full min-w-0 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`min-w-0 max-w-[92%] sm:max-w-[85%] lg:max-w-[82%] break-words rounded-2xl px-4 py-3 shadow-sm ${msg.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-br-sm'
                                            : darkMode
                                                ? 'bg-slate-900 border border-slate-700 text-slate-100 rounded-bl-sm'
                                                : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                                            }`}
                                    >
                                        {msg.image && (
                                            <img
                                                src={msg.image}
                                                alt="Uploaded problem"
                                                className="rounded-xl max-h-56 mb-2.5 border border-white/20 object-contain"
                                            />
                                        )}

                                        {msg.role === 'user' ? (
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                        ) : (
                                            <div>
                                                <div
                                                    className={`flex items-center gap-2 mb-1.5 pb-1.5 border-b ${darkMode ? 'border-slate-800' : 'border-slate-100'
                                                        }`}
                                                >
                                                    <span className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center shrink-0">
                                                        <Sparkles className="w-3 h-3" />
                                                    </span>
                                                    <span
                                                        className={`text-xs font-bold ${darkMode ? 'text-indigo-300' : 'text-indigo-950'
                                                            }`}
                                                    >
                                                        VidyaMitra AI
                                                    </span>
                                                    <span
                                                        className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${darkMode
                                                            ? 'bg-slate-800 text-slate-300'
                                                            : 'bg-slate-100 text-slate-500'
                                                            }`}
                                                    >
                                                        {msg.mode === 'socratic'
                                                            ? 'Hint Mode'
                                                            : msg.mode === 'guided'
                                                                ? 'Guided'
                                                                : msg.mode === 'quiz'
                                                                    ? 'Quiz Mode'
                                                                    : 'Step-by-Step'}
                                                    </span>
                                                </div>

                                                {msg.mode === 'quiz' || (msg.text && msg.text.includes('"correctIndex"')) ? (
                                                    <QuizCard
                                                        rawText={msg.text}
                                                        darkMode={darkMode}
                                                        onNextQuestion={() => sendMessage('Give me another practice quiz question on this topic.')}
                                                    />
                                                ) : (
                                                    <>
                                                        <FormattedMessage text={msg.text} darkMode={darkMode} />

                                                        {/* Guided Step-by-Step Action Buttons */}
                                                        {msg.mode === 'guided' && !isLoading && (
                                                            <div
                                                                className={`mt-3 pt-2.5 border-t flex flex-wrap gap-2 ${darkMode ? 'border-slate-800' : 'border-slate-100'
                                                                    }`}
                                                            >
                                                                <button
                                                                    onClick={() => sendMessage('Next step')}
                                                                    className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                                                                >
                                                                    Next Step →
                                                                </button>
                                                                <button
                                                                    onClick={() => sendMessage('Give me a hint for this step')}
                                                                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${darkMode
                                                                        ? 'bg-amber-950/50 border-amber-800 text-amber-200 hover:bg-amber-900/60'
                                                                        : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                                                                        }`}
                                                                >
                                                                    💡 Give Hint
                                                                </button>
                                                                <button
                                                                    onClick={() => sendMessage('Show full solution')}
                                                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${darkMode
                                                                        ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                                                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                                        }`}
                                                                >
                                                                    Show Full Solution
                                                                </button>
                                                            </div>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        )}

                                        {/* Message Footer Actions */}
                                        <div
                                            className={`mt-2 pt-1.5 flex items-center justify-between text-[10px] ${msg.role === 'user'
                                                ? 'text-indigo-200'
                                                : darkMode
                                                    ? 'text-slate-400 border-t border-slate-800'
                                                    : 'text-slate-400 border-t border-slate-50'
                                                }`}
                                        >
                                            <span>{msg.timestamp}</span>
                                            {msg.role === 'assistant' && (
                                                <div className="flex items-center gap-1">
                                                    {msg.isTruncated && (
                                                        <>
                                                            {/* Continue (if truncated) */}
                                                            <button
                                                                onClick={() => sendMessage('Continue from where you stopped.')}
                                                                disabled={isLoading}
                                                                className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors disabled:opacity-40 ${darkMode
                                                                    ? 'hover:bg-slate-800 text-teal-400'
                                                                    : 'hover:bg-slate-100 text-teal-600'
                                                                    }`}
                                                                title="Continue truncated response"
                                                            >
                                                                Continue →
                                                            </button>
                                                        </>
                                                    )}
                                                    {/* Retry / Resubmit */}
                                                    <button
                                                        onClick={() => retryMessage(msg.id)}
                                                        disabled={isLoading}
                                                        className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors disabled:opacity-40 ${darkMode
                                                            ? 'hover:bg-slate-800 text-slate-400'
                                                            : 'hover:bg-slate-100 text-slate-500'
                                                            }`}
                                                        title="Regenerate this answer"
                                                    >
                                                        <RefreshCw className="w-3.5 h-3.5" />
                                                        Retry
                                                    </button>
                                                    <button
                                                        onClick={() => toggleSpeak(msg)}
                                                        className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${speakingMsgId === msg.id
                                                            ? darkMode
                                                                ? 'bg-teal-900/60 text-teal-300 font-semibold'
                                                                : 'bg-teal-100 text-teal-700 font-semibold'
                                                            : darkMode
                                                                ? 'hover:bg-slate-800 text-slate-400'
                                                                : 'hover:bg-slate-100 text-slate-500'
                                                            }`}
                                                        title="Listen to explanation"
                                                    >
                                                        {speakingMsgId === msg.id ? (
                                                            <>
                                                                <VolumeX className="w-3.5 h-3.5" />
                                                                Stop
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Volume2 className="w-3.5 h-3.5" />
                                                                Listen
                                                            </>
                                                        )}
                                                    </button>
                                                    <button
                                                        onClick={() => toggleSaveDoubt(msg)}
                                                        className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${isSaved(msg.id)
                                                            ? darkMode
                                                                ? 'bg-indigo-900/60 text-indigo-300 font-semibold'
                                                                : 'bg-indigo-100 text-indigo-700 font-semibold'
                                                            : darkMode
                                                                ? 'hover:bg-slate-800 text-slate-400'
                                                                : 'hover:bg-slate-100 text-slate-500'
                                                            }`}
                                                        title="Save to bookmarks"
                                                    >
                                                        {isSaved(msg.id) ? (
                                                            <>
                                                                <BookmarkCheck className="w-3.5 h-3.5" />
                                                                Saved
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Bookmark className="w-3.5 h-3.5" />
                                                                Save
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex justify-start">
                                    <div
                                        className={`rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border flex items-center gap-2.5 text-sm ${darkMode
                                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                                            : 'bg-white border-slate-200 text-slate-500'
                                            }`}
                                    >
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                        Thinking in {selectedLang.native}...
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                {/* Error Toast */}
                {errorMsg && (
                    <div className="max-w-5xl mx-auto w-full px-4 mb-2 shrink-0">
                        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-2 rounded-xl flex items-center justify-between">
                            <span>{errorMsg}</span>
                            <button onClick={() => setErrorMsg('')} className="p-0.5 hover:bg-rose-100 rounded">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Composer Input Bar */}
                <footer
                    className={`border-t p-5 sm:p-4 shrink-0 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                >
                    <div className="max-w-5xl mx-auto w-full">
                        {/* Image Preview Pill */}
                        {imagePreview && (
                            <div
                                className={`mb-2.5 inline-flex items-center gap-2 p-1.5 pr-3 rounded-xl border ${darkMode
                                    ? 'bg-indigo-950/60 border-indigo-800 text-indigo-200'
                                    : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                                    }`}
                            >
                                <img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-lg object-cover" />
                                <span className="text-xs font-medium">Photo attached (Snap-and-Solve)</span>
                                <button
                                    onClick={() => {
                                        setImagePreview(null);
                                        setImageBase64(null);
                                    }}
                                    className={`p-1 rounded-full ${darkMode
                                        ? 'hover:bg-indigo-900 text-indigo-300'
                                        : 'hover:bg-indigo-200 text-indigo-700'
                                        }`}
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        )}

                        {/* Single Dark/Light Aware Input Bar */}
                        <div
                            className={`flex items-end gap-2 border rounded-2xl p-2 focus-within:border-indigo-500 focus-within:ring-2 transition-all ${darkMode
                                ? 'bg-slate-800 border-slate-700 focus-within:ring-indigo-500/20'
                                : 'bg-slate-50 border-slate-200 focus-within:ring-indigo-100'
                                }`}
                        >
                            {/* Snap-and-Solve Photo Upload */}
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                className="hidden"
                            />
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className={`p-2.5 rounded-xl transition-colors shrink-0 ${darkMode
                                    ? 'text-slate-400 hover:text-indigo-400 hover:bg-slate-700'
                                    : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50'
                                    }`}
                                title="Upload textbook problem photo"
                            >
                                <Camera className="w-5 h-5" />
                            </button>

                            {/* Voice Input Button */}
                            <button
                                onClick={toggleVoiceInput}
                                className={`p-2.5 rounded-xl transition-colors shrink-0 ${isListening
                                    ? 'bg-rose-500 text-white animate-pulse'
                                    : darkMode
                                        ? 'text-slate-400 hover:text-teal-400 hover:bg-slate-700'
                                        : 'text-slate-500 hover:text-teal-600 hover:bg-teal-50'
                                    }`}
                                title={`Speak in ${selectedLang.name}`}
                            >
                                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </button>

                            {/* Text Input */}
                            <textarea
                                rows={1}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        sendMessage();
                                    }
                                }}
                                placeholder="Ask your doubt ..."
                                className={`flex-1 bg-transparent resize-none text-sm placeholder-slate-400 focus:outline-none py-2.5 max-h-28 ${darkMode ? 'text-slate-100' : 'text-slate-800'
                                    }`}
                            />

                            {/* Send / Stop Button */}
                            {isLoading ? (
                                <button
                                    type="button"
                                    onClick={stopGeneration}
                                    className={`p-2.5 rounded-xl border flex items-center justify-center transition-all shrink-0 shadow-sm ${darkMode
                                            ? 'bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700'
                                            : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                                        }`}
                                    title="Stop generating"
                                    aria-label="Stop generating"
                                >
                                    <Square className="w-5 h-5 fill-current" />
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => sendMessage()}
                                    disabled={!input.trim() && !imageBase64}
                                    className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white hover:opacity-95 disabled:opacity-40 transition-all shrink-0 shadow-sm"
                                    title="Send doubt"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            )}
                        </div>

                        {/* Footer Credit */}
                        <div
                            className={`border-t py-2.5 px-4 text-center mt-2 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                                }`}
                        >
                            <p className={`text-xs flex flex-wrap items-center justify-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                <span>
                                    @2026 Design and Developed by{' '}
                                    <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                                        Rohith Naidu Kakarla
                                    </span>
                                </span>
                                <span className="opacity-40">•</span>
                                <button
                                    onClick={() => setShowUpdates(true)}
                                    className={`font-semibold underline-offset-2 hover:underline ${darkMode ? 'text-teal-400' : 'text-indigo-600'
                                        }`}
                                >
                                    v1.0 • What&apos;s New &amp; v2 Roadmap
                                </button>
                                <span className="opacity-40">•</span>
                                <a
                                    href="https://vidyamitra-ai-v2.onrender.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`font-semibold underline-offset-2 hover:underline ${darkMode ? 'text-teal-400' : 'text-teal-700'
                                        }`}
                                >
                                    Explore v2.0.0 (Beta) ↗
                                </a>
                            </p>
                        </div>
                    </div>
                </footer>
            </main>
            {showUpdates && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
                    onClick={() => setShowUpdates(false)}
                >
                    <div
                        className={`w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden ${darkMode
                            ? 'bg-slate-900 border-slate-700 text-slate-100'
                            : 'bg-white border-slate-200 text-slate-900'
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="px-5 py-4 bg-gradient-to-r from-indigo-700 to-teal-600 text-white flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-base">VidyaMitra AI • Release Notes</h3>
                                <p className="text-[11px] text-indigo-100">Current Release: v1.0.0</p>
                            </div>
                            <button
                                onClick={() => setShowUpdates(false)}
                                className="p-1.5 rounded-lg hover:bg-white/20"
                                aria-label="Close release notes"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto text-sm">
                            {/* v1.0 Features */}
                            <div>
                                <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2.5 ${darkMode ? 'bg-teal-950 text-teal-300' : 'bg-teal-50 text-teal-700'
                                    }`}>
                                    ✅ Live in v1.0
                                </span>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'
                                    }`}>
                                    <li><strong>Local-Language STEM Tutor</strong> (Telugu, Hindi, Tamil, Kannada, Malayalam &amp; English) for Classes 6–12</li>
                                    <li><strong>Multi-Board Support</strong>: NCERT, CBSE, ICSE, and State Board</li>
                                    <li><strong>4 Tutor Modes</strong>: Step-by-Step, Hint (Socratic), Guided, and Interactive Quiz (MCQs)</li>
                                    <li><strong>Snap-and-Solve</strong>: Upload textbook problem photos for instant help</li>
                                    <li><strong>Voice Input &amp; Read-Aloud</strong> with Hands-Free Voice Mode</li>
                                    <li><strong>Visual Learning</strong>: Crisp LaTeX math equations, Mermaid flowcharts &amp; diagrams</li>
                                    <li><strong>Interactive Labs</strong>: Live Ohm&apos;s Law &amp; Quadratic Equation simulations</li>
                                    <li><strong>Code-Mix Mode</strong> (STEM terms in English), Saved Doubts bookmarks &amp; Dark/Light theme</li>
                                </ul>
                            </div>

                            {/* v2 Roadmap */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2.5 ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                                    }`}>
                                    🚀 Coming Soon in v2
                                </span>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'
                                    }`}>
                                    <li><strong>More Subjects</strong>: Physics, Chemistry, Biology, Social Studies, English &amp; Computer Science</li>
                                    <li><strong>More Indian Languages</strong>: Marathi, Bengali, Gujarati, Punjabi, Odia &amp; Urdu</li>
                                    <li><strong>Labeled Textbook Diagrams</strong>: Anatomical &amp; scientific illustrations (e.g., Human Body, Plant Cell)</li>
                                    <li><strong>More Interactive Simulations</strong>: Mirror ray diagrams, Pendulum &amp; Pythagoras lab</li>
                                    <li><strong>Study Tools</strong>: Flashcards from Saved Doubts, Export/Print Notes (PDF) &amp; Chat History</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}