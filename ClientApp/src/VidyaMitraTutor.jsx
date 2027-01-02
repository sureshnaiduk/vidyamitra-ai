import mermaid from 'mermaid';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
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
    Atom,
    Dna,
    Globe,
    BookText,
    Code2,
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
    Layers,
    Printer,
    History,
    ChevronLeft,
    ChevronRight,
    Shuffle,
    ZoomIn,
    ZoomOut,
    SearchCheck,
    Award,
    WifiOff,
    Share2,
    Flame,
    FileText,
    BarChart3,
    Lock,
    Unlock,
} from 'lucide-react';


// ==========================================
// 1. CONFIGURATION & LOCALIZATION DATA
// ==========================================
const APP_VERSION = 'v4.3.0';

const LANGUAGES = [
    { code: 'te', name: 'Telugu', native: 'తెలుగు', speechLang: 'te-IN', welcome: 'స్వాగతం • Welcome!', greeting: 'నమస్కారం! ఈరోజు మీరు ఏ డౌట్ అడగాలనుకుంటున్నారు?', nextLabel: 'తదుపరి అన్వేషించండి' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', speechLang: 'hi-IN', welcome: 'स्वागत है • Welcome!', greeting: 'नमस्ते! आज आप क्या समझना चाहते हैं?', nextLabel: 'आगे जानें' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', speechLang: 'ta-IN', welcome: 'வரவேற்கிறோம் • Welcome!', greeting: 'வணக்கம்! இன்று நீங்கள் எந்த சந்தேகத்தைக் கேட்க விரும்புகிறீர்கள்?', nextLabel: 'மேலும் அறிய' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', speechLang: 'kn-IN', welcome: 'ಸ್ವಾಗತ • Welcome!', greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ನೀವು ಯಾವ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಲು ಬಯಸುತ್ತೀರಿ?', nextLabel: 'ಮುಂದೆ ನೋಡಿ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം', speechLang: 'ml-IN', welcome: 'സ്വാഗതം • Welcome!', greeting: 'നമസ്കാരം! ഇന്ന് നിങ്ങൾക്ക് ഏത് സംശയമാണ് ചോദിക്കേണ്ടത്?', nextLabel: 'അടുത്തത് അറിയുക' },
    { code: 'en', name: 'English', native: 'English', speechLang: 'en-IN', welcome: 'Welcome!', greeting: 'Hello! Which concept can I help you master today?', nextLabel: 'Explore next' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', speechLang: 'mr-IN', welcome: 'स्वागत आहे • Welcome!', greeting: 'नमस्कार! आज तुम्हाला कोणता प्रश्न विचारायचा आहे?', nextLabel: 'पुढे जाणून घ्या' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', speechLang: 'bn-IN', welcome: 'স্বাগতম • Welcome!', greeting: 'নমস্কার! আজ আপনি কোন বিষয়টি বুঝতে চান?', nextLabel: 'আরও জানুন' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', speechLang: 'gu-IN', welcome: 'સ્વાગત છે • Welcome!', greeting: 'નમસ્તે! આજે તમે કયો પ્રશ્ન પૂછવા માંગો છો?', nextLabel: 'આગળ જાણો' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', speechLang: 'pa-IN', welcome: 'ਜੀ ਆਇਆਂ ਨੂੰ • Welcome!', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਅੱਜ ਤੁਸੀਂ ਕਿਹੜਾ ਸਵਾਲ ਪੁੱਛਣਾ ਚਾਹੁੰਦੇ ਹੋ?', nextLabel: 'ਅੱਗੇ ਜਾਣੋ' },
    { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', speechLang: 'or-IN', welcome: 'ସ୍ୱାଗତ • Welcome!', greeting: 'ନମସ୍କାର! ଆଜି ଆପଣ କେଉଁ ପ୍ରଶ୍ନ ପଚାରିବାକୁ ଚାହୁଁଛନ୍ତି?', nextLabel: 'ଆଗକୁ ଜାଣନ୍ତୁ' },
    { code: 'ur', name: 'Urdu', native: 'اردو', speechLang: 'ur-IN', dir: 'rtl', welcome: 'خوش آمدید • Welcome!', greeting: 'السلام علیکم! آج آپ کون سا سوال پوچھنا چاہتے ہیں؟', nextLabel: 'مزید جانیں' },
];

const SUBJECTS = [
    { id: 'Maths', label: 'Maths', icon: Calculator, defaultMode: 'direct', activeClass: 'border-indigo-500 bg-indigo-600 text-white' },
    { id: 'Physics', label: 'Physics', icon: Atom, defaultMode: 'direct', activeClass: 'border-sky-500 bg-sky-600 text-white' },
    { id: 'Chemistry', label: 'Chemistry', icon: FlaskConical, defaultMode: 'direct', activeClass: 'border-emerald-500 bg-emerald-600 text-white' },
    { id: 'Biology', label: 'Biology', icon: Dna, defaultMode: 'socratic', activeClass: 'border-lime-500 bg-lime-600 text-white' },
    { id: 'Social Studies', label: 'Social Studies', icon: Globe, defaultMode: 'socratic', activeClass: 'border-amber-500 bg-amber-600 text-white' },
    { id: 'English', label: 'English', icon: BookText, defaultMode: 'socratic', activeClass: 'border-rose-500 bg-rose-600 text-white' },
    { id: 'Computer Science', label: 'Computer Science', icon: Code2, defaultMode: 'direct', activeClass: 'border-violet-500 bg-violet-600 text-white' },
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
        mr: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 हे quadratic equation सोप्या पद्धतीने कसे सोडवायचे?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem म्हणजे काय? एका दैनंदिन उदाहरणासह स्पष्ट करा.' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ सहज कसे लक्षात ठेवायचे?' },
        ],
        bn: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 এই quadratic equation সহজে কীভাবে সমাধান করব?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem কী? একটি বাস্তব উদাহরণসহ ব্যাখ্যা করো।' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ সহজে মনে রাখার উপায় কী?' },
        ],
        gu: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 આ quadratic equation સરળતાથી કેવી રીતે ઉકેલવું?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem શું છે? એક રોજિંદા ઉદાહરણ સાથે સમજાવો.' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ સરળતાથી કેવી રીતે યાદ રાખવા?' },
        ],
        pa: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 ਇਸ quadratic equation ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਕਿਵੇਂ ਹੱਲ ਕਰੀਏ?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem ਕੀ ਹੈ? ਇੱਕ ਰੋਜ਼ਾਨਾ ਉਦਾਹਰਣ ਨਾਲ ਸਮਝਾਓ।' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਕਿਵੇਂ ਯਾਦ ਰੱਖੀਏ?' },
        ],
        or: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 ଏହି quadratic equation କୁ ସହଜରେ କିପରି ସମାଧାନ କରିବି?' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem କଣ? ଏକ ଦୈନନ୍ଦିନ ଉଦାହରଣ ସହିତ ବୁଝାନ୍ତୁ।' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ କୁ ସହଜରେ କିପରି ମନେ ରଖିବି?' },
        ],
        ur: [
            { label: 'Quadratic Equations', text: 'x² - 5x + 6 = 0 اس quadratic equation کو آسانی سے کیسے حل کریں؟' },
            { label: 'Pythagoras Theorem', text: 'Pythagoras theorem کیا ہے؟ ایک روزمرہ مثال کے ساتھ وضاحت کریں۔' },
            { label: 'Trigonometry Basics', text: 'sin θ, cos θ, tan θ کو آسانی سے کیسے یاد رکھیں؟' },
        ],
        en: [
            { label: 'Quadratic Equations', text: 'How do I easily solve the quadratic equation x² - 5x + 6 = 0?' },
            { label: 'Pythagoras Theorem', text: 'Explain Pythagoras theorem with a simple real-life example and simulation.' },
            { label: 'Trigonometry Basics', text: 'What is the easiest trick to remember sin θ, cos θ, and tan θ?' },
        ],
    },
    Physics: {
        te: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) అంటే ఏమిటి? Circuit లో ఇది ఎలా పనిచేస్తుంది?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror లో image formation ని ray diagram తో వివరించండి.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum లో string length మారితే time period ఎలా మారుతుంది?' },
        ],
        hi: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) क्या है और यह circuit में कैसे काम करता है?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror में image formation को ray diagram के साथ समझाएँ।' },
            { label: 'Simple Pendulum', text: 'Simple pendulum की लंबाई बदलने से उसका time period कैसे बदलता है?' },
        ],
        ta: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) என்றால் என்ன? இது circuit-ல் எப்படி செயல்படுகிறது?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror-ல் image formation-ஐ ray diagram மூலம் விளக்குங்கள்.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum கயிற்றின் நீளம் மாறினால் time period எப்படி மாறும்?' },
        ],
        kn: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) ಎಂದರೇನು? ಇದು circuit ನಲ್ಲಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror ನಲ್ಲಿ image formation ಅನ್ನು ray diagram ಮೂಲಕ ವಿವರಿಸಿ.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum ನ ದಾರದ ಉದ್ದ ಬದಲಾದರೆ time period ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?' },
        ],
        ml: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) എന്നാൽ എന്താണ്? ഇത് circuit-ൽ എങ്ങനെ പ്രവർത്തിക്കുന്നു?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror-ലെ image formation ഒരു ray diagram ഉപയോഗിച്ച് വിശദീകരിക്കുക.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum-ന്റെ നീളം മാറിയാൽ time period എങ്ങനെ മാറും?' },
        ],
        mr: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) म्हणजे काय आणि ते circuit मध्ये कसे काम करते?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror मध्ये image formation चे ray diagram सह स्पष्टीकरण द्या.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum ची लांबी बदलल्यास त्याचा time period कसा बदलतो?' },
        ],
        bn: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) কী এবং এটি circuit-এ কীভাবে কাজ করে?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror-এ image formation একটি ray diagram-এর মাধ্যমে ব্যাখ্যা করো।' },
            { label: 'Simple Pendulum', text: 'Simple pendulum-এর দৈর্ঘ্য পরিবর্তন হলে তার time period কীভাবে পরিবর্তিত হয়?' },
        ],
        gu: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) શું છે અને તે circuit માં કેવી રીતે કામ કરે છે?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror માં image formation ને ray diagram સાથે સમજાવો.' },
            { label: 'Simple Pendulum', text: 'Simple pendulum ની લંબાઈ બદલવાથી તેનો time period કેવી રીતે બદલાય છે?' },
        ],
        pa: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) ਕੀ ਹੈ ਅਤੇ ਇਹ circuit ਵਿੱਚ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror ਵਿੱਚ image formation ਨੂੰ ray diagram ਨਾਲ ਸਮਝਾਓ।' },
            { label: 'Simple Pendulum', text: 'Simple pendulum ਦੀ ਲੰਬਾਈ ਬਦਲਣ ਨਾਲ ਉਸਦਾ time period ਕਿਵੇਂ ਬਦਲਦਾ ਹੈ?' },
        ],
        or: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) କଣ ଏବଂ ଏହା circuit ରେ କିପରି କାମ କରେ?" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror ରେ image formation କୁ ray diagram ସହିତ ବୁଝାନ୍ତୁ।' },
            { label: 'Simple Pendulum', text: 'Simple pendulum ର ଦୈର୍ଘ୍ୟ ବଦଳିଲେ ଏହାର time period କିପରି ବଦଳେ?' },
        ],
        ur: [
            { label: "Ohm's Law", text: "Ohm's Law (V = IR) کیا ہے اور یہ circuit میں کیسے کام کرتا ہے؟" },
            { label: 'Mirror Ray Diagram', text: 'Concave mirror میں image formation کو ray diagram کے ساتھ واضح کریں۔' },
            { label: 'Simple Pendulum', text: 'Simple pendulum کی لمبائی بدلنے سے اس کا time period کیسے بدلتا ہے؟' },
        ],
        en: [
            { label: "Ohm's Law", text: "What is Ohm's Law (V = IR) and how does it work in a circuit?" },
            { label: 'Mirror Ray Diagram', text: 'Explain image formation by a concave mirror using a ray diagram.' },
            { label: 'Simple Pendulum', text: 'How does string length affect the time period of a simple pendulum?' },
        ],
    },
    Chemistry: {
        te: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O అనే chemical equation ని step by step గా ఎలా balance చేయాలి?' },
            { label: 'Acids & Bases', text: 'pH scale అంటే ఏమిటి? Acids మరియు bases ఎలా react అవుతాయి?' },
            { label: 'Periodic Trends', text: 'Periodic table లో ఒక period మరియు group లో atomic size ఎలా మారుతుంది?' },
        ],
        hi: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O इस chemical equation को step by step कैसे balance करें?' },
            { label: 'Acids & Bases', text: 'pH scale क्या होता है और acids तथा bases आपस में कैसे react करते हैं?' },
            { label: 'Periodic Trends', text: 'Periodic table में एक period और group में atomic size कैसे बदलता है?' },
        ],
        ta: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O என்ற chemical equation-ஐ step by step எப்படி balance செய்வது?' },
            { label: 'Acids & Bases', text: 'pH scale என்றால் என்ன? Acids மற்றும் bases எப்படி react செய்கின்றன?' },
            { label: 'Periodic Trends', text: 'Periodic table-ல் ஒரு period மற்றும் group-ல் atomic size எப்படி மாறுகிறது?' },
        ],
        kn: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O ಈ chemical equation ಅನ್ನು step by step ಹೇಗೆ balance ಮಾಡುವುದು?' },
            { label: 'Acids & Bases', text: 'pH scale ಎಂದರೇನು? Acids ಮತ್ತು bases ಹೇಗೆ react ಆಗುತ್ತವೆ?' },
            { label: 'Periodic Trends', text: 'Periodic table ನಲ್ಲಿ ಒಂದು period ಮತ್ತು group ನಲ್ಲಿ atomic size ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?' },
        ],
        ml: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O എന്ന chemical equation step by step എങ്ങനെ balance ചെയ്യാം?' },
            { label: 'Acids & Bases', text: 'pH scale എന്നാൽ എന്താണ്? Acids-ഉം bases-ഉം എങ്ങനെയാണ് react ചെയ്യുന്നത്?' },
            { label: 'Periodic Trends', text: 'Periodic table-ൽ ഒരു period-ലും group-ലും atomic size എങ്ങനെ മാറുന്നു?' },
        ],
        mr: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O हे chemical equation step by step कसे balance करायचे?' },
            { label: 'Acids & Bases', text: 'pH scale म्हणजे काय आणि acids व bases कसे react होतात?' },
            { label: 'Periodic Trends', text: 'Periodic table मध्ये period आणि group नुसार atomic size कसा बदलतो?' },
        ],
        bn: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O এই chemical equation ধাপে ধাপে কীভাবে balance করব?' },
            { label: 'Acids & Bases', text: 'pH scale কী এবং acids ও bases কীভাবে react করে?' },
            { label: 'Periodic Trends', text: 'Periodic table-এ একটি period এবং group বরাবর atomic size কীভাবে পরিবর্তিত হয়?' },
        ],
        gu: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O આ chemical equation ને step by step કેવી રીતે balance કરવું?' },
            { label: 'Acids & Bases', text: 'pH scale શું છે અને acids તથા bases કેવી રીતે react કરે છે?' },
            { label: 'Periodic Trends', text: 'Periodic table માં એક period અને group માં atomic size કેવી રીતે બદલાય છે?' },
        ],
        pa: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O ਇਸ chemical equation ਨੂੰ step by step ਕਿਵੇਂ balance ਕਰੀਏ?' },
            { label: 'Acids & Bases', text: 'pH scale ਕੀ ਹੈ ਅਤੇ acids ਤੇ bases ਕਿਵੇਂ react ਕਰਦੇ ਹਨ?' },
            { label: 'Periodic Trends', text: 'Periodic table ਵਿੱਚ ਇੱਕ period ਅਤੇ group ਵਿੱਚ atomic size ਕਿਵੇਂ ਬਦਲਦਾ ਹੈ?' },
        ],
        or: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O ଏହି chemical equation କୁ step by step କିପରି balance କରିବି?' },
            { label: 'Acids & Bases', text: 'pH scale କଣ ଏବଂ acids ଓ bases କିପରି react କରନ୍ତି?' },
            { label: 'Periodic Trends', text: 'Periodic table ରେ ଏକ period ଏବଂ group ରେ atomic size କିପରି ବଦଳେ?' },
        ],
        ur: [
            { label: 'Balancing Equations', text: 'H₂ + O₂ → H₂O اس chemical equation کو step by step کیسے balance کریں؟' },
            { label: 'Acids & Bases', text: 'pH scale کیا ہے اور acids اور bases کیسے react کرتے ہیں؟' },
            { label: 'Periodic Trends', text: 'Periodic table میں ایک period اور group میں atomic size کیسے بدلتا ہے؟' },
        ],
        en: [
            { label: 'Balancing Equations', text: 'How do I balance the chemical equation H₂ + O₂ → H₂O step by step?' },
            { label: 'Acids & Bases', text: 'What is the pH scale and how do acids react with bases?' },
            { label: 'Periodic Trends', text: 'How does atomic size change across a period and down a group?' },
        ],
    },
    Biology: {
        te: [
            { label: 'Plant Cell', text: 'Plant cell structure మరియు దాని organelles ని diagram తో వివరించండి.' },
            { label: 'Photosynthesis', text: 'Photosynthesis అంటే ఏమిటి? మొక్కలు ఆహారం ఎలా తయారు చేసుకుంటాయి?' },
            { label: 'Human Heart', text: 'Human heart లో blood flow ఎలా జరుగుతుందో వివరించండి.' },
        ],
        hi: [
            { label: 'Plant Cell', text: 'Plant cell की संरचना और उसके organelles को diagram के साथ समझाएँ।' },
            { label: 'Photosynthesis', text: 'Photosynthesis क्या होता है? पौधे अपना भोजन कैसे बनाते हैं?' },
            { label: 'Human Heart', text: 'Human heart में blood का flow कैसे होता है? समझाएँ।' },
        ],
        ta: [
            { label: 'Plant Cell', text: 'Plant cell அமைப்பு மற்றும் அதன் organelles-ஐ diagram மூலம் விளக்குங்கள்.' },
            { label: 'Photosynthesis', text: 'Photosynthesis என்றால் என்ன? தாவரங்கள் எப்படி உணவு தயாரிக்கின்றன?' },
            { label: 'Human Heart', text: 'Human heart வழியாக blood flow எப்படி நடக்கிறது என்பதை விளக்குங்கள்.' },
        ],
        kn: [
            { label: 'Plant Cell', text: 'Plant cell ರಚನೆ ಮತ್ತು ಅದರ organelles ಅನ್ನು diagram ಮೂಲಕ ವಿವರಿಸಿ.' },
            { label: 'Photosynthesis', text: 'Photosynthesis ಎಂದರೇನು? ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?' },
            { label: 'Human Heart', text: 'Human heart ಮೂಲಕ blood flow ಹೇಗೆ ನಡೆಯುತ್ತದೆ ಎಂದು ವಿವರಿಸಿ.' },
        ],
        ml: [
            { label: 'Plant Cell', text: 'Plant cell-ന്റെ ഘടനയും organelles-ഉം diagram സഹിതം വിശദീകരിക്കുക.' },
            { label: 'Photosynthesis', text: 'Photosynthesis എന്നാൽ എന്താണ്? സസ്യങ്ങൾ എങ്ങനെയാണ് ആഹാരം ഉണ്ടാക്കുന്നത്?' },
            { label: 'Human Heart', text: 'Human heart-ലൂടെ blood flow എങ്ങനെയാണ് നടക്കുന്നത്?' },
        ],
        mr: [
            { label: 'Plant Cell', text: 'Plant cell ची रचना आणि त्याचे organelles diagram सह स्पष्ट करा.' },
            { label: 'Photosynthesis', text: 'Photosynthesis म्हणजे काय? वनस्पती स्वतःचे अन्न कसे तयार करतात?' },
            { label: 'Human Heart', text: 'Human heart मधून blood flow कसा होतो ते सांगा.' },
        ],
        bn: [
            { label: 'Plant Cell', text: 'Plant cell-এর গঠন এবং এর organelles একটি diagram সহ ব্যাখ্যা করো।' },
            { label: 'Photosynthesis', text: 'Photosynthesis কী? উদ্ভিদ কীভাবে নিজের খাদ্য তৈরি করে?' },
            { label: 'Human Heart', text: 'Human heart-এর মধ্য দিয়ে blood flow কীভাবে ঘটে?' },
        ],
        gu: [
            { label: 'Plant Cell', text: 'Plant cell ની રચના અને તેના organelles ને diagram સાથે સમજાવો.' },
            { label: 'Photosynthesis', text: 'Photosynthesis શું છે? વનસ્પતિઓ પોતાનો ખોરાક કેવી રીતે બનાવે છે?' },
            { label: 'Human Heart', text: 'Human heart માંથી blood flow કેવી રીતે થાય છે?' },
        ],
        pa: [
            { label: 'Plant Cell', text: 'Plant cell ਦੀ ਬਣਤਰ ਅਤੇ ਇਸਦੇ organelles ਨੂੰ diagram ਨਾਲ ਸਮਝਾਓ।' },
            { label: 'Photosynthesis', text: 'Photosynthesis ਕੀ ਹੈ? ਪੌਦੇ ਆਪਣਾ ਭੋਜਨ ਕਿਵੇਂ ਬਣਾਉਂਦੇ ਹਨ?' },
            { label: 'Human Heart', text: 'Human heart ਰਾਹੀਂ blood flow ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ?' },
        ],
        or: [
            { label: 'Plant Cell', text: 'Plant cell ର ଗଠନ ଏବଂ ଏହାର organelles କୁ diagram ସହିତ ବୁଝାନ୍ତୁ।' },
            { label: 'Photosynthesis', text: 'Photosynthesis କଣ? ଉଦ୍ଭିଦମାନେ କିପରି ଖାଦ୍ୟ ପ୍ରସ୍ତୁତ କରନ୍ତି?' },
            { label: 'Human Heart', text: 'Human heart ମଧ୍ୟ ଦେଇ blood flow କିପରି ହୁଏ?' },
        ],
        ur: [
            { label: 'Plant Cell', text: 'Plant cell کی ساخت اور اس کے organelles کی diagram کے ساتھ وضاحت کریں۔' },
            { label: 'Photosynthesis', text: 'Photosynthesis کیا ہے؟ پودے اپنی خوراک کیسے بناتے ہیں؟' },
            { label: 'Human Heart', text: 'Human heart میں blood flow کیسے ہوتا ہے؟' },
        ],
        en: [
            { label: 'Plant Cell', text: 'Explain the structure of a plant cell and its organelles with a diagram.' },
            { label: 'Photosynthesis', text: 'What is photosynthesis and how do plants make their food?' },
            { label: 'Human Heart', text: 'Describe the flow of blood through the human heart.' },
        ],
    },
    'Social Studies': {
        te: [
            { label: 'French Revolution', text: 'French Revolution కి ప్రధాన కారణాలు ఏమిటి?' },
            { label: 'Indian Constitution', text: 'భారత రాజ్యాంగంలోని ముఖ్యమైన Fundamental Rights ఏమిటి?' },
            { label: 'Monsoon in India', text: 'భారతదేశంలో southwest monsoon ఎలా పనిచేస్తుందో వివరించండి.' },
        ],
        hi: [
            { label: 'French Revolution', text: 'French Revolution के मुख्य कारण क्या थे?' },
            { label: 'Indian Constitution', text: 'भारतीय संविधान के प्रमुख Fundamental Rights कौन-कौन से हैं?' },
            { label: 'Monsoon in India', text: 'भारत में southwest monsoon कैसे काम करता है? समझाएँ।' },
        ],
        ta: [
            { label: 'French Revolution', text: 'French Revolution-க்கான முக்கிய காரணங்கள் என்ன?' },
            { label: 'Indian Constitution', text: 'இந்திய அரசியலமைப்பின் முக்கிய Fundamental Rights என்ன?' },
            { label: 'Monsoon in India', text: 'இந்தியாவில் southwest monsoon எப்படி செயல்படுகிறது என்பதை விளக்குங்கள்.' },
        ],
        kn: [
            { label: 'French Revolution', text: 'French Revolution ಗೆ ಮುಖ್ಯ ಕಾರಣಗಳು ಯಾವುವು?' },
            { label: 'Indian Constitution', text: 'ಭಾರತೀಯ ಸಂವಿಧಾನದ ಪ್ರಮುಖ Fundamental Rights ಯಾವುವು?' },
            { label: 'Monsoon in India', text: 'ಭಾರತದಲ್ಲಿ southwest monsoon ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ವಿವರಿಸಿ.' },
        ],
        ml: [
            { label: 'French Revolution', text: 'French Revolution-ന്റെ പ്രധാന കാരണങ്ങൾ എന്തൊക്കെയായിരുന്നു?' },
            { label: 'Indian Constitution', text: 'ഇന്ത്യൻ ഭരണഘടനയിലെ പ്രധാന Fundamental Rights ഏതൊക്കെയാണ്?' },
            { label: 'Monsoon in India', text: 'ഇന്ത്യയിൽ southwest monsoon എങ്ങനെയാണ് പ്രവർത്തിക്കുന്നത്?' },
        ],
        mr: [
            { label: 'French Revolution', text: 'French Revolution ची मुख्य कारणे कोणती होती?' },
            { label: 'Indian Constitution', text: 'भारतीय संविधानातील प्रमुख Fundamental Rights कोणते आहेत?' },
            { label: 'Monsoon in India', text: 'भारतात southwest monsoon कसा कार्य करतो ते स्पष्ट करा.' },
        ],
        bn: [
            { label: 'French Revolution', text: 'French Revolution-এর প্রধান কারণগুলো কী ছিল?' },
            { label: 'Indian Constitution', text: 'ভারতীয় সংবিধানের মূল Fundamental Rights কী কী?' },
            { label: 'Monsoon in India', text: 'ভারতে southwest monsoon কীভাবে কাজ করে?' },
        ],
        gu: [
            { label: 'French Revolution', text: 'French Revolution ના મુખ્ય કારણો શું હતા?' },
            { label: 'Indian Constitution', text: 'ભારતીય બંધારણના મુખ્ય Fundamental Rights કયા છે?' },
            { label: 'Monsoon in India', text: 'ભારતમાં southwest monsoon કેવી રીતે કામ કરે છે?' },
        ],
        pa: [
            { label: 'French Revolution', text: 'French Revolution ਦੇ ਮੁੱਖ ਕਾਰਨ ਕੀ ਸਨ?' },
            { label: 'Indian Constitution', text: 'ਭਾਰਤੀ ਸੰਵਿਧਾਨ ਦੇ ਮੁੱਖ Fundamental Rights ਕਿਹੜੇ ਹਨ?' },
            { label: 'Monsoon in India', text: 'ਭਾਰਤ ਵਿੱਚ southwest monsoon ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ?' },
        ],
        or: [
            { label: 'French Revolution', text: 'French Revolution ର ମୁଖ୍ୟ କାରଣଗୁଡ଼ିକ କଣ ଥିଲା?' },
            { label: 'Indian Constitution', text: 'ଭାରତୀୟ ସମ୍ବିଧାନର ମୁଖ୍ୟ Fundamental Rights ଗୁଡ଼ିକ କଣ?' },
            { label: 'Monsoon in India', text: 'ଭାରତରେ southwest monsoon କିପରି କାମ କରେ?' },
        ],
        ur: [
            { label: 'French Revolution', text: 'French Revolution کی بنیادی وجوہات کیا تھیں؟' },
            { label: 'Indian Constitution', text: 'بھارتی آئین کے اہم Fundamental Rights کون سے ہیں؟' },
            { label: 'Monsoon in India', text: 'بھارت میں southwest monsoon کیسے کام کرتا ہے؟' },
        ],
        en: [
            { label: 'French Revolution', text: 'What were the main causes of the French Revolution?' },
            { label: 'Indian Constitution', text: 'What are the key Fundamental Rights in the Indian Constitution?' },
            { label: 'Monsoon in India', text: 'Explain how the southwest monsoon works in India.' },
        ],
    },
    English: {
        te: [
            { label: 'Active vs Passive', text: 'Active మరియు passive voice ని 3 సులభమైన examples తో వివరించండి.' },
            { label: 'Tenses Guide', text: 'Present perfect మరియు simple past మధ్య తేడాను ఎలా గుర్తించాలి?' },
            { label: 'Essay Structure', text: 'మంచి 5-paragraph essay రాయడానికి సులభమైన structure ఇవ్వండి.' },
        ],
        hi: [
            { label: 'Active vs Passive', text: 'Active और passive voice को 3 आसान उदाहरणों के साथ समझाएँ।' },
            { label: 'Tenses Guide', text: 'Present perfect और simple past के बीच अंतर कैसे पहचानें?' },
            { label: 'Essay Structure', text: 'एक अच्छा 5-paragraph essay लिखने का आसान structure बताएं।' },
        ],
        ta: [
            { label: 'Active vs Passive', text: 'Active மற்றும் passive voice-ஐ 3 எளிய உதாரணங்களுடன் விளக்குங்கள்.' },
            { label: 'Tenses Guide', text: 'Present perfect மற்றும் simple past இடையே உள்ள வேறுபாட்டை எப்படி அறிவது?' },
            { label: 'Essay Structure', text: 'ஒரு சிறந்த 5-paragraph essay எழுத எளிய structure கொடுங்கள்.' },
        ],
        kn: [
            { label: 'Active vs Passive', text: 'Active ಮತ್ತು passive voice ಅನ್ನು 3 ಸರಳ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ವಿವರಿಸಿ.' },
            { label: 'Tenses Guide', text: 'Present perfect ಮತ್ತು simple past ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು?' },
            { label: 'Essay Structure', text: 'ಉತ್ತಮ 5-paragraph essay ಬರೆಯಲು ಸರಳವಾದ structure ನೀಡಿ.' },
        ],
        ml: [
            { label: 'Active vs Passive', text: 'Active-ഉം passive voice-ഉം 3 ലളിതമായ ഉദാഹരണങ്ങളിലൂടെ വിശദീകരിക്കുക.' },
            { label: 'Tenses Guide', text: 'Present perfect-ഉം simple past-ഉം തമ്മിലുള്ള വ്യത്യാസം എങ്ങനെ മനസ്സിലാക്കാം?' },
            { label: 'Essay Structure', text: 'നല്ലൊരു 5-paragraph essay എഴുതാൻ ലളിതമായ ഒരു structure നൽകുക.' },
        ],
        mr: [
            { label: 'Active vs Passive', text: 'Active आणि passive voice 3 सोप्या उदाहरणांसह स्पष्ट करा.' },
            { label: 'Tenses Guide', text: 'Present perfect आणि simple past मधील फरक कसा ओळखायचा?' },
            { label: 'Essay Structure', text: 'चांगला 5-paragraph essay लिहिण्यासाठी सोपे structure द्या.' },
        ],
        bn: [
            { label: 'Active vs Passive', text: 'Active এবং passive voice ৩টি সহজ উদাহরণসহ ব্যাখ্যা করো।' },
            { label: 'Tenses Guide', text: 'Present perfect এবং simple past-এর মধ্যে পার্থক্য কীভাবে বুঝব?' },
            { label: 'Essay Structure', text: 'একটি ভালো 5-paragraph essay লেখার সহজ structure দাও।' },
        ],
        gu: [
            { label: 'Active vs Passive', text: 'Active અને passive voice ને 3 સરળ ઉદાહરણો સાથે સમજાવો.' },
            { label: 'Tenses Guide', text: 'Present perfect અને simple past વચ્ચેનો તફાવત કેવી રીતે ઓળખવો?' },
            { label: 'Essay Structure', text: 'એક સારો 5-paragraph essay લખવા માટે સરળ structure આપો.' },
        ],
        pa: [
            { label: 'Active vs Passive', text: 'Active ਅਤੇ passive voice ਨੂੰ 3 ਆਸਾਨ ਉਦਾਹਰਣਾਂ ਨਾਲ ਸਮਝਾਓ।' },
            { label: 'Tenses Guide', text: 'Present perfect ਅਤੇ simple past ਵਿੱਚ ਫ਼ਰਕ ਕਿਵੇਂ ਪਛਾਣੀਏ?' },
            { label: 'Essay Structure', text: 'ਇੱਕ ਵਧੀਆ 5-paragraph essay ਲਿਖਣ ਲਈ ਆਸਾਨ structure ਦਿਓ।' },
        ],
        or: [
            { label: 'Active vs Passive', text: 'Active ଏବଂ passive voice କୁ 3ଟି ସହଜ ଉଦାହରଣ ସହିତ ବୁଝାନ୍ତୁ।' },
            { label: 'Tenses Guide', text: 'Present perfect ଏବଂ simple past ମଧ୍ୟରେ ପାର୍ଥକ୍ୟ କିପରି ଜାଣିବି?' },
            { label: 'Essay Structure', text: 'ଏକ ଭଲ 5-paragraph essay ଲେଖିବା ପାଇଁ ସହଜ structure ଦିଅନ୍ତୁ।' },
        ],
        ur: [
            { label: 'Active vs Passive', text: 'Active اور passive voice کو 3 آسان مثالوں کے ساتھ سمجھائیں۔' },
            { label: 'Tenses Guide', text: 'Present perfect اور simple past میں فرق کیسے پہچانیں؟' },
            { label: 'Essay Structure', text: 'ایک اچھا 5-paragraph essay لکھنے کے لیے آسان structure دیں۔' },
        ],
        en: [
            { label: 'Active vs Passive', text: 'Explain active and passive voice with 3 simple examples.' },
            { label: 'Tenses Guide', text: 'How do I tell the difference between present perfect and simple past?' },
            { label: 'Essay Structure', text: 'Give me a simple structure for writing a strong 5-paragraph essay.' },
        ],
    },
    'Computer Science': {
        te: [
            { label: 'Loops in Python', text: 'Python లో for loops మరియు while loops ని dry-run example తో వివరించండి.' },
            { label: 'Binary Numbers', text: 'Decimal 25 ని binary లోకి step by step గా ఎలా convert చేయాలి?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) అంటే సులభమైన భాషలో ఏమిటి?' },
        ],
        hi: [
            { label: 'Loops in Python', text: 'Python में for loops और while loops को dry-run example के साथ समझाएँ।' },
            { label: 'Binary Numbers', text: 'Decimal 25 को binary में step by step कैसे convert करें?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) आसान भाषा में क्या है?' },
        ],
        ta: [
            { label: 'Loops in Python', text: 'Python-ல் for loops மற்றும் while loops-ஐ dry-run example உடன் விளக்குங்கள்.' },
            { label: 'Binary Numbers', text: 'Decimal 25-ஐ binary-ஆக step by step எப்படி மாற்றுவது?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) என்றால் எளிய தமிழில் என்ன?' },
        ],
        kn: [
            { label: 'Loops in Python', text: 'Python ನಲ್ಲಿ for loops ಮತ್ತು while loops ಅನ್ನು dry-run example ಮೂಲಕ ವಿವರಿಸಿ.' },
            { label: 'Binary Numbers', text: 'Decimal 25 ಅನ್ನು binary ಗೆ step by step ಹೇಗೆ convert ಮಾಡುವುದು?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) ಎಂದರೆ ಸರಳವಾಗಿ ಏನು?' },
        ],
        ml: [
            { label: 'Loops in Python', text: 'Python-ലെ for loops-ഉം while loops-ഉം dry-run example സഹിതം വിശദീകരിക്കുക.' },
            { label: 'Binary Numbers', text: 'Decimal 25-നെ binary ആക്കി step by step എങ്ങനെ convert ചെയ്യാം?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) ലളിതമായി എന്താണ്?' },
        ],
        mr: [
            { label: 'Loops in Python', text: 'Python मधील for loops आणि while loops dry-run example सह स्पष्ट करा.' },
            { label: 'Binary Numbers', text: 'Decimal 25 चे binary मध्ये step by step रूपांतर कसे करायचे?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) म्हणजे सोप्या शब्दात काय?' },
        ],
        bn: [
            { label: 'Loops in Python', text: 'Python-এ for loops এবং while loops একটি dry-run example সহ ব্যাখ্যা করো।' },
            { label: 'Binary Numbers', text: 'Decimal 25-কে step by step কীভাবে binary-তে convert করব?' },
            { label: 'Big-O Basics', text: 'সহজ ভাষায় time complexity (Big-O notation) কী?' },
        ],
        gu: [
            { label: 'Loops in Python', text: 'Python માં for loops અને while loops ને dry-run example સાથે સમજાવો.' },
            { label: 'Binary Numbers', text: 'Decimal 25 ને binary માં step by step કેવી રીતે convert કરવું?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) સરળ ભાષામાં શું છે?' },
        ],
        pa: [
            { label: 'Loops in Python', text: 'Python ਵਿੱਚ for loops ਅਤੇ while loops ਨੂੰ dry-run example ਨਾਲ ਸਮਝਾਓ।' },
            { label: 'Binary Numbers', text: 'Decimal 25 ਨੂੰ binary ਵਿੱਚ step by step ਕਿਵੇਂ convert ਕਰੀਏ?' },
            { label: 'Big-O Basics', text: 'Time complexity (Big-O notation) ਆਸਾਨ ਭਾਸ਼ਾ ਵਿੱਚ ਕੀ ਹੈ?' },
        ],
        or: [
            { label: 'Loops in Python', text: 'Python ରେ for loops ଏବଂ while loops କୁ dry-run example ସହିତ ବୁଝାନ୍ତୁ।' },
            { label: 'Binary Numbers', text: 'Decimal 25 କୁ binary ରେ step by step କିପରି convert କରିବି?' },
            { label: 'Big-O Basics', text: 'ସହଜ ଭାଷାରେ time complexity (Big-O notation) କଣ?' },
        ],
        ur: [
            { label: 'Loops in Python', text: 'Python میں for loops اور while loops کو dry-run example کے ساتھ سمجھائیں۔' },
            { label: 'Binary Numbers', text: 'Decimal 25 کو binary میں step by step کیسے convert کریں؟' },
            { label: 'Big-O Basics', text: 'آسان الفاظ میں time complexity (Big-O notation) کیا ہے؟' },
        ],
        en: [
            { label: 'Loops in Python', text: 'Explain for loops and while loops in Python with a dry-run example.' },
            { label: 'Binary Numbers', text: 'How do I convert decimal 25 into binary step by step?' },
            { label: 'Big-O Basics', text: 'What is time complexity (Big-O notation) in simple terms?' },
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
            className={`my-3 p-3 rounded-xl border overflow-x-auto flex justify-center ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'
                }`}
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}

// ==========================================
// LABELED TEXTBOOK DIAGRAM COMPONENT
// ==========================================
function TextbookDiagram({ spec, darkMode = false }) {
    const [zoomed, setZoomed] = useState(false);
    const [imgError, setImgError] = useState(false);

    let data = { id: 'plant-cell', title: 'Textbook Diagram' };
    try {
        data = JSON.parse(spec);
    } catch {
        data.title = (spec || 'Textbook Diagram').trim();
    }

    const src = `/diagrams/${data.id}.svg`;

    return (
        <div
            className={`my-3 rounded-xl border overflow-hidden ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'
                }`}
        >
            <div
                className={`px-3 py-2 border-b flex items-center justify-between text-xs font-semibold ${darkMode ? 'bg-slate-900 border-slate-800 text-indigo-300' : 'bg-slate-50 border-slate-200 text-indigo-900'
                    }`}
            >
                <span>{data.title || data.id}</span>
                {!imgError && (
                    <button
                        type="button"
                        onClick={() => setZoomed((z) => !z)}
                        className={`p-1 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-200 text-slate-600'
                            }`}
                        title={zoomed ? 'Zoom out' : 'Zoom in'}
                    >
                        {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                    </button>
                )}
            </div>
            <div className="p-3 overflow-auto flex justify-center">
                {imgError ? (
                    <p className="text-xs text-slate-400 py-4 text-center">
                        Diagram file not found at <code>{src}</code>. Add <strong>{data.id}.svg</strong> to <code>ClientApp/public/diagrams/</code>.
                    </p>
                ) : (
                    <img
                        src={src}
                        alt={data.title || data.id}
                        className={`transition-transform duration-200 rounded-lg ${zoomed ? 'scale-150 origin-center' : 'max-h-72 w-auto'
                            }`}
                        onError={() => setImgError(true)}
                    />
                )}
            </div>
        </div>
    );
}

// ==========================================
// INTERACTIVE SIMULATIONS
// ==========================================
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
                    <input type="range" min="1" max="24" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>

                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Resistance (R)</span>
                        <span className="font-mono font-semibold">{resistance} Ω</span>
                    </div>
                    <input type="range" min="1" max="20" value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full accent-teal-500" />
                </label>
            </div>

            <div className="flex items-center justify-center pt-1">
                <svg viewBox="0 0 260 90" className="w-full max-w-xs h-24">
                    <rect x="20" y="15" width="220" height="60" rx="8" fill="none" stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="2.5" />
                    <line x1="20" y1="35" x2="20" y2="55" stroke={darkMode ? '#0f172a' : '#ffffff'} strokeWidth="6" />
                    <line x1="12" y1="40" x2="28" y2="40" stroke="#6366f1" strokeWidth="3" />
                    <line x1="16" y1="50" x2="24" y2="50" stroke="#6366f1" strokeWidth="3" />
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
                        <input type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step} value={ctrl.val} onChange={(e) => ctrl.set(Number(e.target.value))} className="w-full accent-indigo-500" />
                    </label>
                ))}
            </div>

            <div className="flex justify-center">
                <svg viewBox={`0 0 ${w} ${h}`} className={`w-full max-w-xs h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <line x1={0} y1={toY(0)} x2={w} y2={toY(0)} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <line x1={toX(0)} y1={0} x2={toX(0)} y2={h} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    {points.length > 1 && <polyline fill="none" stroke="#14b8a6" strokeWidth="2.2" points={points.join(' ')} />}
                </svg>
            </div>
        </div>
    );
}

function MirrorRaySim({ darkMode }) {
    const [focal, setFocal] = useState(10); // cm (concave: f < 0 in Cartesian, positive magnitude here)
    const [objDist, setObjDist] = useState(25); // cm in front of mirror

    const denom = 1 / -focal - 1 / -objDist;
    const imgDist = Math.abs(denom) < 0.001 ? Infinity : 1 / denom;
    const mag = Number.isFinite(imgDist) ? -imgDist / -objDist : 0;
    const isReal = Number.isFinite(imgDist) && imgDist < 0;

    // SVG layout: mirror pole at x=220, axis y=80
    const px = 220, py = 80, scale = 4;
    const fX = px - focal * scale;
    const cX = px - 2 * focal * scale;
    const oX = Math.max(20, px - objDist * scale);
    const oH = 26;
    const iX = Number.isFinite(imgDist) ? Math.min(275, Math.max(20, px + imgDist * scale)) : px;
    const iH = Number.isFinite(mag) ? Math.max(-55, Math.min(55, oH * mag)) : 0;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Concave Mirror Ray Lab</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${darkMode ? 'bg-sky-950 text-sky-300' : 'bg-sky-50 text-sky-700'}`}>
                    {Number.isFinite(imgDist) ? `v = ${imgDist.toFixed(1)} cm • ${isReal ? 'Real' : 'Virtual'} • m = ${mag.toFixed(2)}` : 'Image at Infinity'}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Object Dist (u)</span>
                        <span className="font-mono">{objDist} cm</span>
                    </div>
                    <input type="range" min="5" max="45" value={objDist} onChange={(e) => setObjDist(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Focal Length (f)</span>
                        <span className="font-mono">{focal} cm</span>
                    </div>
                    <input type="range" min="5" max="20" value={focal} onChange={(e) => setFocal(Number(e.target.value))} className="w-full accent-sky-500" />
                </label>
            </div>

            <div className="flex justify-center">
                <svg viewBox="0 0 280 160" className={`w-full max-w-sm h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    {/* Principal axis */}
                    <line x1="10" y1={py} x2="270" y2={py} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" strokeDasharray="4 3" />
                    {/* Concave mirror arc */}
                    <path d="M 210 25 Q 230 80 210 135" fill="none" stroke="#6366f1" strokeWidth="3" />
                    {/* F and C */}
                    <circle cx={fX} cy={py} r="3" fill="#f59e0b" />
                    <text x={fX} y={py + 14} fontSize="10" textAnchor="middle" fill="#f59e0b">F</text>
                    <circle cx={cX} cy={py} r="3" fill="#14b8a6" />
                    <text x={cX} y={py + 14} fontSize="10" textAnchor="middle" fill="#14b8a6">C</text>
                    {/* Object arrow */}
                    <line x1={oX} y1={py} x2={oX} y2={py - oH} stroke="#10b981" strokeWidth="2.5" />
                    <polygon points={`${oX},${py - oH - 5} ${oX - 4},${py - oH + 2} ${oX + 4},${py - oH + 2}`} fill="#10b981" />
                    {/* Ray 1: parallel to axis -> through F */}
                    <line x1={oX} y1={py - oH} x2={px - 2} y2={py - oH} stroke="#f43f5e" strokeWidth="1.2" />
                    <line x1={px - 2} y1={py - oH} x2={fX} y2={py} stroke="#f43f5e" strokeWidth="1.2" />
                    {/* Image arrow */}
                    {Number.isFinite(imgDist) && (
                        <>
                            <line x1={iX} y1={py} x2={iX} y2={py - iH} stroke="#38bdf8" strokeWidth="2.5" strokeDasharray={isReal ? '' : '3 2'} />
                            <text x={iX} y={py - iH + (iH > 0 ? -6 : 12)} fontSize="9" textAnchor="middle" fill="#38bdf8">Image</text>
                        </>
                    )}
                </svg>
            </div>
        </div>
    );
}

function PendulumSim({ darkMode }) {
    const [length, setLength] = useState(1.0); // meters
    const [gravity, setGravity] = useState(9.8); // m/s^2
    const [angle, setAngle] = useState(0);

    const period = 2 * Math.PI * Math.sqrt(length / gravity);

    useEffect(() => {
        let raf;
        const start = performance.now();
        const omega = Math.sqrt(gravity / length);
        const animate = (now) => {
            const t = (now - start) / 1000;
            setAngle(0.45 * Math.sin(omega * t));
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
    }, [length, gravity]);

    const pivotX = 120, pivotY = 18;
    const armPx = 45 + length * 32;
    const bobX = pivotX + Math.sin(angle) * armPx;
    const bobY = pivotY + Math.cos(angle) * armPx;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Simple Pendulum Lab</span>
                <span className={`px-2 py-0.5 rounded-full font-mono font-bold ${darkMode ? 'bg-teal-950 text-teal-300' : 'bg-teal-50 text-teal-700'}`}>
                    T = {period.toFixed(2)} s
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Length (L)</span>
                        <span className="font-mono">{length.toFixed(1)} m</span>
                    </div>
                    <input type="range" min="0.4" max="2.5" step="0.1" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>

                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Gravity (g)</span>
                        <span className="font-mono">{gravity} m/s²</span>
                    </div>
                    <select
                        value={gravity}
                        onChange={(e) => setGravity(Number(e.target.value))}
                        className={`w-full rounded-lg border px-2 py-1 text-xs ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-800'}`}
                    >
                        <option value={9.8}>Earth (9.8 m/s²)</option>
                        <option value={1.62}>Moon (1.62 m/s²)</option>
                        <option value={3.71}>Mars (3.71 m/s²)</option>
                    </select>
                </label>
            </div>

            <div className="flex justify-center">
                <svg viewBox="0 0 240 160" className={`w-full max-w-xs h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <line x1="80" y1={pivotY} x2="160" y2={pivotY} stroke={darkMode ? '#475569' : '#64748b'} strokeWidth="4" />
                    <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#94a3b8" strokeWidth="2" />
                    <circle cx={bobX} cy={bobY} r="10" fill="#14b8a6" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
            </div>
        </div>
    );
}

function PythagorasSim({ darkMode }) {
    const [a, setA] = useState(3);
    const [b, setB] = useState(4);
    const c = Math.sqrt(a * a + b * b);

    const s = 14;
    const x0 = 90, y0 = 115;
    const aPx = a * s;
    const bPx = b * s;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Pythagoras Lab: a² + b² = c²</span>
                <span className={`px-2 py-0.5 rounded-full font-mono font-bold ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                    {a}² + {b}² = {c.toFixed(2)}²
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Base (a)</span>
                        <span className="font-mono">{a}</span>
                    </div>
                    <input type="range" min="1" max="6" step="1" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>
                <label className="space-y-1">
                    <div className="flex justify-between">
                        <span>Height (b)</span>
                        <span className="font-mono">{b}</span>
                    </div>
                    <input type="range" min="1" max="6" step="1" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-teal-500" />
                </label>
            </div>

            <div className="flex justify-center">
                <svg viewBox="0 0 260 150" className={`w-full max-w-xs h-36 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <polygon
                        points={`${x0},${y0} ${x0 + aPx},${y0} ${x0},${y0 - bPx}`}
                        fill="#14b8a6"
                        fillOpacity="0.25"
                        stroke="#14b8a6"
                        strokeWidth="2.5"
                    />
                    <rect x={x0} y={y0 - 8} width="8" height="8" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x={x0 + aPx / 2} y={y0 + 16} fontSize="11" textAnchor="middle" fill="#6366f1">a = {a}</text>
                    <text x={x0 - 20} y={y0 - bPx / 2} fontSize="11" textAnchor="middle" fill="#14b8a6">b = {b}</text>
                    <text x={x0 + aPx / 2 + 18} y={y0 - bPx / 2 - 4} fontSize="11" textAnchor="middle" fill="#f59e0b">c = {c.toFixed(2)}</text>
                </svg>
            </div>
        </div>
    );
}


function TrigCircleSim({ darkMode }) {
    const [angleDeg, setAngleDeg] = useState(45);
    const rad = (angleDeg * Math.PI) / 180;
    const sinV = Math.sin(rad);
    const cosV = Math.cos(rad);
    const tanV = Math.abs(cosV) < 0.01 ? 'Undefined' : (sinV / cosV).toFixed(2);

    const cx = 120, cy = 80, r = 56;
    const px = cx + cosV * r;
    const py = cy - sinV * r;

    const quadrant = angleDeg < 90 ? 'I (All +)' : angleDeg < 180 ? 'II (Sin +)' : angleDeg < 270 ? 'III (Tan +)' : 'IV (Cos +)';

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Trig Unit Circle • θ = {angleDeg}°</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                    Q{quadrant}
                </span>
            </div>

            <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-mono">
                    <span>Angle (θ)</span>
                    <span>{angleDeg}°</span>
                </div>
                <input type="range" min="0" max="360" step="5" value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-indigo-500" />
            </label>

            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono">
                <span className="text-rose-400">sin θ = {sinV.toFixed(2)}</span>
                <span className="text-sky-400">cos θ = {cosV.toFixed(2)}</span>
                <span className="text-amber-400">tan θ = {tanV}</span>
            </div>

            <div className="flex justify-center">
                <svg viewBox="0 0 240 160" className={`w-full max-w-xs h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <line x1="20" y1={cy} x2="220" y2={cy} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <line x1={cx} y1="10" x2={cx} y2="150" stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <circle cx={cx} cy={cy} r={r} fill="none" stroke={darkMode ? '#64748b' : '#94a3b8'} strokeWidth="1.5" strokeDasharray="3 2" />
                    {/* cos (horizontal) */}
                    <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38bdf8" strokeWidth="2.5" />
                    {/* sin (vertical) */}
                    <line x1={px} y1={cy} x2={px} y2={py} stroke="#fb7185" strokeWidth="2.5" />
                    {/* radius */}
                    <line x1={cx} y1={cy} x2={px} y2={py} stroke="#a855f7" strokeWidth="2" />
                    <circle cx={px} cy={py} r="4.5" fill="#f59e0b" />
                </svg>
            </div>
        </div>
    );
}

function LinearSlopeSim({ darkMode }) {
    const [m, setM] = useState(1);
    const [c, setC] = useState(0);

    const w = 240, h = 160;
    const toX = (x) => ((x + 6) / 12) * w;
    const toY = (y) => h - ((y + 6) / 12) * h;

    const x1 = -6, y1 = m * x1 + c;
    const x2 = 6, y2 = m * x2 + c;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold">
                    y = {m}x {c >= 0 ? `+ ${c}` : c}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${darkMode ? 'bg-teal-950 text-teal-300' : 'bg-teal-50 text-teal-700'}`}>
                    Slope: {m} • y-int: (0, {c})
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between font-mono">
                        <span>Slope (m)</span>
                        <span>{m}</span>
                    </div>
                    <input type="range" min="-3" max="3" step="0.5" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>
                <label className="space-y-1">
                    <div className="flex justify-between font-mono">
                        <span>Intercept (c)</span>
                        <span>{c}</span>
                    </div>
                    <input type="range" min="-4" max="4" step="1" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-teal-500" />
                </label>
            </div>

            <div className="flex justify-center">
                <svg viewBox={`0 0 ${w} ${h}`} className={`w-full max-w-xs h-40 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <line x1={0} y1={toY(0)} x2={w} y2={toY(0)} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <line x1={toX(0)} y1={0} x2={toX(0)} y2={h} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    <line x1={toX(x1)} y1={toY(y1)} x2={toX(x2)} y2={toY(y2)} stroke="#14b8a6" strokeWidth="2.5" />
                    <circle cx={toX(0)} cy={toY(c)} r="4" fill="#f59e0b" />
                </svg>
            </div>
        </div>
    );
}

function ProjectileSim({ darkMode }) {
    const [angleDeg, setAngleDeg] = useState(45);
    const [velocity, setVelocity] = useState(20);
    const g = 9.8;
    const rad = (angleDeg * Math.PI) / 180;

    const range = (velocity * velocity * Math.sin(2 * rad)) / g;
    const maxH = (velocity * velocity * Math.sin(rad) * Math.sin(rad)) / (2 * g);
    const flightTime = (2 * velocity * Math.sin(rad)) / g;

    const w = 260, h = 150, pad = 20;
    const scaleX = (w - 2 * pad) / 100;
    const scaleY = (h - 2 * pad) / 50;

    const pts = [];
    for (let t = 0; t <= flightTime + 0.05; t += flightTime / 30 || 0.1) {
        const x = velocity * Math.cos(rad) * t;
        const y = Math.max(0, velocity * Math.sin(rad) * t - 0.5 * g * t * t);
        pts.push(`${(pad + x * scaleX).toFixed(1)},${(h - pad - y * scaleY).toFixed(1)}`);
    }

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Projectile Motion Lab</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${darkMode ? 'bg-sky-950 text-sky-300' : 'bg-sky-50 text-sky-700'}`}>
                    R = {range.toFixed(1)} m • H = {maxH.toFixed(1)} m
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                    <div className="flex justify-between font-mono">
                        <span>Angle (θ)</span>
                        <span>{angleDeg}°</span>
                    </div>
                    <input type="range" min="15" max="80" step="1" value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-indigo-500" />
                </label>
                <label className="space-y-1">
                    <div className="flex justify-between font-mono">
                        <span>Velocity (v)</span>
                        <span>{velocity} m/s</span>
                    </div>
                    <input type="range" min="10" max="30" step="1" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} className="w-full accent-sky-500" />
                </label>
            </div>

            <div className="flex justify-center">
                <svg viewBox={`0 0 ${w} ${h}`} className={`w-full max-w-sm h-36 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1.5" />
                    <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke={darkMode ? '#475569' : '#94a3b8'} strokeWidth="1" />
                    {pts.length > 1 && <polyline fill="none" stroke="#38bdf8" strokeWidth="2.5" points={pts.join(' ')} />}
                </svg>
            </div>
        </div>
    );
}


function PeriodicTableSim({ darkMode }) {
    const elements = [
        { z: 1, sym: 'H', name: 'Hydrogen', mass: '1.008', group: 'Nonmetal', cfg: '1s¹', period: 1 },
        { z: 2, sym: 'He', name: 'Helium', mass: '4.003', group: 'Noble Gas', cfg: '1s²', period: 1 },
        { z: 3, sym: 'Li', name: 'Lithium', mass: '6.941', group: 'Alkali Metal', cfg: '2, 1', period: 2 },
        { z: 4, sym: 'Be', name: 'Beryllium', mass: '9.012', group: 'Alkaline Earth', cfg: '2, 2', period: 2 },
        { z: 5, sym: 'B', name: 'Boron', mass: '10.81', group: 'Metalloid', cfg: '2, 3', period: 2 },
        { z: 6, sym: 'C', name: 'Carbon', mass: '12.01', group: 'Nonmetal', cfg: '2, 4', period: 2 },
        { z: 7, sym: 'N', name: 'Nitrogen', mass: '14.01', group: 'Nonmetal', cfg: '2, 5', period: 2 },
        { z: 8, sym: 'O', name: 'Oxygen', mass: '16.00', group: 'Nonmetal', cfg: '2, 6', period: 2 },
        { z: 9, sym: 'F', name: 'Fluorine', mass: '19.00', group: 'Halogen', cfg: '2, 7', period: 2 },
        { z: 10, sym: 'Ne', name: 'Neon', mass: '20.18', group: 'Noble Gas', cfg: '2, 8', period: 2 },
        { z: 11, sym: 'Na', name: 'Sodium', mass: '22.99', group: 'Alkali Metal', cfg: '2, 8, 1', period: 3 },
        { z: 12, sym: 'Mg', name: 'Magnesium', mass: '24.31', group: 'Alkaline Earth', cfg: '2, 8, 2', period: 3 },
        { z: 13, sym: 'Al', name: 'Aluminium', mass: '26.98', group: 'Post-Transition', cfg: '2, 8, 3', period: 3 },
        { z: 14, sym: 'Si', name: 'Silicon', mass: '28.09', group: 'Metalloid', cfg: '2, 8, 4', period: 3 },
        { z: 15, sym: 'P', name: 'Phosphorus', mass: '30.97', group: 'Nonmetal', cfg: '2, 8, 5', period: 3 },
        { z: 16, sym: 'S', name: 'Sulfur', mass: '32.07', group: 'Nonmetal', cfg: '2, 8, 6', period: 3 },
        { z: 17, sym: 'Cl', name: 'Chlorine', mass: '35.45', group: 'Halogen', cfg: '2, 8, 7', period: 3 },
        { z: 18, sym: 'Ar', name: 'Argon', mass: '39.95', group: 'Noble Gas', cfg: '2, 8, 8', period: 3 },
        { z: 19, sym: 'K', name: 'Potassium', mass: '39.10', group: 'Alkali Metal', cfg: '2, 8, 8, 1', period: 4 },
        { z: 20, sym: 'Ca', name: 'Calcium', mass: '40.08', group: 'Alkaline Earth', cfg: '2, 8, 8, 2', period: 4 },
        { z: 26, sym: 'Fe', name: 'Iron', mass: '55.85', group: 'Transition Metal', cfg: '2, 8, 14, 2', period: 4 },
        { z: 29, sym: 'Cu', name: 'Copper', mass: '63.55', group: 'Transition Metal', cfg: '2, 8, 18, 1', period: 4 },
        { z: 30, sym: 'Zn', name: 'Zinc', mass: '65.38', group: 'Transition Metal', cfg: '2, 8, 18, 2', period: 4 },
        { z: 47, sym: 'Ag', name: 'Silver', mass: '107.87', group: 'Transition Metal', cfg: '2, 8, 18, 18, 1', period: 5 },
    ];
    const [selected, setSelected] = useState(elements[5]); // Carbon

    const groupColors = {
        'Nonmetal': darkMode ? 'bg-emerald-950/70 border-emerald-700 text-emerald-200' : 'bg-emerald-50 border-emerald-300 text-emerald-900',
        'Noble Gas': darkMode ? 'bg-violet-950/70 border-violet-700 text-violet-200' : 'bg-violet-50 border-violet-300 text-violet-900',
        'Alkali Metal': darkMode ? 'bg-rose-950/70 border-rose-700 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-900',
        'Alkaline Earth': darkMode ? 'bg-amber-950/70 border-amber-700 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-900',
        'Metalloid': darkMode ? 'bg-teal-950/70 border-teal-700 text-teal-200' : 'bg-teal-50 border-teal-300 text-teal-900',
        'Halogen': darkMode ? 'bg-sky-950/70 border-sky-700 text-sky-200' : 'bg-sky-50 border-sky-300 text-sky-900',
        'Post-Transition': darkMode ? 'bg-indigo-950/70 border-indigo-700 text-indigo-200' : 'bg-indigo-50 border-indigo-300 text-indigo-900',
        'Transition Metal': darkMode ? 'bg-slate-800 border-slate-600 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800',
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Interactive Periodic Table Explorer</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${darkMode ? 'bg-emerald-950 text-emerald-300' : 'bg-emerald-50 text-emerald-700'}`}>
                    Z = {selected.z} • {selected.sym} ({selected.name})
                </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
                {elements.map((el) => {
                    const isSel = el.z === selected.z;
                    return (
                        <button
                            key={el.z}
                            type="button"
                            onClick={() => setSelected(el)}
                            className={`p-1.5 rounded-lg border text-center transition-all ${groupColors[el.group] || ''} ${isSel ? 'ring-2 ring-indigo-500 scale-105 font-bold' : 'opacity-85 hover:opacity-100'}`}
                        >
                            <div className="text-[9px] opacity-75 leading-none">{el.z}</div>
                            <div className="text-xs font-bold leading-tight mt-0.5">{el.sym}</div>
                        </button>
                    );
                })}
            </div>

            <div className={`p-2.5 rounded-xl border text-xs grid grid-cols-2 sm:grid-cols-4 gap-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                <div><span className="text-[10px] opacity-60 block">Element</span><span className="font-semibold">{selected.name}</span></div>
                <div><span className="text-[10px] opacity-60 block">Atomic Mass</span><span className="font-mono font-semibold">{selected.mass} u</span></div>
                <div><span className="text-[10px] opacity-60 block">Category</span><span className="font-semibold">{selected.group}</span></div>
                <div><span className="text-[10px] opacity-60 block">Config (Shells)</span><span className="font-mono font-semibold">{selected.cfg}</span></div>
            </div>
        </div>
    );
}

function EquationBalancerSim({ darkMode }) {
    const reactions = [
        {
            label: 'Water Formation',
            eq: (c) => `${c[0]} H₂ + ${c[1]} O₂ → ${c[2]} H₂O`,
            atoms: (c) => [
                { el: 'H', lhs: 2 * c[0], rhs: 2 * c[2] },
                { el: 'O', lhs: 2 * c[1], rhs: 1 * c[2] },
            ],
            names: ['H₂', 'O₂', 'H₂O'],
            solution: [2, 1, 2],
        },
        {
            label: 'Haber Process (Ammonia)',
            eq: (c) => `${c[0]} N₂ + ${c[1]} H₂ → ${c[2]} NH₃`,
            atoms: (c) => [
                { el: 'N', lhs: 2 * c[0], rhs: 1 * c[2] },
                { el: 'H', lhs: 2 * c[1], rhs: 3 * c[2] },
            ],
            names: ['N₂', 'H₂', 'NH₃'],
            solution: [1, 3, 2],
        },
        {
            label: 'Iron Oxide Formation',
            eq: (c) => `${c[0]} Fe + ${c[1]} O₂ → ${c[2]} Fe₂O₃`,
            atoms: (c) => [
                { el: 'Fe', lhs: 1 * c[0], rhs: 2 * c[2] },
                { el: 'O', lhs: 2 * c[1], rhs: 3 * c[2] },
            ],
            names: ['Fe', 'O₂', 'Fe₂O₃'],
            solution: [4, 3, 2],
        },
    ];

    const [rIdx, setRIdx] = useState(0);
    const [coeffs, setCoeffs] = useState([1, 1, 1]);
    const rxn = reactions[rIdx];
    const counts = rxn.atoms(coeffs);
    const isBalanced = counts.every((a) => a.lhs === a.rhs);

    const updateCoeff = (i, val) => {
        setCoeffs((prev) => prev.map((c, idx) => (idx === i ? val : c)));
    };

    const switchReaction = (idx) => {
        setRIdx(idx);
        setCoeffs([1, 1, 1]);
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Chemical Equation Balancer</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${isBalanced ? (darkMode ? 'bg-emerald-950 text-emerald-300' : 'bg-emerald-100 text-emerald-800') : (darkMode ? 'bg-amber-950 text-amber-300' : 'bg-amber-100 text-amber-800')}`}>
                    {isBalanced ? 'Balanced ✓' : 'Unbalanced'}
                </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
                {reactions.map((r, idx) => (
                    <button
                        key={r.label}
                        type="button"
                        onClick={() => switchReaction(idx)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${idx === rIdx ? 'bg-indigo-600 border-indigo-500 text-white' : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                    >
                        {r.label}
                    </button>
                ))}
            </div>

            <div className={`p-2.5 rounded-xl border text-center font-mono text-sm font-bold ${darkMode ? 'bg-slate-900 border-slate-700 text-indigo-300' : 'bg-white border-slate-200 text-indigo-900'}`}>
                {rxn.eq(coeffs)}
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
                {rxn.names.map((name, i) => (
                    <label key={name} className="space-y-1">
                        <div className="flex justify-between font-mono">
                            <span>{name}</span>
                            <span className="font-bold">{coeffs[i]}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            step="1"
                            value={coeffs[i]}
                            onChange={(e) => updateCoeff(i, Number(e.target.value))}
                            className="w-full accent-emerald-500"
                        />
                    </label>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
                {counts.map((a) => {
                    const eq = a.lhs === a.rhs;
                    return (
                        <div
                            key={a.el}
                            className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between font-mono ${eq ? (darkMode ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800') : (darkMode ? 'bg-rose-950/40 border-rose-800 text-rose-300' : 'bg-rose-50 border-rose-200 text-rose-800')}`}
                        >
                            <span className="font-bold">{a.el}</span>
                            <span>{a.lhs} {eq ? '=' : '≠'} {a.rhs}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function SimulationCard({ type, darkMode = false }) {
    const cleanType = (type || '').trim().toLowerCase();

    return (
        <div
            className={`my-3 p-3.5 rounded-xl border ${darkMode ? 'bg-slate-950/90 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
        >
            {cleanType === 'ohms-law' && <OhmsLawSim darkMode={darkMode} />}
            {cleanType === 'quadratic' && <QuadraticSim darkMode={darkMode} />}
            {cleanType === 'mirror-ray' && <MirrorRaySim darkMode={darkMode} />}
            {cleanType === 'pendulum' && <PendulumSim darkMode={darkMode} />}
            {cleanType === 'pythagoras' && <PythagorasSim darkMode={darkMode} />}
            {cleanType === 'trig-circle' && <TrigCircleSim darkMode={darkMode} />}
            {cleanType === 'linear-slope' && <LinearSlopeSim darkMode={darkMode} />}
            {cleanType === 'projectile' && <ProjectileSim darkMode={darkMode} />}
            {cleanType === 'periodic-table' && <PeriodicTableSim darkMode={darkMode} />}
            {cleanType === 'equation-balancer' && <EquationBalancerSim darkMode={darkMode} />}
        </div>
    );
}

// ==========================================
// 2. RICH MESSAGE FORMATTER & QUIZ CARD
// ==========================================
function NextSuggestions({ raw, onSelect, label, darkMode = false, disabled = false }) {
    let items = [];
    try {
        items = JSON.parse((raw || '').trim());
    } catch {
        return null;
    }

    if (!Array.isArray(items) || items.length === 0) return null;

    return (
        <div
            className={`mt-3 pt-2.5 border-t print:hidden ${darkMode ? 'border-slate-800' : 'border-slate-100'
                }`}
        >
            <p
                className={`text-sm font-semibold mt-1 mb-2 ${darkMode ? 'text-orange-500' : 'text-orange-600'}`}>
                {label || 'Explore next'}
            </p>
            <div className="flex flex-wrap gap-1.5">
                {items.map((prompt, idx) => (
                    <button
                        key={idx}
                        type="button"
                        disabled={disabled}
                        onClick={() => onSelect(prompt)}
                        className={`text-left text-xs px-3 py-1.5 rounded-xl border transition-all disabled:opacity-40 cursor-pointer ${darkMode
                            ? 'bg-slate-800/80 border-slate-700 text-teal-300 hover:border-teal-500 hover:bg-slate-800'
                            : 'bg-indigo-50/70 border-indigo-200 text-indigo-700 hover:border-indigo-400 hover:bg-indigo-100'
                            }`}
                    >
                        {prompt} →
                    </button>
                ))}
            </div>
        </div>
    );
}

function FormattedMessage({ text, darkMode = false, onFollowUp, isLoading = false, nextLabel }) {
    const safeText = (text || '')
        // Escape '&' inside \text{...}
        .replace(
            /\\text\{([^}]*)\}/g,
            (match, inner) => `\\text{${inner.replace(/(?<!\\)&/g, '\\&')}}`
        )
        ;

    return (
        <div
            className={`text-sm leading-relaxed space-y-2 break-words [&_.katex-display]:my-2.5 [&_.katex-display]:block [&_.katex-display]:w-full [&_.katex-display]:text-center [&_.katex-display]:overflow-x-auto ${darkMode ? 'text-slate-200 [&_.katex]:text-slate-100' : 'text-slate-700'
                }`}
        >
            <ReactMarkdown
                remarkPlugins={[remarkMath, remarkGfm]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    table: ({ node, ...props }) => (
                        <div className="overflow-x-auto my-3">
                            <table className={`w-full text-xs text-left border-collapse rounded-lg border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`} {...props} />
                        </div>
                    ),
                    thead: ({ node, ...props }) => (
                        <thead className={darkMode ? 'bg-slate-800 text-indigo-300 font-semibold' : 'bg-indigo-50 text-indigo-950 font-semibold'} {...props} />
                    ),
                    th: ({ node, ...props }) => <th className={`px-3 py-2 border whitespace-nowrap ${darkMode ? 'border-slate-700' : 'border-slate-200'}`} {...props} />,
                    td: ({ node, ...props }) => <td className={`px-3 py-2 border align-top ${darkMode ? 'border-slate-700 text-slate-200' : 'border-slate-200 text-slate-700'}`} {...props} />,
                    h1: ({ node, ...props }) => <h1 className={`text-base font-bold mt-3 mb-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-950'}`} {...props} />,
                    h2: ({ node, ...props }) => <h2 className={`text-sm font-bold mt-3 mb-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-950'}`} {...props} />,
                    h3: ({ node, ...props }) => <h3 className={`text-sm font-semibold mt-2 mb-1 ${darkMode ? 'text-teal-300' : 'text-indigo-900'}`} {...props} />,
                    hr: () => <hr className={`my-2 ${darkMode ? 'border-slate-700' : 'border-slate-200'}`} />,
                    strong: ({ node, ...props }) => <strong className={`font-semibold ${darkMode ? 'text-indigo-300' : 'text-indigo-950'}`} {...props} />,
                    pre: ({ node, children, ...props }) => {
                        const child = node?.children?.[0];
                        const classNames = child?.properties?.className || [];
                        const isCustomBlock =
                            Array.isArray(classNames) &&
                            classNames.some((c) =>
                                /^language-(next|mermaid|simulation|diagram|svg)$/.test(c)
                            );

                        if (isCustomBlock) {
                            return <>{children}</>;
                        }

                        return (
                            <pre
                                className={`my-3 p-3.5 rounded-xl border overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed ${darkMode
                                    ? 'bg-slate-950 border-slate-700 text-slate-100'
                                    : 'bg-slate-900 border-slate-800 text-slate-100'
                                    }`}
                                {...props}
                            >
                                {children}
                            </pre>
                        );
                    },
                    code: ({ node, inline, className, children, ...props }) => {
                        const langMatch = /language-(\w+)/.exec(className || '');
                        const lang = langMatch ? langMatch[1] : '';

                        if (!inline && lang === 'mermaid') {
                            return <MermaidDiagram chart={String(children)} darkMode={darkMode} />;
                        }

                        if (!inline && lang === 'simulation') {
                            return <SimulationCard darkMode={darkMode} type={String(children)} />;
                        }

                        if (!inline && lang === 'diagram') {
                            return <TextbookDiagram darkMode={darkMode} spec={String(children)} />;
                        }

                        if (!inline && lang === 'svg') {
                            const rawSvg = String(children).trim();
                            const safeSvg = rawSvg
                                .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
                                .replace(/\son\w+="[^"]*"/gi, '')
                                .replace(/\son\w+='[^']*'/gi, '');

                            return (
                                <div
                                    className={`my-3 p-3 rounded-xl border overflow-x-auto flex justify-center ${darkMode ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'
                                        }`}
                                    dangerouslySetInnerHTML={{ __html: safeSvg }}
                                />
                            );
                        }

                        if (!inline && lang === 'next') {
                            return onFollowUp ? (
                                <NextSuggestions
                                    raw={String(children)}
                                    onSelect={onFollowUp}
                                    label={nextLabel}
                                    darkMode={darkMode}
                                    disabled={isLoading}
                                />
                            ) : null;
                        }

                        // Multi-line fenced code block (inside <pre>) — clean text, no pill highlight
                        if (!inline) {
                            return (
                                <code className="font-mono text-inherit bg-transparent p-0" {...props}>
                                    {children}
                                </code>
                            );
                        }

                        // Inline code pill (e.g., `while`, `i = 1`)
                        return (
                            <code
                                className={`px-1.5 py-0.5 rounded font-mono text-[0.9em] ${darkMode ? 'bg-slate-800 text-teal-300' : 'bg-indigo-50 text-indigo-700'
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

function QuizCard({ rawText, onNextQuestion, onResult, darkMode = false }) {
    const [selectedIdx, setSelectedIdx] = useState(null);

    let quiz = null;
    try {
        // 1. Strip ONLY the outer ```json ... ``` fences if present
        let jsonStr = rawText
            .trim()
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/, '')
            .trim();

        // 2. Fallback: extract from the FIRST '{' to the LAST '}'
        if (!jsonStr.startsWith('{')) {
            const firstBrace = rawText.indexOf('{');
            const lastBrace = rawText.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace > firstBrace) {
                jsonStr = rawText.slice(firstBrace, lastBrace + 1).trim();
            }
        }

        quiz = JSON.parse(jsonStr);
    } catch {
        return <FormattedMessage text={rawText} darkMode={darkMode} />;
    }

    if (!quiz || !Array.isArray(quiz.options)) {
        return <FormattedMessage text={rawText} darkMode={darkMode} />;
    }

    const isAnswered = selectedIdx !== null;
    const isCorrect = selectedIdx === quiz.correctIndex;

    const handleSelect = (idx) => {
        if (isAnswered) return;
        setSelectedIdx(idx);
        if (onResult) {
            onResult({
                correct: idx === quiz.correctIndex,
                question: quiz.question,
                options: quiz.options,
                correctIndex: quiz.correctIndex,
                explanation: quiz.explanation,
                trendTag: quiz.trendTag,
            });
        }
    };

    return (
        <div className="space-y-3">
            {quiz.trendTag && (
                <span
                    className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${darkMode
                        ? 'bg-amber-950/60 border-amber-700/70 text-amber-300'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}
                >
                    <Flame className="w-3 h-3" />
                    {quiz.trendTag}
                </span>
            )}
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
                            onClick={() => handleSelect(idx)}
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
                        {isCorrect ? 'Correct! Great job!' : 'Not quite — added to your 1-3-7 day Daily Review queue!'}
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
const isGuidedComplete = (msg, msgIndex, allMessages) => {
    const isLatest = msgIndex === allMessages.length - 1;
    if (!isLatest) return true;

    const prevUser = [...allMessages.slice(0, msgIndex)]
        .reverse()
        .find((m) => m.role === 'user');
    if (prevUser && /show\s+full\s+solution/i.test(prevUser.text)) {
        return true;
    }

    const text = msg.text || '';

    const stepMatch = text.match(/Step\s+(\d+)\s+of\s+(\d+)/i);
    if (stepMatch && Number(stepMatch[1]) >= Number(stepMatch[2])) {
        return true;
    }

    if (/✅|Final Answer|Complete Solution/i.test(text)) {
        return true;
    }

    return false;
};

export default function VidyaMitraTutor() {
    const [showSplash, setShowSplash] = useState(true);
    const [splashPhase, setSplashPhase] = useState('orbit');

    const [selectedLang, setSelectedLang] = useState(() => {
        try {
            const savedCode = localStorage.getItem('vidyamitra_language');
            if (savedCode) {
                const found = LANGUAGES.find((l) => l.code === savedCode);
                if (found) return found;
            }
        } catch { }
        return LANGUAGES.find((l) => l.code === 'te') || LANGUAGES[0];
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
    const [tutorMode, setTutorMode] = useState('direct');
    const abortControllerRef = useRef(null);
    const stoppedByUserRef = useRef(false);
    const [sidebarTab, setSidebarTab] = useState('settings'); // 'settings' | 'saved' | 'history'

    const stopGeneration = () => {
        stoppedByUserRef.current = true;
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
        setIsLoading(false);
    };

    const [darkMode, setDarkMode] = useState(() => {
        try {
            const saved = localStorage.getItem('vidyamitra_theme');
            return saved ? saved === 'dark' : true;
        } catch {
            return true;
        }
    });

    const [messages, setMessages] = useState([]);
    const [activeSessionId, setActiveSessionId] = useState(() => Date.now().toString());
    const [sessions, setSessions] = useState(() => {
        try {
            const stored = localStorage.getItem('vidyamitra_sessions');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [failedRequest, setFailedRequest] = useState(null);

    const [imagePreview, setImagePreview] = useState(null);
    const [imageBase64, setImageBase64] = useState(null);
    const [attachmentName, setAttachmentName] = useState('');
    const fileInputRef = useRef(null);

    const [isListening, setIsListening] = useState(false);
    const [speakingMsgId, setSpeakingMsgId] = useState(null);
    const recognitionRef = useRef(null);

    const [savedDoubts, setSavedDoubts] = useState(() => {
        try {
            const stored = localStorage.getItem('vidyamitra_saved_doubts');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Spaced-Repetition Review Queue (1, 3, 7 days)
    const [reviewQueue, setReviewQueue] = useState(() => {
        try {
            const stored = localStorage.getItem('vidyamitra_review_queue');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('vidyamitra_review_queue', JSON.stringify(reviewQueue));
        } catch { }
    }, [reviewQueue]);

    const dueReviews = reviewQueue.filter((item) => item.nextReviewAt <= Date.now());

    const handleQuizResult = (result, msg) => {
        setProgress((prev) => ({
            ...prev,
            quizAttempted: (prev.quizAttempted || 0) + 1,
            quizCorrect: (prev.quizCorrect || 0) + (result.correct ? 1 : 0),
        }));
        const key = (result.question || '').trim().slice(0, 120);
        if (!key) return;

        setReviewQueue((prev) => {
            const existing = prev.find((item) => item.id === key);
            if (result.correct) {
                if (!existing) return prev;
                const nextStep = Math.min(existing.stage + 1, 3);
                if (nextStep >= 3) {
                    return prev.filter((item) => item.id !== key);
                }
                const days = nextStep === 1 ? 3 : 7;
                return prev.map((item) =>
                    item.id === key
                        ? { ...item, stage: nextStep, nextReviewAt: Date.now() + days * 86400000 }
                        : item
                );
            } else {
                const oneDayMs = 86400000;
                const entry = {
                    id: key,
                    subject: msg.subject || subject,
                    board: msg.board || board,
                    grade: msg.grade || grade,
                    lang: msg.lang || selectedLang.name,
                    question: result.question,
                    options: result.options,
                    correctIndex: result.correctIndex,
                    explanation: result.explanation,
                    trendTag: result.trendTag || '',
                    stage: 0,
                    nextReviewAt: Date.now() + oneDayMs,
                };
                return existing
                    ? prev.map((item) => (item.id === key ? entry : item))
                    : [entry, ...prev].slice(0, 50);
            }
        });
    };

    const shareSavedToWhatsApp = () => {
        if (savedDoubts.length === 0) return;
        const lines = [
            `*VidyaMitra AI • Saved Study Notes (${board} Class ${grade})*`,
            '',
            ...savedDoubts.slice(0, 8).map((item, idx) => {
                const snippet = (item.fullText || item.preview || '')
                    .replace(/```[\s\S]*?```/g, '')
                    .replace(/\n{2,}/g, '\n')
                    .trim()
                    .slice(0, 260);
                return `${idx + 1}. *${item.title}* (${item.lang})\n${snippet}`;
            }),
        ];
        const url = `https://wa.me/?text=${encodeURIComponent(lines.join('\n\n'))}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    // Parent / Progress Summary state (localStorage)
    const [progress, setProgress] = useState(() => {
        try {
            const stored = localStorage.getItem('vidyamitra_progress');
            return stored
                ? JSON.parse(stored)
                : { totalQuestions: 0, quizAttempted: 0, quizCorrect: 0, streakDays: 0, lastActiveDate: '', bySubject: {} };
        } catch {
            return { totalQuestions: 0, quizAttempted: 0, quizCorrect: 0, streakDays: 0, lastActiveDate: '', bySubject: {} };
        }
    });
    const [parentPin, setParentPin] = useState(() => {
        try { return localStorage.getItem('vidyamitra_parent_pin') || ''; } catch { return ''; }
    });
    const [showProgress, setShowProgress] = useState(false);
    const [progressUnlocked, setProgressUnlocked] = useState(false);
    const [pinInput, setPinInput] = useState('');
    const [newPinInput, setNewPinInput] = useState('');
    const [pinError, setPinError] = useState('');

    useEffect(() => {
        try { localStorage.setItem('vidyamitra_progress', JSON.stringify(progress)); } catch { }
    }, [progress]);

    useEffect(() => {
        try {
            if (parentPin) localStorage.setItem('vidyamitra_parent_pin', parentPin);
            else localStorage.removeItem('vidyamitra_parent_pin');
        } catch { }
    }, [parentPin]);

    const recordQuestionAsked = (subj) => {
        const today = new Date().toISOString().slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        setProgress((prev) => {
            const nextStreak =
                prev.lastActiveDate === today
                    ? Math.max(1, prev.streakDays || 1)
                    : prev.lastActiveDate === yesterday
                        ? (prev.streakDays || 0) + 1
                        : 1;
            return {
                ...prev,
                totalQuestions: (prev.totalQuestions || 0) + 1,
                streakDays: nextStreak,
                lastActiveDate: today,
                bySubject: {
                    ...(prev.bySubject || {}),
                    [subj]: ((prev.bySubject && prev.bySubject[subj]) || 0) + 1,
                },
            };
        });
    };

    const openProgressModal = () => {
        setPinInput('');
        setPinError('');
        setProgressUnlocked(!parentPin);
        setShowProgress(true);
    };

    // Flashcards modal state
    const [showFlashcards, setShowFlashcards] = useState(false);
    const [flashcardIndex, setFlashcardIndex] = useState(0);
    const [flashcardFlipped, setFlashcardFlipped] = useState(false);

    const [sidebarOpen, setSidebarOpen] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
    );
    const [showUpdates, setShowUpdates] = useState(false);
    const [isOnline, setIsOnline] = useState(() =>
        typeof navigator !== 'undefined' ? navigator.onLine : true
    );
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Persist preferences
    useEffect(() => {
        try { localStorage.setItem('vidyamitra_board', board); } catch { }
    }, [board]);

    useEffect(() => {
        try { localStorage.setItem('vidyamitra_language', selectedLang.code); } catch { }
    }, [selectedLang]);

    useEffect(() => {
        try { localStorage.setItem('vidyamitra_theme', darkMode ? 'dark' : 'light'); } catch { }
    }, [darkMode]);

    useEffect(() => {
        try { localStorage.setItem('vidyamitra_saved_doubts', JSON.stringify(savedDoubts)); } catch { }
    }, [savedDoubts]);

    // Auto-save Chat History sessions
    useEffect(() => {
        if (messages.length === 0) return;
        const firstUser = messages.find((m) => m.role === 'user');
        const title = firstUser ? firstUser.text.slice(0, 48) + (firstUser.text.length > 48 ? '...' : '') : `${subject} Session`;

        setSessions((prev) => {
            const filtered = prev.filter((s) => s.id !== activeSessionId);
            const updated = [
                {
                    id: activeSessionId,
                    title,
                    subject,
                    board,
                    grade,
                    lang: selectedLang.name,
                    updatedAt: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
                    messages,
                },
                ...filtered,
            ].slice(0, 25);
            try { localStorage.setItem('vidyamitra_sessions', JSON.stringify(updated)); } catch { }
            return updated;
        });
    }, [messages, activeSessionId, subject, board, grade, selectedLang.name]);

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

    // Load Google Fonts for all 12 Indic scripts
    useEffect(() => {
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Noto+Sans+Gurmukhi:wght@400;500;600;700&family=Noto+Sans+Oriya:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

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

        let userMsg = null;
        for (let i = msgIndex - 1; i >= 0; i--) {
            if (messages[i].role === 'user') {
                userMsg = messages[i];
                break;
            }
        }
        if (!userMsg) return;

        setMessages((prev) => prev.slice(0, msgIndex));
        setTimeout(() => sendMessage(userMsg.text), 0);
    };

    const sendMessage = async (overrideText) => {
        const textToSend = (overrideText !== undefined ? overrideText : input).trim();
        if (!textToSend && !imageBase64) return;
        if (!navigator.onLine) {
            setErrorMsg('You are offline. Connect to the internet to ask new doubts — your Saved Doubts and Flashcards still work offline!');
            return;
        }
        setErrorMsg('');

        const isPdfAttachment = imagePreview === 'pdf';
        const userMessage = {
            id: Date.now().toString(),
            role: 'user',
            text:
                textToSend ||
                (isPdfAttachment
                    ? 'Please read this uploaded PDF and help me understand it.'
                    : 'Please look at this problem image and help me solve it.'),
            image: imagePreview,
            fileName: isPdfAttachment ? (attachmentName || 'chapter.pdf') : '',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        const currentBase64 = imageBase64;
        recordQuestionAsked(subject);
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setImagePreview(null);
        setImageBase64(null);
        setAttachmentName('');
        setIsLoading(true);

        stoppedByUserRef.current = false;
        const controller = new AbortController();
        abortControllerRef.current = controller;
        const timeoutId = setTimeout(() => controller.abort(), 45000);

        try {
            const apiBase = import.meta.env.VITE_API_URL || '';
            const history = messages.map((m) => ({
                role: m.role,
                text: m.text,
            }));

            const response = await fetch(`${apiBase}/api/tutor/ask`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: controller.signal,
                body: JSON.stringify({
                    question: `[${board} Class ${grade} ${subject}] ${userMessage.text}`,
                    language: selectedLang.name,
                    subject,
                    board,
                    codeMixMode: codeMix,
                    tutorMode,
                    imageBase64: currentBase64,
                    history,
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
                    if (voiceModeRef.current) setTimeout(() => toggleVoiceInput(), 350);
                };
                utterance.onerror = () => setSpeakingMsgId(null);
                setSpeakingMsgId(aiMessage.id);
                window.speechSynthesis.speak(utterance);
            }
        } catch (err) {
            clearTimeout(timeoutId);
            abortControllerRef.current = null;

            if (err.name === 'AbortError' && stoppedByUserRef.current) {
                setErrorMsg('Response stopped.');
                setFailedRequest({ text: userMessage.text, base64: currentBase64, preview: userMessage.image });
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
            setFailedRequest({ text: userMessage.text, base64: currentBase64, preview: userMessage.image });
            console.error('Tutor API error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const isImage = file.type.startsWith('image/');
        const isPdf = file.type === 'application/pdf';
        if (!isImage && !isPdf) {
            setErrorMsg('Please select a valid image (PNG, JPG) or PDF chapter file.');
            return;
        }
        setAttachmentName(file.name || (isPdf ? 'chapter.pdf' : 'image'));
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(isPdf ? 'pdf' : reader.result);
            setImageBase64(reader.result);
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };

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
            recognition.onstart = () => { setIsListening(true); setErrorMsg(''); };
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (voiceModeRef.current) sendMessage(transcript);
                else setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
            };
            recognition.onerror = () => {
                setIsListening(false);
                setErrorMsg('Could not capture voice. Please speak clearly or type your question.');
            };
            recognition.onend = () => setIsListening(false);
            recognitionRef.current = recognition;
            recognition.start();
        } catch {
            setIsListening(false);
            setErrorMsg('Unable to start microphone.');
        }
    };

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
        const cleanText = msg.text.replace(/[*`#]/g, '').replace(/విద్యామిత్ర/g, 'విద్యా మిత్ర');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = selectedLang.speechLang;
        utterance.rate = 0.95;
        utterance.onend = () => setSpeakingMsgId(null);
        utterance.onerror = () => setSpeakingMsgId(null);
        setSpeakingMsgId(msg.id);
        window.speechSynthesis.speak(utterance);
    };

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

    const deleteSession = (id) => {
        setSessions((prev) => {
            const next = prev.filter((s) => s.id !== id);
            try { localStorage.setItem('vidyamitra_sessions', JSON.stringify(next)); } catch { }
            return next;
        });
    };

    const loadSession = (session) => {
        setActiveSessionId(session.id);
        setSubject(session.subject || 'Maths');
        setBoard(session.board || 'NCERT');
        setGrade(session.grade || 10);
        const foundLang = LANGUAGES.find((l) => l.name === session.lang);
        if (foundLang) setSelectedLang(foundLang);
        setMessages(session.messages || []);
        if (window.innerWidth < 1024) setSidebarOpen(false);
    };

    const clearChat = () => {
        setMessages([]);
        setActiveSessionId(Date.now().toString());
        setErrorMsg('');
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        setSpeakingMsgId(null);
    };

    const shuffleFlashcards = () => {
        setSavedDoubts((prev) => [...prev].sort(() => Math.random() - 0.5));
        setFlashcardIndex(0);
        setFlashcardFlipped(false);
    };

    const subjectPrompts = SAMPLE_PROMPTS[subject] || SAMPLE_PROMPTS.Maths;
    const activeSamples = subjectPrompts[selectedLang.code] || subjectPrompts.en;

    const appFont = "'Noto Sans', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Bengali', 'Noto Sans Gujarati', 'Noto Sans Gurmukhi', 'Noto Sans Oriya', 'Noto Nastaliq Urdu', sans-serif";

    // ==========================================
    // ANIMATED SPLASH SCREEN
    // ==========================================
    if (showSplash) {
        const orbitingItems = [
            { text: '∑', label: 'Maths', color: 'text-amber-400', delay: '0s', angle: 0 },
            { text: 'E=mc²', label: 'Physics', color: 'text-cyan-400', delay: '0.2s', angle: 51 },
            { text: '⚛', label: 'Chemistry', color: 'text-indigo-400', delay: '0.4s', angle: 102 },
            { text: 'DNA', label: 'Biology', color: 'text-emerald-400', delay: '0.1s', angle: 153 },
            { text: '10', label: 'Class 10', color: 'text-teal-400', delay: '0.3s', angle: 204 },
            { text: '</>', label: 'CS', color: 'text-rose-400', delay: '0.5s', angle: 255 },
            { text: 'π', label: 'Maths', color: 'text-violet-400', delay: '0.6s', angle: 306 },
        ];

        return (
            <div className="fixed inset-0 bg-[#0f172a] z-50 flex flex-col items-center justify-center overflow-hidden" style={{ fontFamily: appFont }}>
                <style>{`
                    @keyframes floatPulse { 0%, 100% { margin-top: 0px; } 50% { margin-top: -8px; } }
                    @keyframes convergeIn { 0% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.1) translate(0px, 0px); opacity: 0; } }
                `}</style>
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500 rounded-full filter blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-teal-500 rounded-full filter blur-3xl animate-pulse" />
                </div>
                <div className="relative flex flex-col items-center justify-center w-full max-w-md p-6 text-center">
                    <div className="relative w-72 h-72 flex items-center justify-center mb-8">
                        {splashPhase === 'orbit' && orbitingItems.map((item, idx) => {
                            const radius = 110;
                            const rad = (item.angle * Math.PI) / 180;
                            return (
                                <div
                                    key={idx}
                                    style={{ transform: `translate(${Math.cos(rad) * radius}px, ${Math.sin(rad) * radius}px)`, animation: 'floatPulse 2s ease-in-out infinite', animationDelay: item.delay }}
                                    className={`absolute px-3 py-1.5 bg-[#1e293b]/90 border border-slate-700/50 rounded-full text-sm font-bold shadow-lg ${item.color} flex items-center gap-1.5`}
                                >
                                    <span className="text-base">{item.text}</span>
                                    <span className="text-[10px] text-slate-300 font-medium tracking-wider uppercase">{item.label}</span>
                                </div>
                            );
                        })}
                        {splashPhase === 'converge' && orbitingItems.map((item, idx) => (
                            <div key={`conv-${idx}`} style={{ animation: 'convergeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards', animationDelay: `${idx * 0.05}s` }} className={`absolute px-2.5 py-1 bg-[#1e293b] rounded-full text-xs font-bold ${item.color} shadow-lg opacity-80`}>
                                {item.text}
                            </div>
                        ))}
                        <div className={`absolute w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-amber-400 p-1 flex items-center justify-center shadow-2xl transition-all duration-1000 ${splashPhase === 'orbit' ? 'scale-75 opacity-60' : 'scale-100 opacity-100'}`}>
                            <div className="w-full h-full rounded-full bg-[#0f172a] flex flex-col items-center justify-center overflow-hidden relative">
                                <Sparkles className="w-9 h-9 text-cyan-400 mb-1" />
                                <div className="text-white font-black text-xs tracking-wider uppercase text-center leading-none">VIDYA<br />MITRA</div>
                            </div>
                        </div>
                        <div className={`absolute w-44 h-44 border-2 border-indigo-500/30 rounded-full animate-ping ${splashPhase === 'orbit' ? 'opacity-20' : 'opacity-0'}`} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
                        VidyaMitra <span className="text-cyan-400 font-medium">AI</span>
                    </h1>
                    <p className="text-slate-400 text-xs tracking-widest uppercase font-semibold mb-6">
                        Local Language Tutor • {APP_VERSION} • Class 6 – 12
                    </p>
                    <div className="h-8 flex items-center justify-center">
                        {splashPhase === 'welcome' ? (
                            <p className="text-amber-400 font-semibold text-lg animate-pulse tracking-wide">{selectedLang.welcome}</p>
                        ) : (
                            <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" />
                                <span className="ml-1 text-[11px] tracking-wider uppercase">Initializing Tutor...</span>
                            </div>
                        )}
                    </div>
                    <button onClick={() => setShowSplash(false)} className="mt-6 text-xs text-slate-400 hover:text-white underline transition-colors">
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
            style={{ fontFamily: appFont }}
        >
            {/* Mobile Sidebar Backdrop */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden print:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* ==========================================
                SIDEBAR: SETTINGS | SAVED | HISTORY
                ========================================== */}
            <aside
                className={`fixed lg:relative inset-y-0 left-0 z-40 border-r flex flex-col transition-all duration-300 ease-in-out shrink-0 print:hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    } ${sidebarOpen ? 'translate-x-0 w-80' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden lg:border-r-0'}`}
            >
                {/* Brand Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-indigo-700 to-teal-600 text-white whitespace-nowrap shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <h1 className="font-bold text-base leading-tight">VidyaMitra AI</h1>
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white/20 text-white leading-none">
                                    {APP_VERSION}
                                </span>
                            </div>
                            <p className="text-[11px] text-indigo-100">12 Languages • 7 Subjects</p>
                        </div>
                    </div>
                    <button type="button" onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-white/20" aria-label="Close sidebar">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* 3-Tab Switcher: Settings | Saved | History */}
                <div
                    className={`grid grid-cols-3 gap-1 p-1 mx-4 mt-3 rounded-xl border shrink-0 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                        }`}
                >
                    {[
                        { id: 'settings', label: 'Settings' },
                        { id: 'saved', label: `Saved (${savedDoubts.length})` },
                        { id: 'history', label: `History` },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setSidebarTab(tab.id)}
                            className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg text-[11px] font-semibold transition-all ${sidebarTab === tab.id
                                ? darkMode
                                    ? 'bg-slate-800 text-white shadow-sm'
                                    : 'bg-white text-slate-900 shadow-sm'
                                : darkMode
                                    ? 'text-slate-400 hover:text-slate-200'
                                    : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {tab.id === 'saved' && <Bookmark className="w-3 h-3" />}
                            {tab.id === 'history' && <History className="w-3 h-3" />}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Active Tab Region */}
                <div className="flex-1 overflow-y-auto p-4">
                    {sidebarTab === 'settings' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Class</p>
                                    <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                        <GraduationCap className="w-4 h-4 text-teal-500 shrink-0" />
                                        <select
                                            value={grade}
                                            onChange={(e) => setGrade(Number(e.target.value))}
                                            className={`w-full bg-transparent text-xs font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}
                                        >
                                            {GRADES.map((g) => (
                                                <option key={g} value={g} className={darkMode ? 'bg-slate-900 text-slate-100' : ''}>
                                                    Class {g}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Board</p>
                                    <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                        <BookOpen className="w-4 h-4 text-amber-500 shrink-0" />
                                        <select
                                            value={board}
                                            onChange={(e) => { setBoard(e.target.value); clearChat(); }}
                                            className={`w-full bg-transparent text-xs font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}
                                        >
                                            {BOARDS.map((b) => (
                                                <option key={b} value={b} className={darkMode ? 'bg-slate-900 text-slate-100' : ''}>{b}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Code-Mix Toggle */}
                            <div className={`flex items-center justify-between p-3 rounded-xl border ${darkMode ? 'bg-indigo-950/40 border-indigo-800/60' : 'bg-indigo-50/70 border-indigo-100'}`}>
                                <div className="pr-2">
                                    <p className={`text-xs font-semibold ${darkMode ? 'text-indigo-200' : 'text-indigo-950'}`}>Code-Mix Mode</p>
                                    <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Keep STEM terms in English</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setCodeMix(!codeMix)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${codeMix ? 'bg-teal-600 justify-end' : darkMode ? 'bg-slate-700 justify-start' : 'bg-slate-300 justify-start'}`}
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Hands-Free Voice Mode Toggle */}
                            <div className={`flex items-center justify-between p-3 rounded-xl border ${darkMode ? 'bg-teal-950/40 border-teal-800/60' : 'bg-teal-50/70 border-teal-100'}`}>
                                <div className="pr-2">
                                    <p className={`text-xs font-semibold ${darkMode ? 'text-teal-200' : 'text-teal-950'}`}>Hands-Free Voice Mode</p>
                                    <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Auto-speak &amp; auto-listen</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setVoiceMode((prev) => !prev)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${voiceMode ? 'bg-teal-600 justify-end' : darkMode ? 'bg-slate-700 justify-start' : 'bg-slate-300 justify-start'}`}
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Theme Toggle */}
                            <div className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                <div className="pr-2 flex items-center gap-2">
                                    {darkMode ? <Moon className="w-4 h-4 text-amber-400 shrink-0" /> : <Sun className="w-4 h-4 text-amber-500 shrink-0" />}
                                    <div>
                                        <p className={`text-xs font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
                                        <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Switch app theme</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setDarkMode((prev) => !prev)}
                                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${darkMode ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'}`}
                                >
                                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </button>
                            </div>

                            {/* Tutor Mode Toggle */}
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Tutor Mode</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { id: 'socratic', label: 'Hint Mode', sub: 'Socratic guide', icon: Lightbulb, color: 'amber' },
                                        { id: 'direct', label: 'Step-by-Step', sub: 'Full solution', icon: ListChecks, color: 'indigo' },
                                        { id: 'guided', label: 'Guided', sub: '1 step at a time', icon: BookOpen, color: 'teal' },
                                        { id: 'quiz', label: 'Quiz Mode', sub: 'Practice MCQs', icon: HelpCircle, color: 'violet' },
                                        { id: 'mistake', label: 'Mistake-Finder', sub: 'Check my steps', icon: SearchCheck, color: 'rose' },
                                        { id: 'marking', label: 'Marking Scheme', sub: 'Board step marks', icon: Award, color: 'emerald' },
                                    ].map((m) => {
                                        const Icon = m.icon;
                                        const active = tutorMode === m.id;
                                        return (
                                            <button
                                                key={m.id}
                                                type="button"
                                                onClick={() => {
                                                    if (tutorMode !== m.id) {
                                                        setTutorMode(m.id);
                                                        clearChat();
                                                    }
                                                }}
                                                className={`p-2 rounded-xl border text-left transition-all ${active
                                                    ? darkMode
                                                        ? `border-${m.color}-500 bg-${m.color}-950/50 text-${m.color}-200 shadow-sm`
                                                        : `border-${m.color}-400 bg-${m.color}-50 text-${m.color}-900 shadow-sm`
                                                    : darkMode
                                                        ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                                                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-1.5 font-semibold text-xs">
                                                    <Icon className={`w-3.5 h-3.5 text-${m.color}-500`} />
                                                    {m.label}
                                                </div>
                                                <p className="text-[10px] opacity-75 mt-0.5">{m.sub}</p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {sidebarTab === 'saved' && (
                        <div className="h-full flex flex-col">
                            <div className="flex items-center justify-between mb-3 shrink-0">
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                    <Bookmark className="w-3.5 h-3.5" />
                                    Saved ({savedDoubts.length})
                                </h2>
                                {savedDoubts.length > 0 && (
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => { setFlashcardIndex(0); setFlashcardFlipped(false); setShowFlashcards(true); }}
                                            className={`px-2 py-1 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${darkMode ? 'bg-indigo-950/60 border-indigo-800 text-indigo-300 hover:bg-indigo-900' : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                                                }`}
                                            title="Review as Flashcards"
                                        >
                                            <Layers className="w-3 h-3" /> Cards
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => window.print()}
                                            className={`px-2 py-1 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                                }`}
                                            title="Export / Print Notes (PDF)"
                                        >
                                            <Printer className="w-3 h-3" /> PDF
                                        </button>
                                        <button
                                            type="button"
                                            onClick={shareSavedToWhatsApp}
                                            className={`px-2 py-1 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${darkMode ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300 hover:bg-emerald-900' : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                                }`}
                                            title="Share Saved Doubts to WhatsApp"
                                        >
                                            <Share2 className="w-3 h-3" /> Share
                                        </button>
                                    </div>
                                )}
                            </div>

                            {reviewQueue.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        const nextItem = dueReviews[0] || reviewQueue[0];
                                        const jsonPayload = '```json\n' + JSON.stringify({
                                            question: nextItem.question,
                                            options: nextItem.options,
                                            correctIndex: nextItem.correctIndex,
                                            explanation: nextItem.explanation,
                                            trendTag: nextItem.trendTag || `Daily Review • ${nextItem.subject}`,
                                        }, null, 2) + '\n```';
                                        setMessages((prev) => [
                                            ...prev,
                                            {
                                                id: Date.now().toString(),
                                                role: 'assistant',
                                                mode: 'quiz',
                                                text: jsonPayload,
                                                subject: nextItem.subject,
                                                board: nextItem.board,
                                                grade: nextItem.grade,
                                                lang: nextItem.lang,
                                                timestamp: 'Daily Review',
                                            },
                                        ]);
                                        if (window.innerWidth < 1024) setSidebarOpen(false);
                                    }}
                                    className={`w-full mb-3 p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${darkMode
                                        ? 'bg-amber-950/40 border-amber-800 text-amber-200 hover:bg-amber-900/50'
                                        : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                                        }`}
                                >
                                    <span className="flex items-center gap-1.5">
                                        <Flame className="w-4 h-4 text-amber-500" />
                                        Daily 5-Min Review
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/20">
                                        {dueReviews.length > 0 ? `${dueReviews.length} due` : `${reviewQueue.length} queued`}
                                    </span>
                                </button>
                            )}

                            {savedDoubts.length === 0 ? (
                                <div className={`text-center py-8 px-4 rounded-xl border border-dashed ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                    <Bookmark className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`} />
                                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Tap Save on any tutor answer to bookmark explanations, formulas, and flashcards here.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {savedDoubts.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-800/70 border-slate-700 hover:border-indigo-500' : 'bg-slate-50 border-slate-200 hover:border-indigo-200'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-100 text-indigo-700'}`}>
                                                    {item.title} • {item.lang}
                                                </span>
                                                <button type="button" onClick={() => deleteSavedDoubt(item.id)} className="text-slate-400 hover:text-rose-500 p-0.5">
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                            <p className={`text-xs line-clamp-3 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                                {item.preview}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setMessages((prev) => [
                                                        ...prev,
                                                        { id: Date.now().toString(), role: 'assistant', text: item.fullText, lang: item.lang, timestamp: 'Saved Note' },
                                                    ]);
                                                    if (window.innerWidth < 1024) setSidebarOpen(false);
                                                }}
                                                className={`mt-2 text-[11px] font-medium hover:underline ${darkMode ? 'text-teal-400' : 'text-teal-700'}`}
                                            >
                                                Open in chat →
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {sidebarTab === 'history' && (
                        <div className="h-full flex flex-col">
                            <div className="flex items-center justify-between mb-3 shrink-0">
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                    <History className="w-3.5 h-3.5" />
                                    Recent Chats ({sessions.length})
                                </h2>
                            </div>

                            {sessions.length === 0 ? (
                                <div className={`text-center py-8 px-4 rounded-xl border border-dashed ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                    <History className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`} />
                                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Your conversations are auto-saved here so you can resume anytime.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {sessions.map((s) => (
                                        <div
                                            key={s.id}
                                            className={`p-3 rounded-xl border transition-colors ${s.id === activeSessionId
                                                ? darkMode
                                                    ? 'bg-indigo-950/40 border-indigo-500'
                                                    : 'bg-indigo-50 border-indigo-400'
                                                : darkMode
                                                    ? 'bg-slate-800/70 border-slate-700 hover:border-slate-500'
                                                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <button type="button" onClick={() => loadSession(s)} className="text-left flex-1 min-w-0">
                                                    <p className={`text-xs font-semibold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                                                        {s.title}
                                                    </p>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">
                                                        {s.subject} • Class {s.grade} • {s.lang} • {s.updatedAt}
                                                    </p>
                                                </button>
                                                <button type="button" onClick={() => deleteSession(s.id)} className="text-slate-400 hover:text-rose-500 p-0.5 shrink-0">
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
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
                    className={`border-b px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 z-20 shrink-0 transition-colors print:hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                >
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                        {!sidebarOpen && (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className={`p-2 rounded-lg transition-colors shrink-0 ${darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}
                                aria-label="Open menu"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}

                        {/* Language Selector (12 Indian Languages) */}
                        <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                            <Languages className="w-4 h-4 text-indigo-500 shrink-0" />
                            <select
                                value={selectedLang.code}
                                onChange={(e) => {
                                    const found = LANGUAGES.find((l) => l.code === e.target.value);
                                    if (found) { setSelectedLang(found); clearChat(); }
                                }}
                                className={`bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}
                            >
                                {LANGUAGES.map((l) => (
                                    <option key={l.code} value={l.code} className={darkMode ? 'bg-slate-900 text-slate-100' : ''}>
                                        {l.native} ({l.name})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Subject Selector (7 Subjects) */}
                        <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                            {(() => {
                                const cur = SUBJECTS.find((s) => s.id === subject) || SUBJECTS[0];
                                const CurIcon = cur.icon;
                                return <CurIcon className="w-4 h-4 text-teal-500 shrink-0" />;
                            })()}
                            <select
                                value={subject}
                                onChange={(e) => {
                                    const nextSubj = SUBJECTS.find((s) => s.id === e.target.value);
                                    if (nextSubj) {
                                        setSubject(nextSubj.id);
                                        setTutorMode(nextSubj.defaultMode);
                                        clearChat();
                                    }
                                }}
                                className={`bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}
                            >
                                {SUBJECTS.map((s) => (
                                    <option key={s.id} value={s.id} className={darkMode ? 'bg-slate-900 text-slate-100' : ''}>
                                        {s.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        {!isOnline && (
                            <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-semibold shrink-0 ${darkMode
                                        ? 'bg-amber-950/60 border-amber-700/70 text-amber-300'
                                        : 'bg-amber-50 border-amber-300 text-amber-800'
                                    }`}
                                title="You are offline. Saved Doubts and Flashcards remain available."
                            >
                                <WifiOff className="w-3.5 h-3.5" />
                                Offline
                            </span>
                        )}
                        <button
                            onClick={openProgressModal}
                            className={`p-2 rounded-xl border transition-colors shrink-0 ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-teal-400' : 'border-slate-200 bg-white hover:bg-slate-100 text-indigo-600'}`}
                            title="Parent / Progress Summary"
                        >
                            <BarChart3 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setDarkMode((prev) => !prev)}
                            className={`p-2 rounded-xl border transition-colors shrink-0 ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-amber-400' : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-600'}`}
                            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        >
                            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                        {messages.length > 0 && (
                            <button
                                onClick={clearChat}
                                className={`p-2 rounded-xl border transition-colors shrink-0 ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300' : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-500'}`}
                                title="New Chat"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </header>

                {/* Chat Messages Area */}
                <div className={`flex-1 overflow-y-auto overflow-x-hidden px-5 sm:px-6 py-5 transition-colors ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
                    {messages.length === 0 ? (
                        <div className="max-w-4xl mx-auto w-full pt-4 sm:pt-10 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/20 mb-5">
                                <MessageSquare className="w-8 h-8" />
                            </div>
                            <h2 className={`text-xl sm:text-2xl font-bold mb-2 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                                {selectedLang.greeting}
                            </h2>
                            <p className={`text-sm mb-6 max-w-lg mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                Ask a <strong>{subject}</strong> doubt by typing, speaking, or snapping a photo.
                                {codeMix && <span className="inline-block ml-1.5 text-teal-400 font-medium">(Code-Mix ON)</span>}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                                {activeSamples.map((sample, idx) => (
                                    <button
                                        key={idx}
                                        dir={selectedLang.code === 'ur' ? 'rtl' : 'ltr'}
                                        onClick={() => sendMessage(sample.text)}
                                        className={`p-4 rounded-2xl border transition-all group flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-700 hover:border-indigo-400 hover:bg-slate-800/80' : 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md'
                                            }`}
                                    >
                                        <div>
                                            <span className={`inline-flex items-center gap-1 text-[11px] font-semibold mb-1.5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                                                <HelpCircle className="w-3.5 h-3.5" />
                                                {sample.label}
                                            </span>
                                            <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                                {sample.text}
                                            </p>
                                        </div>
                                        <span className={`mt-3 text-[11px] font-semibold group-hover:translate-x-0.5 transition-transform inline-block ${darkMode ? 'text-teal-400' : 'text-teal-600'}`}>
                                            Ask now →
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-5xl mx-auto w-full space-y-5">
                            {messages.map((msg, msgIdx) => (
                                <div key={msg.id} className={`flex w-full min-w-0 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div
                                        dir={msg.lang === 'Urdu' || selectedLang.code === 'ur' ? 'rtl' : 'ltr'}
                                        className={`min-w-0 max-w-[92%] sm:max-w-[85%] lg:max-w-[82%] break-words rounded-2xl px-4 py-3 shadow-sm ${msg.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-br-sm'
                                            : darkMode
                                                ? 'bg-slate-900 border border-slate-700 text-slate-100 rounded-bl-sm'
                                                : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                                            }`}
                                    >
                                        {msg.image && (
                                            msg.image === 'pdf' ? (
                                                <div className="mb-2.5 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-xs font-medium text-white">
                                                    <FileText className="w-4 h-4 shrink-0" />
                                                    <span className="truncate max-w-[220px]">
                                                        {msg.fileName || 'chapter.pdf'}
                                                    </span>
                                                </div>
                                            ) : (
                                                <img
                                                    src={msg.image}
                                                    alt="Uploaded problem"
                                                    className="rounded-xl max-h-56 mb-2.5 border border-white/20 object-contain"
                                                />
                                            )
                                        )}

                                        {msg.role === 'user' ? (
                                            <div className="text-sm leading-relaxed [&_p]:m-0 [&_.katex]:text-white">
                                                <FormattedMessage text={msg.text} darkMode={true} />
                                            </div>
                                        ) : (
                                            <div>
                                                <div className={`flex items-center gap-2 mb-1.5 pb-1.5 border-b ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                                                    <span className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center shrink-0">
                                                        <Sparkles className="w-3 h-3" />
                                                    </span>
                                                    <span className={`text-xs font-bold ${darkMode ? 'text-indigo-300' : 'text-indigo-950'}`}>VidyaMitra AI</span>
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
                                                        {msg.mode === 'socratic'
                                                            ? 'Hint Mode'
                                                            : msg.mode === 'guided'
                                                                ? 'Guided'
                                                                : msg.mode === 'quiz'
                                                                    ? 'Quiz Mode'
                                                                    : msg.mode === 'mistake'
                                                                        ? 'Mistake-Finder'
                                                                        : msg.mode === 'marking'
                                                                            ? 'Marking Scheme'
                                                                            : 'Step-by-Step'}
                                                    </span>
                                                </div>

                                                {msg.mode === 'quiz' || (msg.text && msg.text.includes('"correctIndex"')) ? (
                                                    <QuizCard rawText={msg.text} darkMode={darkMode} onResult={(res) => handleQuizResult(res, msg)} onNextQuestion={() => sendMessage('Give me another practice quiz question on this topic.')} />
                                                ) : (
                                                    <>
                                                        <FormattedMessage text={msg.text} darkMode={darkMode} onFollowUp={(q) => sendMessage(q)} isLoading={isLoading} nextLabel={selectedLang.nextLabel} />
                                                        {msg.mode === 'guided' && !isLoading && !isGuidedComplete(msg, msgIdx, messages) && (
                                                            <div className={`mt-3 pt-2.5 border-t flex flex-wrap gap-2 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                                                                <button onClick={() => sendMessage('Next step')} className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700">
                                                                    Next Step →
                                                                </button>
                                                                <button onClick={() => sendMessage('Give me a hint for this step')} className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${darkMode ? 'bg-amber-950/50 border-amber-800 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                                                                    Give Hint
                                                                </button>
                                                                <button onClick={() => sendMessage('Show full solution')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'}`}>
                                                                    Show Full Solution
                                                                </button>
                                                            </div>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        )}

                                        {/* Message Footer Actions */}
                                        <div className={`mt-2 pt-1.5 flex items-center justify-between text-[10px] print:hidden ${msg.role === 'user' ? 'text-indigo-200' : darkMode ? 'text-slate-400 border-t border-slate-800' : 'text-slate-400 border-t border-slate-50'}`}>
                                            <span>{msg.timestamp}</span>
                                            {msg.role === 'assistant' && (
                                                <div className="flex items-center gap-1">
                                                    {msg.isTruncated && (
                                                        <button onClick={() => sendMessage('Continue from where you stopped.')} disabled={isLoading} className={`px-2 py-1 rounded-lg disabled:opacity-40 ${darkMode ? 'hover:bg-slate-800 text-teal-400' : 'hover:bg-slate-100 text-teal-600'}`}>
                                                            Continue →
                                                        </button>
                                                    )}
                                                    <button onClick={() => retryMessage(msg.id)} disabled={isLoading} className={`flex items-center gap-1 px-2 py-1 rounded-lg disabled:opacity-40 ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
                                                        <RefreshCw className="w-3.5 h-3.5" /> Retry
                                                    </button>
                                                    <button
                                                        onClick={() => toggleSpeak(msg)}
                                                        className={`flex items-center gap-1 px-2 py-1 rounded-lg ${speakingMsgId === msg.id ? (darkMode ? 'bg-teal-900/60 text-teal-300 font-semibold' : 'bg-teal-100 text-teal-700 font-semibold') : darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
                                                    >
                                                        {speakingMsgId === msg.id ? <><VolumeX className="w-3.5 h-3.5" /> Stop</> : <><Volume2 className="w-3.5 h-3.5" /> Listen</>}
                                                    </button>
                                                    <button
                                                        onClick={() => toggleSaveDoubt(msg)}
                                                        className={`flex items-center gap-1 px-2 py-1 rounded-lg ${isSaved(msg.id) ? (darkMode ? 'bg-indigo-900/60 text-indigo-300 font-semibold' : 'bg-indigo-100 text-indigo-700 font-semibold') : darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
                                                    >
                                                        {isSaved(msg.id) ? <><BookmarkCheck className="w-3.5 h-3.5" /> Saved</> : <><Bookmark className="w-3.5 h-3.5" /> Save</>}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className={`rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border flex items-center gap-2.5 text-sm ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-500'}`}>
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
                    <div className="max-w-5xl mx-auto w-full px-4 mb-2 shrink-0 print:hidden">
                        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-2 rounded-xl flex items-center justify-between">
                            <span>{errorMsg}</span>
                            <button onClick={() => setErrorMsg('')} className="p-0.5 hover:bg-rose-100 rounded">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Composer Input Bar */}
                <footer className={`border-t p-5 sm:p-4 shrink-0 transition-colors print:hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="max-w-5xl mx-auto w-full">
                        {imagePreview && (
                            <div className={`mb-2.5 inline-flex items-center gap-2 p-1.5 pr-3 rounded-xl border ${darkMode ? 'bg-indigo-950/60 border-indigo-800 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900'}`}>
                                {imagePreview === 'pdf' ? (
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? 'bg-indigo-900 text-indigo-200' : 'bg-indigo-100 text-indigo-700'}`}>
                                        <FileText className="w-5 h-5" />
                                    </div>
                                ) : (
                                    <img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-lg object-cover" />
                                )}
                                <span className="text-xs font-medium">
                                    {imagePreview === 'pdf' ? `PDF attached: ${attachmentName || 'chapter.pdf'}` : 'Photo attached (Snap-and-Solve)'}
                                </span>
                                <button onClick={() => { setImagePreview(null); setImageBase64(null); setAttachmentName(''); }} className={`p-1 rounded-full ${darkMode ? 'hover:bg-indigo-900 text-indigo-300' : 'hover:bg-indigo-200 text-indigo-700'}`}>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        )}

                        <div className={`flex items-end gap-2 border rounded-2xl p-2 focus-within:border-indigo-500 focus-within:ring-2 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 focus-within:ring-indigo-500/20' : 'bg-slate-50 border-slate-200 focus-within:ring-indigo-100'}`}>
                            <input type="file" accept="image/*,application/pdf" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                            <button onClick={() => fileInputRef.current?.click()} className={`p-2.5 rounded-xl transition-colors shrink-0 ${darkMode ? 'text-slate-400 hover:text-indigo-400 hover:bg-slate-700' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50'}`} title="Upload textbook problem photo">
                                <Camera className="w-5 h-5" />
                            </button>

                            <button
                                onClick={toggleVoiceInput}
                                className={`p-2.5 rounded-xl transition-colors shrink-0 ${isListening ? 'bg-rose-500 text-white animate-pulse' : darkMode ? 'text-slate-400 hover:text-teal-400 hover:bg-slate-700' : 'text-slate-500 hover:text-teal-600 hover:bg-teal-50'}`}
                                title={`Speak in ${selectedLang.name}`}
                            >
                                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </button>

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
                                placeholder={`Ask your ${subject} doubt in ${selectedLang.name}...`}
                                className={`flex-1 bg-transparent resize-none text-sm placeholder-slate-400 focus:outline-none py-2.5 max-h-28 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}
                            />

                            {isLoading ? (
                                <button
                                    type="button"
                                    onClick={stopGeneration}
                                    className={`p-2.5 rounded-xl border flex items-center justify-center transition-all shrink-0 shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                                        }`}
                                    title="Stop generating"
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
                        <div className={`border-t py-2.5 px-4 text-center mt-2 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                            <p className={`text-xs flex flex-wrap items-center justify-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                <span>
                                    @2026 Design and Developed by{' '}
                                    <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                                        Rohith Naidu Kakarla
                                    </span>
                                </span>
                                <span className="opacity-40">•</span>
                                <button onClick={() => setShowUpdates(true)} className={`font-semibold underline-offset-2 hover:underline ${darkMode ? 'text-teal-400' : 'text-indigo-600'}`}>
                                    {APP_VERSION} • What&apos;s New
                                </button>
                            </p>
                        </div>
                    </div>
                </footer>
            </main>

            {/* FLASHCARDS MODAL */}
            {showFlashcards && savedDoubts.length > 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs print:hidden" onClick={() => setShowFlashcards(false)}>
                    <div
                        className={`w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-5 py-3.5 border-b border-slate-700/40 flex items-center justify-between">
                            <span className="font-bold text-sm flex items-center gap-2">
                                <Layers className="w-4 h-4 text-indigo-400" />
                                Flashcard {flashcardIndex + 1} / {savedDoubts.length}
                            </span>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={shuffleFlashcards} className={`p-1.5 rounded-lg border ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`} title="Shuffle">
                                    <Shuffle className="w-4 h-4" />
                                </button>
                                <button type="button" onClick={() => setShowFlashcards(false)} className="p-1.5 rounded-lg hover:bg-slate-800/40">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div
                            onClick={() => setFlashcardFlipped((f) => !f)}
                            className={`m-4 p-6 min-h-[220px] max-h-72 overflow-y-auto rounded-2xl border flex flex-col justify-center cursor-pointer transition-all ${darkMode ? 'bg-slate-800/70 border-slate-700 hover:border-indigo-500' : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                                }`}
                        >
                            {!flashcardFlipped ? (
                                <div className="text-center space-y-2">
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                                        {savedDoubts[flashcardIndex].lang}
                                    </span>
                                    <h4 className="font-bold text-base">{savedDoubts[flashcardIndex].title}</h4>
                                    <p className="text-xs text-slate-400">Tap card to reveal answer</p>
                                </div>
                            ) : (
                                <FormattedMessage text={savedDoubts[flashcardIndex].fullText} darkMode={darkMode} />
                            )}
                        </div>

                        <div className="px-4 pb-4 flex items-center justify-between">
                            <button
                                type="button"
                                onClick={() => { setFlashcardIndex((i) => (i > 0 ? i - 1 : savedDoubts.length - 1)); setFlashcardFlipped(false); }}
                                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}
                            >
                                <ChevronLeft className="w-4 h-4" /> Prev
                            </button>
                            <button type="button" onClick={() => setFlashcardFlipped((f) => !f)} className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white text-xs font-semibold">
                                {flashcardFlipped ? 'Show Front' : 'Reveal Answer'}
                            </button>
                            <button
                                type="button"
                                onClick={() => { setFlashcardIndex((i) => (i + 1) % savedDoubts.length); setFlashcardFlipped(false); }}
                                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}
                            >
                                Next <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* PARENT / PROGRESS SUMMARY MODAL */}
            {showProgress && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs print:hidden" onClick={() => setShowProgress(false)}>
                    <div
                        className={`w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-5 py-3.5 bg-gradient-to-r from-indigo-700 to-teal-600 text-white flex items-center justify-between">
                            <span className="font-bold text-sm flex items-center gap-2">
                                <BarChart3 className="w-4 h-4" />
                                Parent &amp; Progress Summary
                            </span>
                            <button type="button" onClick={() => setShowProgress(false)} className="p-1 rounded-lg hover:bg-white/20">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="p-5 space-y-4">
                            {!progressUnlocked ? (
                                <div className="space-y-3 text-center py-2">
                                    <div className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-600'}`}>
                                        <Lock className="w-6 h-6" />
                                    </div>
                                    <p className="text-xs font-semibold">Enter 4-digit Parent PIN to view progress</p>
                                    <input
                                        type="password"
                                        maxLength={4}
                                        value={pinInput}
                                        onChange={(e) => { setPinInput(e.target.value.replace(/\D/g, '')); setPinError(''); }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                if (pinInput === parentPin) setProgressUnlocked(true);
                                                else setPinError('Incorrect PIN. Please try again.');
                                            }
                                        }}
                                        placeholder="••••"
                                        className={`w-32 mx-auto text-center tracking-widest font-mono text-lg px-3 py-2 rounded-xl border focus:outline-none focus:border-indigo-500 ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'}`}
                                    />
                                    {pinError && <p className="text-[11px] text-rose-500">{pinError}</p>}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (pinInput === parentPin) setProgressUnlocked(true);
                                            else setPinError('Incorrect PIN. Please try again.');
                                        }}
                                        className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                                    >
                                        Unlock Summary
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="grid grid-cols-3 gap-2.5 text-center">
                                        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                            <p className="text-xl font-bold text-indigo-400">{progress.streakDays || 0}d</p>
                                            <p className="text-[10px] opacity-70 mt-0.5">Study Streak</p>
                                        </div>
                                        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                            <p className="text-xl font-bold text-teal-400">{progress.totalQuestions || 0}</p>
                                            <p className="text-[10px] opacity-70 mt-0.5">Doubts Asked</p>
                                        </div>
                                        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                            <p className="text-xl font-bold text-amber-400">
                                                {progress.quizAttempted ? `${Math.round((progress.quizCorrect / progress.quizAttempted) * 100)}%` : '—'}
                                            </p>
                                            <p className="text-[10px] opacity-70 mt-0.5">Quiz Accuracy</p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Topics Practiced by Subject</p>
                                        {Object.keys(progress.bySubject || {}).length === 0 ? (
                                            <p className="text-xs opacity-60">No activity recorded yet. Ask a doubt to start tracking!</p>
                                        ) : (
                                            <div className="space-y-2">
                                                {Object.entries(progress.bySubject)
                                                    .sort((a, b) => b[1] - a[1])
                                                    .map(([subj, count]) => {
                                                        const pct = Math.min(100, Math.round((count / Math.max(1, progress.totalQuestions)) * 100));
                                                        return (
                                                            <div key={subj} className="text-xs">
                                                                <div className="flex justify-between mb-1">
                                                                    <span className="font-medium">{subj}</span>
                                                                    <span className="font-mono opacity-75">{count}</span>
                                                                </div>
                                                                <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                                                                    <div className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full" style={{ width: `${pct}%` }} />
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                            </div>
                                        )}
                                    </div>

                                    <div className={`pt-3 border-t flex items-center justify-between gap-2 text-xs ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                        <div className="flex items-center gap-1.5">
                                            {parentPin ? <Lock className="w-3.5 h-3.5 text-emerald-400" /> : <Unlock className="w-3.5 h-3.5 opacity-50" />}
                                            <input
                                                type="password"
                                                maxLength={4}
                                                value={newPinInput}
                                                onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, ''))}
                                                placeholder={parentPin ? 'New PIN' : 'Set 4-digit PIN'}
                                                className={`w-28 px-2 py-1 rounded-lg border text-[11px] font-mono ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'}`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (newPinInput.length === 4) {
                                                        setParentPin(newPinInput);
                                                        setNewPinInput('');
                                                    }
                                                }}
                                                disabled={newPinInput.length !== 4}
                                                className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold disabled:opacity-40"
                                            >
                                                Save PIN
                                            </button>
                                        </div>
                                        {parentPin && (
                                            <button
                                                type="button"
                                                onClick={() => setParentPin('')}
                                                className="text-[11px] text-rose-400 hover:underline"
                                            >
                                                Remove PIN
                                            </button>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* RELEASE NOTES & ROADMAP MODAL */}
            {showUpdates && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs print:hidden"
                    onClick={() => setShowUpdates(false)}
                >
                    <div
                        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden ${darkMode
                            ? 'bg-slate-900 border-slate-700 text-slate-100'
                            : 'bg-white border-slate-200 text-slate-900'
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="px-5 py-4 bg-gradient-to-r from-indigo-700 to-teal-600 text-white flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-base">VidyaMitra AI • Release Notes &amp; Roadmap</h3>
                                <p className="text-[11px] text-indigo-100">Current Release: {APP_VERSION}</p>
                            </div>
                            <button
                                onClick={() => setShowUpdates(false)}
                                className="p-1.5 rounded-lg hover:bg-white/20"
                                aria-label="Close release notes"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto text-sm">
                            {/* v4.3.0 */}
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-teal-950 text-teal-300' : 'bg-teal-50 text-teal-700'}`}>
                                        v4.3.0 — Latest
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Parent &amp; Progress Polish</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Parent / Progress Summary View</strong>: Added a <code>BarChart3</code> button in the top header opening a lightweight snapshot backed by <code>localStorage</code> (<code>vidyamitra_progress</code>).</li>
                                    <li><strong>Study Metrics Tracked</strong>: Records consecutive-day <strong>Study Streak</strong>, total <strong>Doubts Asked</strong>, <strong>Quiz Accuracy</strong> (correct vs. attempted MCQs), and a ranked <strong>Topics Practiced by Subject</strong> bar breakdown.</li>
                                    <li><strong>Optional 4-Digit Parent PIN</strong>: Parents can set, update, or remove a 4-digit PIN (<code>vidyamitra_parent_pin</code>) inside the modal footer; leaving it blank keeps the view unlocked.</li>
                                </ul>
                            </div>

                            {/* v4.2.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                                        v4.2.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Chemistry Interactive Labs (10 Labs Total)</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Interactive Periodic Table Explorer (<code>periodic-table</code>)</strong>: Color-coded grid of 24 key Class 6–12 elements (<code>H</code>–<code>Ca</code>, <code>Fe</code>, <code>Cu</code>, <code>Zn</code>, <code>Ag</code>) displaying atomic mass, category, and electron shell configuration on click.</li>
                                    <li><strong>Chemical Equation Balancer (<code>equation-balancer</code>)</strong>: Interactive sliders for Water Formation, Haber Process, and Iron Oxide Formation with live reactant/product atom counts.</li>
                                    <li><strong>Backend Update</strong>: Expanded <code>simulationRule</code> in <code>TutorController.cs</code> from 8 to 10 supported simulation identifiers.</li>
                                </ul>
                            </div>

                            {/* v4.1.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                                        v4.1.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Chapter PDF Upload &amp; 3 New STEM Labs (8 Labs Total)</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Chat with Your Chapter (PDF Upload)</strong>: Upload button accepts <code>image/*,application/pdf</code> with a PDF badge (<code>FileText</code> icon + filename) in both the composer and sent user chat bubbles, plus native PDF MIME detection in <code>TutorController.cs</code>.</li>
                                    <li><strong>3 New Interactive STEM Labs</strong>: Added <strong>Trig Unit Circle (<code>trig-circle</code>)</strong>, <strong>Linear Slope-Intercept (<code>linear-slope</code>)</strong>, and <strong>Projectile Motion (<code>projectile</code>)</strong>.</li>
                                    <li><strong>LaTeX in User Chat Bubbles</strong>: Updated user message bubbles to render via <code>FormattedMessage</code> with crisp white KaTeX math.</li>
                                </ul>
                            </div>

                            {/* v4.0.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                                        v4.0.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Active Recall &amp; Exam Mastery Pack</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Spaced-Repetition Daily 5-Minute Review</strong>: Tracks missed Quiz Mode MCQs in <code>localStorage</code> (<code>vidyamitra_review_queue</code>) on a 1, 3, and 7-day schedule with a <strong>Daily 5-Min Review</strong> button in the Saved tab.</li>
                                    <li><strong>PYQ / Board Weightage Trend Tags</strong>: Added optional <code>trendTag</code> field to the Quiz Mode JSON prompt, rendered as an amber badge above <code>QuizCard</code>.</li>
                                    <li><strong>One-Click WhatsApp Cheat Sheet Share</strong>: Added a <strong>Share</strong> button in the Saved tab to export bookmarked notes to WhatsApp.</li>
                                    <li><strong>Clean LaTeX Normalization</strong>: Cleaned up <code>safeText</code> regex replacements while preserving <code>remark-math</code> + <code>remark-gfm</code> + <code>rehype-katex</code>.</li>
                                </ul>
                            </div>

                            {/* v3.0.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-sky-950 text-sky-300' : 'bg-sky-50 text-sky-700'}`}>
                                        v3.0.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Exam Modes, Flashcards &amp; PWA Offline</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Mistake-Finder Mode (<code>mistake</code>)</strong>: Inspects handwritten photos or typed solution attempts line by line, pinpoints the exact first error, and shows the corrected steps.</li>
                                    <li><strong>Board Marking-Scheme Mode (<code>marking</code>)</strong>: Formats 2/3/5-mark answers with CBSE/ICSE/State Board step-mark breakdowns plus an Examiner&apos;s Tip.</li>
                                    <li><strong>Flashcards inside Saved Doubts</strong>: One-click flip-card modal with Reveal Answer, Prev/Next wrap-around navigation, and Shuffle.</li>
                                    <li><strong>PWA Offline Mode</strong>: Service worker caches the app shell, displays a live <strong>Offline</strong> header badge when disconnected, and keeps Saved Doubts &amp; Flashcards accessible offline.</li>
                                </ul>
                            </div>

                            {/* v2.0.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-violet-950 text-violet-300' : 'bg-violet-50 text-violet-700'}`}>
                                        v2.0.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>7 Subjects, 12 Languages, Diagrams &amp; Study Tools</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>7 Subjects</strong>: Added Physics, Chemistry, Biology, Social Studies, English, and Computer Science alongside Maths, each with localized sample prompts and smart default mode.</li>
                                    <li><strong>12 Indian Languages</strong>: Added Marathi, Bengali, Gujarati, Punjabi, Odia, and Urdu (with <code>dir=&quot;rtl&quot;</code> support and Google Fonts loading).</li>
                                    <li><strong>Labeled Textbook &amp; Runtime SVG Diagrams</strong>: Added zoomable <code>diagram</code> blocks plus inline <code>svg</code> rendering.</li>
                                    <li><strong>3 New Interactive Labs (5 Total)</strong>: Added <code>mirror-ray</code>, <code>pendulum</code>, and <code>pythagoras</code> alongside <code>ohms-law</code> and <code>quadratic</code>.</li>
                                    <li><strong>Study Tools &amp; 3-Tab Sidebar</strong>: Expanded to <strong>Settings | Saved | History</strong> (auto-saves 25 sessions), Flashcards modal, Print/PDF export, and clickable <code>Explore next</code> suggestions.</li>
                                </ul>
                            </div>

                            {/* v1.0.0 */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                                        v1.0.0
                                    </span>
                                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Initial Baseline Release</span>
                                </div>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>Local-Language STEM Tutor (Classes 6–12)</strong>: Maths &amp; Science across 6 Indian languages (Telugu, Hindi, Tamil, Kannada, Malayalam &amp; English) with Code-Mix Mode.</li>
                                    <li><strong>Multi-Board &amp; 4 Tutor Modes</strong>: NCERT, CBSE, ICSE &amp; State Board with Step-by-Step, Hint (Socratic), Guided, and Quiz (MCQ) modes.</li>
                                    <li><strong>Multimodal &amp; Voice</strong>: Snap-and-Solve photo upload, Voice Input &amp; Read-Aloud with Hands-Free Voice Mode.</li>
                                    <li><strong>Visuals &amp; 2 Original Labs</strong>: LaTeX/KaTeX math, Mermaid flowcharts, plus <code>ohms-law</code> and <code>quadratic</code> simulations.</li>
                                    <li><strong>Core UI</strong>: Animated splash screen, Dark/Light Mode, Stop button (<code>AbortController</code>), Retry/Continue handling, and Saved Doubts bookmarks.</li>
                                </ul>
                            </div>

                            {/* Roadmap Checklist */}
                            <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2.5 ${darkMode ? 'bg-amber-950 text-amber-300' : 'bg-amber-50 text-amber-700'}`}>
                                    Roadmap Status (v1.0.0 → v4.3.0)
                                </span>
                                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    <li><strong>1. Exam &amp; Curriculum-Focused Features</strong>: Marking Scheme (v3.0.0), PYQ Trend Tags (v4.0.0), Chapter PDF Upload (v4.1.0) — <strong>Complete</strong></li>
                                    <li><strong>2. Active Recall &amp; Retention</strong>: Flashcards (v3.0.0), Mistake-Finder (v3.0.0), Spaced-Repetition Daily Review (v4.0.0) — <strong>Complete</strong></li>
                                    <li><strong>3. Interactive STEM Simulations</strong>: Expanded from 2 labs (v1.0.0) → 5 (v2.0.0) → 8 (v4.1.0) → <strong>10 labs (v4.2.0)</strong> — <strong>Complete</strong></li>
                                    <li><strong>4. Parent, Offline &amp; Low-Bandwidth Polish</strong>: PWA Offline (v3.0.0), PDF/WhatsApp Export (v4.0.0), Parent/Progress Summary View (v4.3.0) — <strong>Complete</strong></li>
                                </ul>
                            </div>

                            {/* v5.0+ Product Roadmap */}
                            <div className={`pt-4 border-t space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${darkMode ? 'bg-cyan-950 text-cyan-300' : 'bg-cyan-50 text-cyan-700'}`}>
                                    Product Roadmap (v5.0+ Planned)
                                </span>

                                <div>
                                    <h4 className={`text-xs font-bold mb-1 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>1. Exam Simulation &amp; Competitive Prep</h4>
                                    <ul className={`space-y-1 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                        <li><strong>Full Timed Mock Test Generator</strong>: 5, 10, or 20-question chapter tests with countdown timer, instant auto-grading, and topic-wise score breakdown.</li>
                                        <li><strong>Assertion–Reason &amp; Case-Study Question Mode</strong>: Dedicated tutor mode for CBSE/ICSE Case-Based and Assertion–Reason formats (Classes 9–12).</li>
                                        <li><strong>JEE / NEET / NTSE / Olympiad Foundation Toggle</strong>: Competitive Mode surfacing multi-concept numericals, shortcuts, and elimination hints.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className={`text-xs font-bold mb-1 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>2. Smarter Active Recall &amp; Personalization</h4>
                                    <ul className={`space-y-1 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                        <li><strong>Interactive Review Queue Manager</strong>: View, filter, or clear items in the 1–3–7 day Spaced-Repetition queue (<code>vidyamitra_review_queue</code>) with due-date countdowns.</li>
                                        <li><strong>Weak-Topic Study Planner</strong>: Uses <code>vidyamitra_progress</code> stats to suggest a Daily 15-Minute Study Plan.</li>
                                        <li><strong>Inline &ldquo;ELI5 / Simplify&rdquo; &amp; &ldquo;Formula Only&rdquo; Chips</strong>: One-tap action chips on tutor responses for analogies or formula extraction.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className={`text-xs font-bold mb-1 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>3. More Interactive STEM Labs &amp; Visuals</h4>
                                    <ul className={`space-y-1 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                        <li><strong>Physics</strong>: Convex &amp; Concave Lens Lab, Series vs. Parallel Resistor Circuit Builder, and Newton&apos;s Laws / Inclined Plane Force Explorer.</li>
                                        <li><strong>Maths</strong>: Coordinate Geometry Distance &amp; Midpoint Plotter and Probability / Dice &amp; Coin Simulator.</li>
                                        <li><strong>Chemistry</strong>: pH Scale &amp; Indicator Lab and 3D-style VSEPR / Molecular Geometry viewer.</li>
                                        <li><strong>Audio Pronunciation</strong>: Slow word-by-word playback for English and Indic vocabulary reading fluency.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className={`text-xs font-bold mb-1 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>4. Cloud Sync, Teacher Mode &amp; Low-Bandwidth Polish</h4>
                                    <ul className={`space-y-1 text-xs leading-relaxed list-disc pl-5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                        <li><strong>Optional Cross-Device Sync</strong>: Lightweight sign-in or sync code to keep Saved Doubts, Chat History, Review Queue, and Parent Progress synced across devices.</li>
                                        <li><strong>Teacher / Worksheet Mode</strong>: Printable A4 chapter worksheets with separate answer keys reusing <code>window.print()</code> styles.</li>
                                        <li><strong>Gemini Model Lineup Refresh</strong>: Updated fast/low-cost fallback endpoints and server-side latency logging in <code>TutorController.cs</code>.</li>
                                        <li><strong>Bundled Offline Formula Sheet Pack</strong>: Static zero-network Class 6–12 Maths, Physics &amp; Chemistry cheat sheet cached in the PWA.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
