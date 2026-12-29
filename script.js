const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
const chatLauncher = document.querySelector("#chat-launcher");
const chatPanel = document.querySelector("#chat-panel");
const chatClose = document.querySelector("#chat-close");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");

function setChatOpen(open) {
  if (!chatPanel || !chatLauncher) return;
  chatPanel.hidden = !open;
  chatLauncher.setAttribute("aria-expanded", String(open));
  if (open && chatInput) chatInput.focus();
}
if (chatLauncher) chatLauncher.addEventListener("click", () => setChatOpen(chatPanel.hidden));
if (chatClose) chatClose.addEventListener("click", () => setChatOpen(false));

function addChatMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble " + type;
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getPrabinAnswer(question) {
  const q = question.toLowerCase();
  const nepali = /[\u0900-\u097F]/.test(question);
  const has = (...words) => words.some((word) => q.includes(word));
  if (has("hello", "hi", "hey", "namaste", "नमस्कार", "हेलो", "नमस्ते")) {
    return nepali ? "नमस्कार! Prabin Raut को वेबसाइटमा स्वागत छ। उहाँबारे शिक्षा, रुचि, सीप वा सामाजिक सञ्जालबारे सोध्न सक्नुहुन्छ।" : "Hello! Welcome to Prabin Raut’s website. You can ask about his education, interests, skills, or social profiles.";
  }
  if (has("education", "study", "college", "school", "पढाइ", "शिक्षा", "कलेज", "स्कुल")) {
    return nepali ? "Prabin हाल Hukumal Multiple Campus, Butwal मा Tribhuvan University अन्तर्गत BBS Finance चौथो वर्षमा अध्ययनरत छन्। उनले Shree Saraswati Secondary School, Bangeshal बाट विद्यालय शिक्षा र Padmodaya Public School, Ghorahi बाट कक्षा ११–१२ को General Science अध्ययन गरेका हुन्।" : "Prabin is currently a fourth-year BBS Finance student at Hukumal Multiple Campus, Butwal, affiliated with Tribhuvan University. He studied at Shree Saraswati Secondary School in Bangeshal and completed Grades 11–12 in General Science at Padmodaya Public School, Ghorahi.";
  }
  if (has("skill", "excel", "computer", "ai", "communication", "सीप", "क्षमता")) {
    return nepali ? "Prabin का सीप तथा अभ्यासका क्षेत्रहरूमा Microsoft Word, Excel र PowerPoint, आधारभूत कम्प्युटर प्रयोग, AI tools, communication, cooking तथा केही practical skills पर्छन्।" : "Prabin’s current skills and practical experience include Microsoft Word, Excel and PowerPoint, basic computer use, AI tools, communication, cooking, and practical everyday tasks.";
  }
  if (has("interest", "hobby", "like", "रुचि", "मनपर्ने", "सोख")) {
    return nepali ? "उहाँलाई finance, business, technology, entrepreneurship, cooking, travel, driving, motorcycles र hands-on practical काममा रुचि छ।" : "His interests include finance, business, technology, entrepreneurship, cooking, travel, driving, motorcycles, and hands-on practical work.";
  }
  if (has("goal", "future", "career", "entrepreneur", "लक्ष्य", "भविष्य", "उद्देश्य")) {
    return nepali ? "Prabin को दीर्घकालीन लक्ष्य बलियो career foundation बनाउने, व्यावसायिक अनुभव हासिल गर्ने र भविष्यमा आफ्नै व्यवसाय स्थापना तथा विकास गर्ने हो।" : "Prabin’s long-term goals are to build a strong career foundation, gain professional experience, and eventually establish and grow businesses of his own.";
  }
  if (has("contact", "social", "instagram", "facebook", "whatsapp", "linkedin", "tiktok", "सम्पर्क", "सामाजिक")) {
    return nepali ? "Prabin सँग जोडिन वेबसाइटको ‘Connect with me’ भागमा रहेका Instagram, Facebook, WhatsApp, LinkedIn र TikTok आइकन प्रयोग गर्नुहोस्।" : "You can connect with Prabin through the Instagram, Facebook, WhatsApp, LinkedIn, and TikTok icons in the ‘Connect with me’ section.";
  }
  if (has("who", "about", "प्रविन", "प्रबिन", "को हो", "परिचय")) {
    return nepali ? "Prabin Raut प्यूठान, नेपालका BBS Finance विद्यार्थी, जिज्ञासु सिक्ने व्यक्ति र भविष्यमा उद्यमशील काम गर्न इच्छुक व्यक्ति हुन्। उहाँ finance, business, technology र personal development मा रुचि राख्नुहुन्छ।" : "Prabin Raut is a BBS Finance student from Pyuthan, Nepal, with interests in finance, business, technology, and personal development. He is a curious learner and an aspiring entrepreneur.";
  }
  return nepali ? "यस विषयमा मसँग पुष्टि भएको जानकारी छैन। Prabin को शिक्षा, सीप, रुचि, लक्ष्य वा सामाजिक सञ्जालबारे सोध्न सक्नुहुन्छ।" : "I don’t have verified information about that. You can ask me about Prabin’s education, skills, interests, goals, or social profiles.";
}

if (chatForm && chatInput && chatMessages) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;
    addChatMessage(question, "user");
    chatInput.value = "";
    window.setTimeout(() => addChatMessage(getPrabinAnswer(question), "bot"), 180);
  });
  document.querySelectorAll(".chat-suggestions button").forEach((button) => {
    button.addEventListener("click", () => {
      const prompts = {
        education: "Tell me about Prabin’s education.",
        skills: "What skills does Prabin have?",
        interests: "What are Prabin’s interests?"
      };
      const question = prompts[button.dataset.question];
      addChatMessage(question, "user");
      addChatMessage(getPrabinAnswer(question), "bot");
    });
  });
}

/* Live Nepal time: Asia/Kathmandu (NPT, UTC+05:45) */
const nepalTime = document.querySelector("#nepal-time");
const nepalDate = document.querySelector("#nepal-date");
function updateNepalClock() {
  const now = new Date();
  if (nepalTime) nepalTime.textContent = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
  }).format(now);
  if (nepalDate) nepalDate.textContent = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu", day: "2-digit", month: "short", year: "numeric"
  }).format(now);
}
updateNepalClock();
window.setInterval(updateNepalClock, 1000);

/* Light mode is the default; remember the visitor's choice. */
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");
const themeLabel = themeToggle?.querySelector(".theme-label");
function applyTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
  if (themeLabel) themeLabel.textContent = dark ? "Light" : "Dark";
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
  }
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("prabin-site-theme") === "dark" ? "dark" : "light"; } catch (_) {}
applyTheme(savedTheme);
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("prabin-site-theme", next); } catch (_) {}
  });
}
