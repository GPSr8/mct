/* ==========================================================================
   MCT Department Redesign — AI Chatbot Widget (js/chatbot.js)
   Works offline with a bilingual keyword knowledge base (EN & BN).
   Optional: paste a Gemini/OpenAI-compatible API key below to enable LLM
   answers, with automatic fallback to local answers on error or offline.
   ========================================================================== */

(function () {
  // OPTIONAL: Add your API key here to use an LLM; leave empty for offline mode
  const LLM_API_KEY = "";
  const LLM_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

  function getLocalAnswer(query, lang) {
    const q = (query || "").toLowerCase();
    const bn = lang === "bn";

    if (/program|course|track|animat|vfx|vr|ar|game|ui|ux|video|প্রোগ্রাম|কোর্স|অ্যানিমেশন|গেম/.test(q)) {
      return bn
        ? "বিএসসি ইন এমসিটি (৪ বছর, ৮ সেমিস্টার) প্রোগ্রামে ৬টি মূল ক্ষেত্র রয়েছে: থ্রিডি অ্যানিমেশন, ভিএফএক্স, এআর/ভিআর, ভিডিও এডিটিং, গেম ডেভেলপমেন্ট এবং ইউআই/ইউএক্স ডিজাইন।"
        : "The BSc in MCT (4 years, 8 semesters) covers 6 core creative-tech tracks: 3D Animation, VFX, AR/VR, Video Editing, Game Development, and UI/UX Design.";
    }
    if (/admis|apply|eligib|gpa|ভর্তি|আবেদন|যোগ্যতা/.test(q)) {
      return bn
        ? "ভর্তির জন্য এসএসসি ও এইচএসসিতে সাধারণত ন্যূনতম ২.৫০ জিপিএ প্রয়োজন। অনলাইনে আবেদন করতে admission.daffodilvarsity.edu.bd ভিজিট করুন।"
        : "Applicants generally need a minimum GPA of 2.50 in SSC and HSC (or equivalent O/A-Levels). Apply online at admission.daffodilvarsity.edu.bd.";
    }
    if (/tuition|fee|cost|টিউশন|ফি|খরচ/.test(q)) {
      return bn
        ? "সেমিস্টারভিত্তিক টিউশন ফি এবং ওয়েভারের পর মোট খরচের হিসাব দেখতে ডিআইইউ-এর অফিশিয়াল টিউশন ফি পাতা (daffodilvarsity.edu.bd/tuition-fees) দেখুন।"
        : "You can check exact per-credit tuition fees and estimate your net cost after waivers on DIU's official tuition page: daffodilvarsity.edu.bd/tuition-fees.";
    }
    if (/scholar|waiver|discount|বৃত্তি|ওয়েভার/.test(q)) {
      return bn
        ? "ডিআইইউ-তে ৬০%-এর বেশি শিক্ষার্থী টিউশন ফি ওয়েভার পায়—এসএসসি/এইচএসসি ফলাফল ও সেমিস্টার জিপিএ-র ভিত্তিতে সর্বোচ্চ ১০০% পর্যন্ত বৃত্তি রয়েছে।"
        : "Over 60% of DIU students receive tuition waivers—up to 100% based on SSC/HSC merit, SGPA performance, and special talent scholarships.";
    }
    if (/contact|phone|email|office|address|যোগাযোগ|অফিস|ঠিকানা/.test(q)) {
      return bn
        ? "এমসিটি অফিস: এবি-৪, ড্যাফোডিল স্মার্ট সিটি, বিরুলিয়া, সাভার, ঢাকা। ইমেইল: mct@diu.edu.bd (রবি–বৃহস্পতি, সকাল ৯টা–বিকাল ৫টা)।"
        : "MCT Office: AB4, Daffodil Smart City, Birulia, Savar, Dhaka-1216. Email: mct@diu.edu.bd · Hours: Sun–Thu, 9:00 AM – 5:00 PM.";
    }

    return bn
      ? "আমি এমসিটি প্রোগ্রাম, ভর্তি, টিউশন ফি, বৃত্তি এবং যোগাযোগ বিষয়ে সাহায্য করতে পারি। নিচের যেকোনো সাজেশন বাটনে ক্লিক করুন!"
      : "I can answer questions about MCT programs, admission, tuition, scholarships, and contact info. Try clicking one of the suggested topics below!";
  }

  async function fetchBotReply(query, lang) {
    if (!LLM_API_KEY) {
      return getLocalAnswer(query, lang);
    }
    try {
      const prompt = `You are the helpful assistant for the Department of Multimedia and Creative Technology (MCT) at Daffodil International University, Dhaka. Reply concisely in ${lang === "bn" ? "Bangla" : "English"}: ${query}`;
      const res = await fetch(`${LLM_ENDPOINT}?key=${encodeURIComponent(LLM_API_KEY)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) throw new Error("LLM request failed");
      const data = await res.json();
      const text = data && data.candidates && data.candidates[0] && data.candidates[0].content.parts[0].text;
      return text || getLocalAnswer(query, lang);
    } catch (err) {
      // Graceful fallback to offline MCT knowledge base
      return getLocalAnswer(query, lang);
    }
  }

  function mountChatbot() {
    const root = document.getElementById("chatbot-root");
    if (!root) return;

    root.innerHTML = `
      <button type="button" class="chat-fab" id="chat-toggle" aria-expanded="false" aria-controls="chat-window">
        <i class="fa-solid fa-robot" aria-hidden="true"></i>
        <span data-i18n="chat.btn">Ask MCT AI</span>
      </button>

      <section class="chat-window" id="chat-window" role="dialog" aria-label="MCT AI Assistant" hidden>
        <div class="chat-header">
          <div>
            <strong style="display:block;font-size:0.96rem;" data-i18n="chat.title">MCT Assistant</strong>
            <span style="font-size:0.78rem;opacity:0.88;" data-i18n="chat.subtitle">Programs, Admission, Tuition &amp; More</span>
          </div>
          <button type="button" class="ctrl-btn" id="chat-close" style="background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.25);color:#FFFFFF;min-width:38px;min-height:38px;" aria-label="Close chat">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div class="chat-messages" id="chat-messages" aria-live="polite"></div>

        <div class="chat-suggestions">
          <button type="button" class="chat-chip" data-topic="programs" data-i18n="chat.q1">Programs</button>
          <button type="button" class="chat-chip" data-topic="admission" data-i18n="chat.q2">Admission</button>
          <button type="button" class="chat-chip" data-topic="tuition" data-i18n="chat.q3">Tuition</button>
          <button type="button" class="chat-chip" data-topic="scholarships" data-i18n="chat.q4">Scholarships</button>
          <button type="button" class="chat-chip" data-topic="contact" data-i18n="chat.q5">Contact</button>
        </div>

        <form class="chat-form" id="chat-form">
          <label for="chat-input" class="sr-only" data-i18n="chat.placeholder">Ask about MCT...</label>
          <input type="text" id="chat-input" class="input" style="min-height:40px;" data-i18n-placeholder="chat.placeholder" placeholder="Ask about MCT...">
          <button type="submit" class="btn btn--primary" style="min-height:40px;padding:0.4rem 0.9rem;" aria-label="Send">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
          </button>
        </form>
      </section>
    `;

    const toggle = document.getElementById("chat-toggle");
    const win = document.getElementById("chat-window");
    const closeBtn = document.getElementById("chat-close");
    const list = document.getElementById("chat-messages");
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");

    function addBubble(text, isUser) {
      const div = document.createElement("div");
      div.className = `chat-bubble ${isUser ? "chat-bubble--user" : "chat-bubble--bot"}`;
      div.textContent = text;
      list.appendChild(div);
      list.scrollTop = list.scrollHeight;
      return div;
    }

    function showTyping() {
      const div = document.createElement("div");
      div.className = "chat-bubble chat-bubble--bot";
      div.innerHTML = `<span class="typing-dots" aria-label="Typing"><span></span><span></span><span></span></span>`;
      list.appendChild(div);
      list.scrollTop = list.scrollHeight;
      return div;
    }

    async function handleQuestion(displayText, queryText) {
      const lang = window.MCT_I18N.getLang();
      addBubble(displayText, true);
      const typing = showTyping();
      await new Promise((r) => setTimeout(r, 380));
      const reply = await fetchBotReply(queryText, lang);
      typing.remove();
      addBubble(reply, false);
    }

    function openChat() {
      if (list.children.length === 0) {
        addBubble(window.MCT_I18N.t("chat.welcome"), false);
      }
      win.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      input.focus();
    }

    function closeChat() {
      win.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }

    toggle.addEventListener("click", () => (win.hidden ? openChat() : closeChat()));
    closeBtn.addEventListener("click", closeChat);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !win.hidden) closeChat();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = "";
      handleQuestion(val, val);
    });

    root.querySelectorAll("[data-topic]").forEach((chip) => {
      chip.addEventListener("click", () => {
        handleQuestion(chip.textContent.trim(), chip.getAttribute("data-topic"));
      });
    });
  }

  window.MCT_CHATBOT = { mountChatbot };
})();
