const tabs = Array.from(document.querySelectorAll(".main-tab"));
const sections = Array.from(document.querySelectorAll(".tab"));
let currentIndex = 0;

/* TAB SWITCH */
function activateTab(index) {
  sections.forEach(s => s.classList.remove("active"));
  tabs.forEach(t => t.classList.remove("active"));

  sections[index].classList.add("active");
  tabs[index].classList.add("active");
  currentIndex = index;

  if (tabs[index].dataset.tab === "result") {
    showLeafName("Tomato Leaf 🍃");
    animateConfidence();
  }
}

tabs.forEach((tab, i) =>
  tab.addEventListener("click", () => activateTab(i))
);

/* UPLOAD */
document.querySelector(".upload-btn").onclick = () =>
  document.getElementById("imageUpload").click();

/* PARTICLE BACKGROUND */
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = Array.from({ length: 80 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 3 + 1,
  dx: Math.random() - 0.5,
  dy: Math.random() - 0.5
}));

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "#20c997";
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* 🍀 CONFETTI (NO FOR LOOP) */
function launchConfetti() {
  let count = 0;
  const max = 60;

  const interval = setInterval(() => {
    if (count >= max) return clearInterval(interval);

    const leaf = document.createElement("span");
    leaf.textContent = "🍀";
    leaf.className = "leaf-confetti";

    const startX = Math.random() * innerWidth;
    const duration = 3 + Math.random() * 3;
    const sway = Math.random() * 120 - 60;
    const rotation = Math.random() * 720 - 360;

    leaf.style.left = `${startX}px`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.setProperty("--sway", `${sway}px`);
    leaf.style.setProperty("--rotate", `${rotation}deg`);

    document.body.appendChild(leaf);
    setTimeout(() => leaf.remove(), duration * 1000);

    count++;
  }, 80);
}

/* LEAF NAME */
function showLeafName(name) {
  const leaf = document.getElementById("leafName");
  leaf.textContent = `Detected Leaf: ${name}`;
  leaf.style.animation = "fadeLeaf 1s forwards";
}

/* STICKY SHADOW */
window.addEventListener("scroll", () => {
  document.getElementById("mainNav")
    .classList.toggle("shadow", window.scrollY > 10);
});

/* MOBILE SWIPE */
let startX = 0;
document.addEventListener("touchstart", e => startX = e.touches[0].clientX);
document.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (diff > 60 && currentIndex > 0) activateTab(currentIndex - 1);
  if (diff < -60 && currentIndex < sections.length - 1)
    activateTab(currentIndex + 1);
});

/* Fade animation */
const style = document.createElement("style");
style.innerHTML = `@keyframes fadeLeaf { to { opacity: 1; } }`;
document.head.appendChild(style);
/* PRELOADER */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
    document.getElementById("welcomeScreen").classList.remove("hidden");
  }, 2000);
});
const translations = {

  en: {
    navHome: "Home",
    navDisease: "Disease",
    navPesticide: "Pesticides",
    navResult: "Results",
    navAbout: "About",

    uploadTitle: "Upload Leaf Image",
    analyzeBtn: "Analyze Leaf",

    howTitle: "How It Works",
    step1: "📷 Upload Leaf Image",
    step2: "🤖 AI Analyzes Disease",
    step3: "💊 Get Smart Treatment",

    diseaseTitle: "Plant Disease Detection",
    diseaseDesc: "Deep learning based plant disease identification.",

    pesticideTitle: "Pesticide Recommendation",
    pesticideDesc: "Smart pesticide suggestions for detected diseases.",

    aboutTitle: "About AgroVision AI",
    aboutDesc: "AgroVision AI is a deep learning-based pesticide recommendation framework for intelligent plant disease control.",

    resultDiseaseLabel: "Disease:",
    resultDisease: "Leaf Blight",
    resultPesticideLabel: "Pesticide:",
    resultPesticide: "Neem Oil",
    resultConfidenceLabel: "Confidence:",
    resultConfidence: "92%"
  },

  hi: {
    navHome: "होम",
    navDisease: "रोग",
    navPesticide: "कीटनाशक",
    navResult: "परिणाम",
    navAbout: "परिचय",

    uploadTitle: "पत्ती की छवि अपलोड करें",
    analyzeBtn: "विश्लेषण करें",

    howTitle: "यह कैसे काम करता है",
    step1: "📷 पत्ती की छवि अपलोड करें",
    step2: "🤖 एआई रोग का विश्लेषण करता है",
    step3: "💊 सही उपचार प्राप्त करें",

    diseaseTitle: "पौधों की बीमारी पहचान",
    diseaseDesc: "डीप लर्निंग आधारित पौधों की बीमारी पहचान।",

    pesticideTitle: "कीटनाशक सुझाव",
    pesticideDesc: "पहचानी गई बीमारी के लिए स्मार्ट सुझाव।",

    aboutTitle: "एग्रोविजन एआई के बारे में",
    aboutDesc: "एग्रोविजन एआई एक डीप लर्निंग आधारित कीटनाशक सिफारिश प्रणाली है।",

    resultDiseaseLabel: "रोग:",
    resultDisease: "लीफ ब्लाइट",
    resultPesticideLabel: "कीटनाशक:",
    resultPesticide: "नीम तेल",
    resultConfidenceLabel: "विश्वास स्तर:",
    resultConfidence: "92%"
  },

  te: {
    navHome: "హోమ్",
    navDisease: "వ్యాధి",
    navPesticide: "పురుగుమందులు",
    navResult: "ఫలితాలు",
    navAbout: "గురించి",

    uploadTitle: "ఆకు చిత్రాన్ని అప్లోడ్ చేయండి",
    analyzeBtn: "విశ్లేషించండి",

    howTitle: "ఇది ఎలా పనిచేస్తుంది",
    step1: "📷 ఆకు చిత్రాన్ని అప్లోడ్ చేయండి",
    step2: "🤖 AI వ్యాధిని విశ్లేషిస్తుంది",
    step3: "💊 సరైన చికిత్స పొందండి",

    diseaseTitle: "మొక్క వ్యాధి గుర్తింపు",
    diseaseDesc: "డీప్ లెర్నింగ్ ఆధారిత మొక్కల వ్యాధి గుర్తింపు.",

    pesticideTitle: "పురుగుమందు సూచన",
    pesticideDesc: "గుర్తించిన వ్యాధికి స్మార్ట్ సూచనలు.",

    aboutTitle: "అగ్రోవిజన్ AI గురించి",
    aboutDesc: "అగ్రోవిజన్ AI ఒక డీప్ లెర్నింగ్ ఆధారిత పురుగుమందు సిఫార్సు వ్యవస్థ.",

    resultDiseaseLabel: "వ్యాధి:",
    resultDisease: "లీఫ్ బ్లైట్",
    resultPesticideLabel: "పురుగుమందు:",
    resultPesticide: "నీమ ఆయిల్",
    resultConfidenceLabel: "నమ్మకం:",
    resultConfidence: "92%"
  },

  ta: {
    navHome: "முகப்பு",
    navDisease: "நோய்",
    navPesticide: "பூச்சிக்கொல்லி",
    navResult: "முடிவுகள்",
    navAbout: "பற்றி",

    uploadTitle: "இலை படத்தை பதிவேற்றவும்",
    analyzeBtn: "ஆய்வு செய்யவும்",

    howTitle: "இது எப்படி வேலை செய்கிறது",
    step1: "📷 இலை படத்தை பதிவேற்றவும்",
    step2: "🤖 AI நோயை பகுப்பாய்வு செய்கிறது",
    step3: "💊 சரியான சிகிச்சை பெறுங்கள்",

    diseaseTitle: "தாவர நோய் கண்டறிதல்",
    diseaseDesc: "டீப் லெர்னிங் அடிப்படையிலான தாவர நோய் கண்டறிதல்.",

    pesticideTitle: "பூச்சிக்கொல்லி பரிந்துரை",
    pesticideDesc: "கண்டறியப்பட்ட நோய்க்கான சான்றான பரிந்துரைகள்.",

    aboutTitle: "அக்ரோவிஷன் AI பற்றி",
    aboutDesc: "அக்ரோவிஷன் AI ஒரு டீப் லெர்னிங் அடிப்படையிலான பரிந்துரை அமைப்பு.",

    resultDiseaseLabel: "நோய்:",
    resultDisease: "இலை பிளைட்",
    resultPesticideLabel: "பூச்சிக்கொல்லி:",
    resultPesticide: "வேப்பெண்ணெய்",
    resultConfidenceLabel: "நம்பிக்கை:",
    resultConfidence: "92%"
  },

  ml: {
    navHome: "ഹോം",
    navDisease: "രോഗം",
    navPesticide: "കീടനാശിനി",
    navResult: "ഫലങ്ങൾ",
    navAbout: "കുറിച്ച്",

    uploadTitle: "ഇലയുടെ ചിത്രം അപ്ലോഡ് ചെയ്യുക",
    analyzeBtn: "വിശകലനം ചെയ്യുക",

    howTitle: "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    step1: "📷 ഇലയുടെ ചിത്രം അപ്ലോഡ് ചെയ്യുക",
    step2: "🤖 AI രോഗം വിശകലനം ചെയ്യുന്നു",
    step3: "💊 ശരിയായ ചികിത്സ നേടുക",

    diseaseTitle: "സസ്യ രോഗം കണ്ടെത്തൽ",
    diseaseDesc: "ഡീപ്പ് ലേണിംഗ് അടിസ്ഥാനമാക്കിയുള്ള രോഗ കണ്ടെത്തൽ.",

    pesticideTitle: "കീടനാശിനി നിർദ്ദേശം",
    pesticideDesc: "കണ്ടെത്തിയ രോഗത്തിന് സ്മാർട്ട് നിർദ്ദേശങ്ങൾ.",

    aboutTitle: "അഗ്രോവിഷൻ AIയെ കുറിച്ച്",
    aboutDesc: "അഗ്രോവിഷൻ AI ഒരു ഡീപ്പ് ലേണിംഗ് അടിസ്ഥാനമാക്കിയ ശുപാർശ സംവിധാനമാണ്.",

    resultDiseaseLabel: "രോഗം:",
    resultDisease: "ലീഫ് ബ്ലൈറ്റ്",
    resultPesticideLabel: "കീടനാശിനി:",
    resultPesticide: "നീം ഓയിൽ",
    resultConfidenceLabel: "വിശ്വാസം:",
    resultConfidence: "92%"
  },

  kn: {
    navHome: "ಮುಖಪುಟ",
    navDisease: "ರೋಗ",
    navPesticide: "ಕೀಟನಾಶಕ",
    navResult: "ಫಲಿತಾಂಶಗಳು",
    navAbout: "ಬಗ್ಗೆ",

    uploadTitle: "ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    analyzeBtn: "ವಿಶ್ಲೇಷಿಸಿ",

    howTitle: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    step1: "📷 ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    step2: "🤖 AI ರೋಗವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ",
    step3: "💊 ಸರಿಯಾದ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ",

    diseaseTitle: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ",
    diseaseDesc: "ಡೀಪ್ ಲರ್ನಿಂಗ್ ಆಧಾರಿತ ಸಸ್ಯ ರೋಗ ಪತ್ತೆ.",

    pesticideTitle: "ಕೀಟನಾಶಕ ಶಿಫಾರಸು",
    pesticideDesc: "ಗುರುತಿಸಿದ ರೋಗಕ್ಕೆ ಸ್ಮಾರ್ಟ್ ಶಿಫಾರಸುಗಳು.",

    aboutTitle: "ಅಗ್ರೋವಿಷನ್ AI ಬಗ್ಗೆ",
    aboutDesc: "ಅಗ್ರೋವಿಷನ್ AI ಒಂದು ಡೀಪ್ ಲರ್ನಿಂಗ್ ಆಧಾರಿತ ಶಿಫಾರಸು ವ್ಯವಸ್ಥೆ.",

    resultDiseaseLabel: "ರೋಗ:",
    resultDisease: "ಲೀಫ್ ಬ್ಲೈಟ್",
    resultPesticideLabel: "ಕೀಟನಾಶಕ:",
    resultPesticide: "ನೀಮ್ ಎಣ್ಣೆ",
    resultConfidenceLabel: "ವಿಶ್ವಾಸ:",
    resultConfidence: "92%"
  }

};
function selectLanguage(lang) {
  const elements = document.querySelectorAll("[data-key]");

  elements.forEach(element => {
    const key = element.getAttribute("data-key");
    element.innerText = translations[lang][key];
  });

  document.getElementById("welcomeScreen").classList.add("hidden");
}
document.querySelector(".upload-btn").addEventListener("click", () => {
  const overlay = document.getElementById("scanOverlay");
  overlay.classList.add("active");

  setTimeout(() => {
    overlay.classList.remove("active");
    activateTab(3); // go to Results tab
  }, 3000);
});
function animateConfidence() {
  const bar = document.getElementById("confidenceBar");
  const text = document.getElementById("confidenceText");
  let percent = 0;
  const target = 92;

  const interval = setInterval(() => {
    if (percent >= target) return clearInterval(interval);
    percent++;
    bar.style.width = percent + "%";
    text.textContent = "Confidence: " + percent + "%";
  }, 20);
}
