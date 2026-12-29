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



/* Mini arcade — isolated setup so a separate widget error cannot disable the games. */
(()=>{
 const launcher=document.getElementById("games-launcher"),panel=document.getElementById("games-panel"),close=document.getElementById("games-close");
 if(!launcher||!panel)return;
 const open=()=>{panel.hidden=false;panel.classList.add("is-open");launcher.setAttribute("aria-expanded","true");};
 const shut=()=>{panel.hidden=true;panel.classList.remove("is-open");launcher.setAttribute("aria-expanded","false");};
 launcher.addEventListener("click",()=>panel.hidden?open():shut());
 close?.addEventListener("click",shut);
 const tabs=[...document.querySelectorAll(".game-tab")],screens=[...document.querySelectorAll(".game-screen")];
 // Short celebratory sounds using the browser audio engine (no external files).
 let audioCtx=null;
 function playWinSound(){
   try{
     audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
     if(audioCtx.state==="suspended") audioCtx.resume();
     const notes=[523.25,659.25,783.99,1046.5];
     notes.forEach((freq,i)=>{
       const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),start=audioCtx.currentTime+i*.13;
       osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,start);
       gain.gain.exponentialRampToValueAtTime(.16,start+.025);gain.gain.exponentialRampToValueAtTime(.0001,start+.28);
       osc.connect(gain);gain.connect(audioCtx.destination);osc.start(start);osc.stop(start+.3);
     });
   }catch(err){/* Sound may be unavailable in a restricted browser. */}
 }
 function celebrate(message){
   status.textContent=message+" 🎉";
   playWinSound();
   const old=panel.querySelector(".win-celebration");old?.remove();
   const banner=document.createElement("div");banner.className="win-celebration";
   banner.innerHTML='<span class="win-confetti">✦ ✧ ✦</span><strong>CONGRATULATIONS!</strong><small>'+message+'</small>';
   panel.insertBefore(banner,panel.querySelector(".game-tabs"));
   window.setTimeout(()=>banner.remove(),3200);
 }
 tabs.forEach(tab=>tab.addEventListener("click",()=>{tabs.forEach(t=>{let yes=t===tab;t.classList.toggle("active",yes);t.setAttribute("aria-selected",String(yes));});screens.forEach(s=>s.hidden=s.id!==tab.getAttribute("aria-controls"));}));
 const board=document.getElementById("ttt-board"),status=document.getElementById("ttt-status"),score=document.getElementById("ttt-score");
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 let cells=Array(9).fill(""),done=false,tally={you:0,ai:0,draw:0},busy=false;
 const winner=()=>lines.find(line=>line.every(i=>cells[i]&&cells[i]===cells[line[0]]));
 const paint=()=>{board.querySelectorAll("button").forEach((b,i)=>{b.textContent=cells[i];b.disabled=!!cells[i]||done||busy;b.classList.toggle("x-mark",cells[i]==="X");b.classList.toggle("o-mark",cells[i]==="O");});score.textContent="You "+tally.you+" · Prabin "+tally.ai+" · Draws "+tally.draw;};
 const finish=w=>{done=true;if(w==="X"){tally.you++;celebrate("You won the round! Great move!");}else if(w==="O"){tally.ai++;status.textContent="Prabin wins this round. Try again!";}else{tally.draw++;status.textContent="A draw! Well played."; }paint();};
 const reset=()=>{cells=Array(9).fill("");done=false;busy=false;status.textContent="Your turn — choose a square.";paint();};
 function ai(){if(done)return;let open=cells.map((v,i)=>v?null:i).filter(i=>i!==null);const winMove=mark=>{for(const i of open){cells[i]=mark;let yes=!!winner();cells[i]="";if(yes)return i;}return null;};let move=null;const roll=Math.random();if(roll<.55){move=winMove("O");if(move===null)move=winMove("X");if(move===null&&open.includes(4))move=4;}if(move===null)move=open[Math.floor(Math.random()*open.length)];cells[move]="O";if(winner())finish("O");else if(cells.every(Boolean))finish(null);else{busy=false;status.textContent="Your turn — choose a square.";paint();}}
 board.addEventListener("click",e=>{const b=e.target.closest("[data-cell]");if(!b||done||busy)return;const i=Number(b.dataset.cell);if(cells[i])return;cells[i]="X";if(winner())return finish("X");if(cells.every(Boolean))return finish(null);busy=true;status.textContent="Prabin is thinking…";paint();setTimeout(ai,350);});
 document.getElementById("ttt-reset").addEventListener("click",reset);paint();
 const mb=document.getElementById("memory-board"),moves=document.getElementById("memory-moves"),pairs=document.getElementById("memory-pairs"),reward=document.getElementById("memory-reward"),best=document.getElementById("memory-best");
 const icons=["🌟","🎈","🌈","🚀","🎧","🍀","🎨","⚽"];let deck=[],chosen=[],moveCount=0,matched=0,locked=false,timer=null,bestCount=0;
 try{bestCount=Number(localStorage.getItem("prabinMemoryBest")||0);}catch(_){}
 const stats=()=>{moves.textContent="Moves: "+moveCount;pairs.textContent="Pairs: "+matched+"/8";best.textContent=bestCount?"Best: "+bestCount+" moves":"Best: —";};
 function render(){mb.innerHTML="";deck.forEach((card,i)=>{const b=document.createElement("button");b.type="button";b.className="memory-card"+(card.up?" flipped":"")+(card.hit?" matched":"");b.textContent=card.up||card.hit?card.icon:"?";b.disabled=card.hit;b.setAttribute("aria-label",card.up||card.hit?card.icon:"Hidden card");b.addEventListener("click",()=>flip(i));mb.appendChild(b);});}
 function start(){clearTimeout(timer);deck=[...icons,...icons].map(icon=>({icon,up:false,hit:false}));for(let i=deck.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[deck[i],deck[k]]=[deck[k],deck[i]];}chosen=[];moveCount=0;matched=0;locked=false;reward.hidden=true;stats();render();}
 function flip(i){let card=deck[i];if(locked||card.hit||card.up)return;card.up=true;chosen.push(i);render();if(chosen.length===2){moveCount++;stats();let [a,b]=chosen.map(n=>deck[n]);if(a.icon===b.icon){a.hit=b.hit=true;matched++;chosen=[];stats();render();if(matched===8)complete();}else{locked=true;timer=setTimeout(()=>{a.up=b.up=false;chosen=[];locked=false;render();},750);}}}
 function complete(){playWinSound();if(!bestCount||moveCount<bestCount){bestCount=moveCount;try{localStorage.setItem("prabinMemoryBest",String(bestCount));}catch(_){}}stats();const gifts=[["Curiosity Star","You earned a star for staying curious! 🌟"],["Explorer Badge","You matched every pair — Explorer badge unlocked! 🏅"],["Lucky Rainbow","A little colour for a sharp memory. 🌈"],["Creative Spark","Keep your creative spark alive! ✨"]];let gift=gifts[Math.floor(Math.random()*gifts.length)];document.getElementById("reward-title").textContent=gift[0];document.getElementById("reward-message").textContent=gift[1];reward.hidden=false;reward.classList.add("celebrate-pop");window.setTimeout(()=>reward.classList.remove("celebrate-pop"),700);}
 document.getElementById("memory-restart").addEventListener("click",start);document.getElementById("memory-again").addEventListener("click",start);start();
})();


/* Draggable floating Game and AI Assistant widgets (mouse + touch + saved positions). */
(()=>{
 const widgets=[
  {id:"games-widget",handleId:"games-launcher",storageKey:"prabinGameWidgetPosition"},
  {id:"chat-widget",handleId:"chat-launcher",storageKey:"prabinAssistantWidgetPosition"}
 ];
 widgets.forEach(({id,handleId,storageKey})=>{
  const widget=document.getElementById(id);
  const handle=document.getElementById(handleId);
  if(!widget||!handle)return;

  let pointerId=null,startX=0,startY=0,originX=0,originY=0,moved=false;
  handle.style.touchAction="none";
  handle.style.cursor="grab";
  handle.setAttribute("title","Drag to move");

  // Restore the visitor's last chosen position on this device.
  try{
   const saved=JSON.parse(localStorage.getItem(storageKey)||"null");
   if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y)){
    widget.style.left=saved.x+"px";
    widget.style.top=saved.y+"px";
    widget.style.right="auto";
    widget.style.bottom="auto";
   }
  }catch(_){/* Ignore unavailable or invalid local storage. */}

  handle.addEventListener("pointerdown",event=>{
   if(event.pointerType==="mouse"&&event.button!==0)return;
   pointerId=event.pointerId;
   const rect=widget.getBoundingClientRect();
   startX=event.clientX;
   startY=event.clientY;
   originX=rect.left;
   originY=rect.top;
   moved=false;
   handle.setPointerCapture(pointerId);
   handle.style.cursor="grabbing";
  });

  handle.addEventListener("pointermove",event=>{
   if(pointerId===null||event.pointerId!==pointerId)return;
   const dx=event.clientX-startX;
   const dy=event.clientY-startY;
   if(Math.abs(dx)+Math.abs(dy)>6)moved=true;
   if(!moved)return;

   const maxX=Math.max(8,window.innerWidth-widget.offsetWidth-8);
   const maxY=Math.max(8,window.innerHeight-widget.offsetHeight-8);
   const x=Math.max(8,Math.min(maxX,originX+dx));
   const y=Math.max(8,Math.min(maxY,originY+dy));
   widget.style.left=x+"px";
   widget.style.top=y+"px";
   widget.style.right="auto";
   widget.style.bottom="auto";
   widget.style.transform="none";
  });

  const finish=event=>{
   if(pointerId===null||(event&&event.pointerId!==pointerId))return;
   pointerId=null;
   handle.style.cursor="grab";
   if(moved){
    const rect=widget.getBoundingClientRect();
    try{localStorage.setItem(storageKey,JSON.stringify({x:Math.round(rect.left),y:Math.round(rect.top)}));}catch(_){}
    // Prevent the click that browsers send after a drag; a normal tap still opens the widget.
    const suppressClick=clickEvent=>{
     clickEvent.preventDefault();
     clickEvent.stopImmediatePropagation();
     handle.removeEventListener("click",suppressClick,true);
    };
    handle.addEventListener("click",suppressClick,true);
   }
  };
  handle.addEventListener("pointerup",finish);
  handle.addEventListener("pointercancel",finish);

  // Keep both launchers inside the visible screen after a resize or rotation.
  window.addEventListener("resize",()=>{
   const rect=widget.getBoundingClientRect();
   const x=Math.max(8,Math.min(window.innerWidth-widget.offsetWidth-8,rect.left));
   const y=Math.max(8,Math.min(window.innerHeight-widget.offsetHeight-8,rect.top));
   widget.style.left=x+"px";
   widget.style.top=y+"px";
   widget.style.right="auto";
   widget.style.bottom="auto";
  });
 });
})();
