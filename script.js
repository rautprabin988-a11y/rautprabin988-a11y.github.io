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
    return nepali ? "Prabin हाल Butwal Multiple Campus, Butwal मा Tribhuvan University अन्तर्गत BBS Finance चौथो वर्षमा अध्ययनरत छन्। उनले Shree Saraswati Secondary School, Bangeshal बाट विद्यालय शिक्षा र Padmodaya Public School, Ghorahi बाट कक्षा ११–१२ को General Science अध्ययन गरेका हुन्।" : "Prabin is currently a fourth-year BBS Finance student at Butwal Multiple Campus, Butwal, affiliated with Tribhuvan University. He studied at Shree Saraswati Secondary School in Bangeshal and completed Grades 11–12 in General Science at Padmodaya Public School, Ghorahi.";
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

/* Follow the visitor's operating-system theme automatically. No manual theme control or saved override. */
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function applySystemTheme() {
  document.documentElement.dataset.theme = systemTheme.matches ? "dark" : "light";
}
applySystemTheme();
if (systemTheme.addEventListener) {
  systemTheme.addEventListener("change", applySystemTheme);
} else if (systemTheme.addListener) {
  systemTheme.addListener(applySystemTheme);
}


/* Mini arcade: visitor vs a balanced Prabin AI, plus a solo memory game */
const gamesLauncher=document.querySelector("#games-launcher");
const gamesPanel=document.querySelector("#games-panel");
const gamesClose=document.querySelector("#games-close");
if(gamesLauncher&&gamesPanel){
  const toggleGames=(open)=>{gamesPanel.hidden=!open;gamesLauncher.setAttribute("aria-expanded",String(open));};
  gamesLauncher.addEventListener("click",()=>toggleGames(gamesPanel.hidden));
  gamesClose?.addEventListener("click",()=>toggleGames(false));
}
const gameTabs=document.querySelectorAll(".game-tab");
const gameScreens=document.querySelectorAll(".game-screen");
 gameTabs.forEach(tab=>tab.addEventListener("click",()=>{
  gameTabs.forEach(t=>{const active=t===tab;t.classList.toggle("active",active);t.setAttribute("aria-selected",String(active));});
  gameScreens.forEach(screen=>screen.hidden=screen.id!==tab.getAttribute("aria-controls"));
}));

/* Tic-Tac-Toe: visitor is X; the AI mixes strong and casual moves so either side can win. */
const tttBoard=document.querySelector("#ttt-board");
const tttStatus=document.querySelector("#ttt-status");
const tttScore=document.querySelector("#ttt-score");
const tttWins=[ [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6] ];
let tttCells=Array(9).fill("");let tttOver=false;let tttTally={you:0,ai:0,draw:0};
const tttWinner=()=>tttWins.find(line=>line.every(i=>tttCells[i]&&tttCells[i]===tttCells[line[0]]));
function paintTtt(){tttBoard?.querySelectorAll("button").forEach((b,i)=>{b.textContent=tttCells[i];b.disabled=!!tttCells[i]||tttOver;b.classList.toggle("x-mark",tttCells[i]==="X");b.classList.toggle("o-mark",tttCells[i]==="O");});if(tttScore)tttScore.textContent=`You ${tttTally.you} · Prabin ${tttTally.ai} · Draws ${tttTally.draw}`;}
function finishTtt(winner){tttOver=true;if(winner==="X"){tttTally.you++;tttStatus.textContent="You win! Nice move — Prabin wants a rematch.";}else if(winner==="O"){tttTally.ai++;tttStatus.textContent="Prabin wins this round. You can get him next time!";}else{tttTally.draw++;tttStatus.textContent="It’s a draw! A close match.";}paintTtt();}
function aiMove(){if(tttOver)return;const open=tttCells.map((v,i)=>v?null:i).filter(v=>v!==null);if(!open.length){finishTtt(null);return;}
  const findWinningMove=(mark)=>{for(const i of open){tttCells[i]=mark;const wins=!!tttWinner();tttCells[i]="";if(wins)return i;}return null;};
  let move=null;const chance=Math.random();
  if(chance<0.48){move=findWinningMove("O");if(move===null)move=findWinningMove("X");if(move===null&&open.includes(4))move=4;}
  if(move===null||chance>=0.48)move=open[Math.floor(Math.random()*open.length)];
  tttCells[move]="O";const line=tttWinner();if(line)finishTtt("O");else if(tttCells.every(Boolean))finishTtt(null);else{tttStatus.textContent="Your turn — choose a square.";paintTtt();}
}
function resetTtt(){tttCells=Array(9).fill("");tttOver=false;tttStatus.textContent="Your turn — choose a square.";paintTtt();}
tttBoard?.addEventListener("click",event=>{const btn=event.target.closest("button[data-cell]");if(!btn||tttOver)return;const i=Number(btn.dataset.cell);if(tttCells[i])return;tttCells[i]="X";const line=tttWinner();if(line){finishTtt("X");return;}if(tttCells.every(Boolean)){finishTtt(null);return;}tttStatus.textContent="Prabin is thinking…";paintTtt();window.setTimeout(aiMove,420);});
document.querySelector("#ttt-reset")?.addEventListener("click",resetTtt);paintTtt();

/* Memory Match: a short solo challenge with a fresh digital surprise for every completed round. */
const memoryBoard=document.querySelector("#memory-board");
const memoryMoves=document.querySelector("#memory-moves");
const memoryPairs=document.querySelector("#memory-pairs");
const memoryReward=document.querySelector("#memory-reward");
const memoryBest=document.querySelector("#memory-best");
const memorySymbols=["🌟","🎈","🌈","🚀","🎧","🍀","🎨","⚽"];
let memoryDeck=[],memoryChosen=[],memoryMoveCount=0,memoryMatched=0,memoryLocked=false,memoryTimer=null;
let memoryBestValue=Number(localStorage.getItem("prabinMemoryBest")||0);
function updateMemoryStats(){if(memoryMoves)memoryMoves.textContent=`Moves: ${memoryMoveCount}`;if(memoryPairs)memoryPairs.textContent=`Pairs: ${memoryMatched}/8`;if(memoryBest)memoryBest.textContent=memoryBestValue?`Best: ${memoryBestValue} moves`:"Best: —";}
function startMemory(){if(memoryTimer)clearTimeout(memoryTimer);memoryDeck=[...memorySymbols,...memorySymbols].map((symbol,index)=>({symbol,id:index,matched:false,flipped:false}));for(let i=memoryDeck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[memoryDeck[i],memoryDeck[j]]=[memoryDeck[j],memoryDeck[i]];}memoryChosen=[];memoryMoveCount=0;memoryMatched=0;memoryLocked=false;if(memoryReward)memoryReward.hidden=true;renderMemory();updateMemoryStats();}
function renderMemory(){if(!memoryBoard)return;memoryBoard.innerHTML="";memoryDeck.forEach((card,index)=>{const button=document.createElement("button");button.type="button";button.className="memory-card"+(card.flipped?" flipped":"")+(card.matched?" matched":"");button.textContent=card.flipped||card.matched?card.symbol:"?";button.setAttribute("aria-label",card.flipped||card.matched?card.symbol:"Hidden card");button.disabled=card.matched;button.addEventListener("click",()=>flipMemory(index));memoryBoard.appendChild(button);});}
function flipMemory(index){if(memoryLocked)return;const card=memoryDeck[index];if(!card||card.matched||card.flipped)return;card.flipped=true;memoryChosen.push(index);renderMemory();if(memoryChosen.length===2){memoryMoveCount++;updateMemoryStats();const [a,b]=memoryChosen.map(i=>memoryDeck[i]);if(a.symbol===b.symbol){a.matched=b.matched=true;memoryMatched++;memoryChosen=[];renderMemory();updateMemoryStats();if(memoryMatched===8)completeMemory();}else{memoryLocked=true;memoryTimer=window.setTimeout(()=>{a.flipped=b.flipped=false;memoryChosen=[];memoryLocked=false;renderMemory();},750);}}}
function completeMemory(){if(memoryBestValue===0||memoryMoveCount<memoryBestValue){memoryBestValue=memoryMoveCount;try{localStorage.setItem("prabinMemoryBest",String(memoryBestValue));}catch(error){}}updateMemoryStats();const gifts=[{title:"Curiosity Star",message:"You earned a star for staying curious. Keep exploring! 🌟"},{title:"Explorer Badge",message:"You matched every pair. Your Explorer badge is unlocked! 🏅"},{title:"Lucky Rainbow",message:"A little colour for a sharp memory. Thanks for visiting! 🌈"},{title:"Creative Spark",message:"You found every pair. Keep your creative spark alive! ✨"}];const gift=gifts[Math.floor(Math.random()*gifts.length)];document.querySelector("#reward-title").textContent=gift.title;document.querySelector("#reward-message").textContent=gift.message;memoryReward.hidden=false;}
document.querySelector("#memory-restart")?.addEventListener("click",startMemory);document.querySelector("#memory-again")?.addEventListener("click",startMemory);startMemory();
