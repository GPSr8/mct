/* ==========================================================================
   MCT Department Redesign — Bilingual Translations (js/i18n.js)
   Switches English (EN) and Bangla (বাংলা) without page reload.
   ========================================================================== */

(function () {
  const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  const TRANSLATIONS = {
    en: {
      "skip.content": "Skip to main content",
      "brand.short": "MCT · DIU",
      "brand.sub": "Daffodil International University",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.academics": "Academics",
      "nav.faculty": "Faculty",
      "nav.events": "Events",
      "nav.news": "News",
      "nav.resources": "Resources",
      "nav.contact": "Contact",
      "nav.apply": "Apply Now",

      // Home
      "home.eyebrow": "Faculty of Science & Information Technology · DIU",
      "home.heroTitle": "Shape the Future of Creative Technology",
      "home.heroDesc": "The Department of Multimedia and Creative Technology (MCT) at Daffodil International University blends 3D animation, VFX, AR/VR, filmmaking, game development, and UI/UX into one studio-driven BSc degree.",
      "home.heroPrimary": "Apply Now",
      "home.heroSecondary": "Explore Academics",
      "home.heroPill": "Studio-Driven BSc · Daffodil Smart City",
      "home.programsEyebrow": "Specializations",
      "home.programsTitle": "Six Creative-Tech Pathways",
      "home.newsEyebrow": "Latest Updates",
      "home.newsTitle": "Department News",
      "home.eventsEyebrow": "Campus Calendar",
      "home.eventsTitle": "Upcoming Events",
      "home.viewAll": "View All",
      "home.scholarshipEyebrow": "Merit & Talent Support",
      "home.scholarshipTitle": "60%+ Students Receive Tuition Waivers — Up to 100%",
      "home.scholarshipDesc": "Daffodil International University supports creative talent with generous SSC/HSC merit waivers, ongoing SGPA scholarships, and need-based financial aid.",
      "home.scholarshipBtn": "Check Admission & Waivers",
      "home.quickEyebrow": "Student & Applicant Hub",
      "home.quickTitle": "Quick Links",
      "quick.admission": "Admission",
      "quick.tuition": "Tuition",
      "quick.scholarship": "Scholarship",
      "quick.portal": "Student Portal",
      "quick.elearn": "e-Learn",
      "quick.library": "Library",

      // About
      "about.title": "About the Department of MCT",
      "about.lead": "Pioneering interdisciplinary creative technology education in Bangladesh since 2010.",
      "about.missionTitle": "Our Mission",
      "about.missionText": "To nurture technically skilled, creatively bold graduates through hands-on studio labs, research, and real-world media production.",
      "about.visionTitle": "Our Vision",
      "about.visionText": "To lead South Asia in animation, interactive media, VFX, and human-centered digital innovation.",
      "about.headTitle": "Message from the Head of Department",
      "about.headQuote": "At MCT, students learn to think like artists and build like engineers—graduating with a portfolio ready for global studios.",
      "about.headName": "Dr. Mahmudul Hasan (TODO: Replace with current Head)",

      // Academics
      "academics.title": "Academics & BSc in MCT",
      "academics.lead": "A 4-year, 8-semester undergraduate program combining art direction, storytelling, and computing.",
      "academics.overviewTitle": "Program Highlights",
      "academics.overviewText": "Students complete core foundations in drawing, programming, and visual design before specializing in 3D Animation, VFX, AR/VR, Video Editing, Game Development, or UI/UX—culminating in a final-year capstone and industry internship.",

      // Faculty / Events / News / Resources
      "faculty.title": "Faculty Members",
      "faculty.lead": "Meet the educators, researchers, and studio mentors of the MCT department.",
      "faculty.searchPlaceholder": "Search faculty by name or expertise...",
      "events.title": "Events & Workshops",
      "events.lead": "Hands-on workshops, industry seminars, game jams, and annual film screenings.",
      "events.searchPlaceholder": "Search events...",
      "news.title": "Department News",
      "news.lead": "Student awards, research showcases, lab upgrades, and admission notices.",
      "news.searchPlaceholder": "Search news...",
      "resources.title": "Student Resources",
      "resources.lead": "Direct access to DIU portals, academic guides, and creative software tools.",
      "common.all": "All",
      "common.noResults": "No matching items found. Try another keyword.",
      "common.showing": "Showing",
      "common.items": "items",

      // Contact
      "contact.title": "Contact the Department",
      "contact.lead": "Reach the MCT academic office at Daffodil Smart City, Birulia, Savar, Dhaka.",
      "contact.formTitle": "Send Us a Message",
      "contact.name": "Full Name",
      "contact.email": "Email Address",
      "contact.subject": "Subject",
      "contact.message": "Message",
      "contact.submit": "Send Message",
      "contact.success": "Thank you! Your message has been sent to the MCT department desk.",
      "contact.errRequired": "This field is required.",
      "contact.errEmail": "Please enter a valid email address.",
      "contact.officeTitle": "Department Office",
      "contact.address": "AB4, Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
      "contact.hours": "Sun – Thu: 9:00 AM – 5:00 PM",

      // Footer & Chatbot
      "footer.desc": "Department of Multimedia and Creative Technology (MCT), Faculty of Science & Information Technology, Daffodil International University.",
      "footer.pages": "Pages",
      "footer.portals": "DIU Portals",
      "footer.copy": "Department of MCT, Daffodil International University. Lab Final Redesign.",
      "chat.btn": "Ask MCT AI",
      "chat.title": "MCT Assistant",
      "chat.subtitle": "Programs, Admission, Tuition & More",
      "chat.placeholder": "Ask about MCT...",
      "chat.welcome": "Hi! Ask me about MCT programs, admission, tuition, scholarships, or contact info.",
      "chat.q1": "Programs",
      "chat.q2": "Admission",
      "chat.q3": "Tuition",
      "chat.q4": "Scholarships",
      "chat.q5": "Contact"
    },

    bn: {
      "skip.content": "মূল কনটেন্টে যান",
      "brand.short": "এমসিটি · ডিআইইউ",
      "brand.sub": "ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি",
      "nav.home": "হোম",
      "nav.about": "বিভাগ সম্পর্কে",
      "nav.academics": "একাডেমিক",
      "nav.faculty": "শিক্ষকমণ্ডলী",
      "nav.events": "ইভেন্টসমূহ",
      "nav.news": "সংবাদ",
      "nav.resources": "রিসোর্স",
      "nav.contact": "যোগাযোগ",
      "nav.apply": "আবেদন করুন",

      // Home
      "home.eyebrow": "বিজ্ঞান ও তথ্যপ্রযুক্তি অনুষদ · ডিআইইউ",
      "home.heroTitle": "সৃজনশীল প্রযুক্তির ভবিষ্যৎ গড়ুন",
      "home.heroDesc": "ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি (এমসিটি) বিভাগে থ্রিডি অ্যানিমেশন, ভিএফএক্স, এআর/ভিআর, ভিডিও এডিটিং, গেম ডেভেলপমেন্ট ও ইউআই/ইউএক্স একসাথে শেখানো হয়।",
      "home.heroPrimary": "এখনই আবেদন করুন",
      "home.heroSecondary": "একাডেমিক দেখুন",
      "home.heroPill": "স্টুডিওভিত্তিক বিএসসি · ড্যাফোডিল স্মার্ট সিটি",
      "home.programsEyebrow": "বিশেষায়িত ক্ষেত্র",
      "home.programsTitle": "ছয়টি ক্রিয়েটিভ-টেক পথ",
      "home.newsEyebrow": "সর্বশেষ আপডেট",
      "home.newsTitle": "বিভাগীয় সংবাদ",
      "home.eventsEyebrow": "ক্যাম্পাস ক্যালেন্ডার",
      "home.eventsTitle": "আসন্ন ইভেন্টসমূহ",
      "home.viewAll": "সব দেখুন",
      "home.scholarshipEyebrow": "মেধা ও সৃজনশীল বৃত্তি",
      "home.scholarshipTitle": "৬০%+ শিক্ষার্থী টিউশন ফি ওয়েভার পায় — সর্বোচ্চ ১০০%",
      "home.scholarshipDesc": "এসএসসি/এইচএসসি ফলাফল, সেমিস্টার জিপিএ এবং বিশেষ মেধার ভিত্তিতে ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটিতে আকর্ষণীয় বৃত্তির সুযোগ রয়েছে।",
      "home.scholarshipBtn": "ভর্তি ও বৃত্তি দেখুন",
      "home.quickEyebrow": "শিক্ষার্থী ও আবেদনকারী হাব",
      "home.quickTitle": "দ্রুত লিংকসমূহ",
      "quick.admission": "ভর্তি",
      "quick.tuition": "টিউশন ফি",
      "quick.scholarship": "বৃত্তি",
      "quick.portal": "স্টুডেন্ট পোর্টাল",
      "quick.elearn": "ই-লার্ন",
      "quick.library": "লাইব্রেরি",

      // About
      "about.title": "এমসিটি বিভাগ সম্পর্কে",
      "about.lead": "২০১০ সাল থেকে বাংলাদেশে ক্রিয়েটিভ টেকনোলজি উচ্চশিক্ষায় অগ্রগামী।",
      "about.missionTitle": "আমাদের মিশন",
      "about.missionText": "হাতে-কলমে স্টুডিও ল্যাব, গবেষণা ও বাস্তব মিডিয়া প্রোডাকশনের মাধ্যমে দক্ষ ও সৃজনশীল স্নাতক তৈরি করা।",
      "about.visionTitle": "আমাদের ভিশন",
      "about.visionText": "অ্যানিমেশন, ইন্টারেক্টিভ মিডিয়া, ভিএফএক্স ও ডিজিটাল উদ্ভাবনে দক্ষিণ এশিয়ায় নেতৃত্ব দেওয়া।",
      "about.headTitle": "বিভাগীয় প্রধানের বার্তা",
      "about.headQuote": "এমসিটিতে শিক্ষার্থীরা শিল্পীর মতো ভাবতে এবং প্রকৌশলীর মতো গড়তে শেখে—এবং শক্তিশালী পোর্টফোলিও নিয়ে স্নাতক হয়।",
      "about.headName": "ড. মাহমুদুল হাসান (নমুনা: বর্তমান প্রধানের নাম বসান)",

      // Academics
      "academics.title": "একাডেমিক ও বিএসসি ইন এমসিটি",
      "academics.lead": "৪ বছর ও ৮ সেমিস্টারের স্নাতক প্রোগ্রাম—যেখানে আর্ট, স্টোরিটেলিং এবং কম্পিউটিং একত্রে শেখানো হয়।",
      "academics.overviewTitle": "প্রোগ্রামের মূল বৈশিষ্ট্য",
      "academics.overviewText": "শিক্ষার্থীরা অঙ্কন, প্রোগ্রামিং ও ডিজাইনের ভিত্তি গড়ার পর থ্রিডি অ্যানিমেশন, ভিএফএক্স, এআর/ভিআর, ভিডিও এডিটিং, গেম ডেভেলপমেন্ট বা ইউআই/ইউএক্সে বিশেষায়িত হয় এবং ক্যাপস্টোন ও ইন্টার্নশিপ সম্পন্ন করে।",

      // Faculty / Events / News / Resources
      "faculty.title": "শিক্ষকমণ্ডলী",
      "faculty.lead": "এমসিটি বিভাগের শিক্ষক, গবেষক ও স্টুডিও মেন্টরদের সাথে পরিচিত হন।",
      "faculty.searchPlaceholder": "নাম বা দক্ষতার ক্ষেত্র দিয়ে খুঁজুন...",
      "events.title": "ইভেন্ট ও কর্মশালা",
      "events.lead": "হাতে-কলমে কর্মশালা, সেমিনার, গেম জ্যাম এবং বার্ষিক চলচ্চিত্র প্রদর্শনী।",
      "events.searchPlaceholder": "ইভেন্ট খুঁজুন...",
      "news.title": "বিভাগীয় সংবাদ",
      "news.lead": "শিক্ষার্থীদের অর্জন, গবেষণা, ল্যাব আপগ্রেড এবং ভর্তির ঘোষণা।",
      "news.searchPlaceholder": "সংবাদ খুঁজুন...",
      "resources.title": "শিক্ষার্থী রিসোর্স",
      "resources.lead": "ডিআইইউ পোর্টাল, একাডেমিক গাইড এবং সৃজনশীল সফটওয়্যারের সরাসরি লিংক।",
      "common.all": "সব",
      "common.noResults": "কোনো মিল পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।",
      "common.showing": "দেখানো হচ্ছে",
      "common.items": "টি",

      // Contact
      "contact.title": "বিভাগের সাথে যোগাযোগ",
      "contact.lead": "ড্যাফোডিল স্মার্ট সিটি, বিরুলিয়া, সাভার, ঢাকায় এমসিটি একাডেমিক অফিসে যোগাযোগ করুন।",
      "contact.formTitle": "বার্তা পাঠান",
      "contact.name": "পূর্ণ নাম",
      "contact.email": "ইমেইল ঠিকানা",
      "contact.subject": "বিষয়",
      "contact.message": "বার্তা",
      "contact.submit": "বার্তা পাঠান",
      "contact.success": "ধন্যবাদ! আপনার বার্তা এমসিটি বিভাগীয় অফিসে পাঠানো হয়েছে।",
      "contact.errRequired": "এই ঘরটি পূরণ করা আবশ্যক।",
      "contact.errEmail": "সঠিক ইমেইল ঠিকানা লিখুন।",
      "contact.officeTitle": "বিভাগীয় অফিস",
      "contact.address": "এবি-৪, ড্যাফোডিল স্মার্ট সিটি, বিরুলিয়া, সাভার, ঢাকা-১২১৬, বাংলাদেশ",
      "contact.hours": "রবি – বৃহস্পতি: সকাল ৯:০০ – বিকাল ৫:০০",

      // Footer & Chatbot
      "footer.desc": "মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগ (এমসিটি), বিজ্ঞান ও তথ্যপ্রযুক্তি অনুষদ, ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি।",
      "footer.pages": "পৃষ্ঠাসমূহ",
      "footer.portals": "ডিআইইউ পোর্টাল",
      "footer.copy": "এমসিটি বিভাগ, ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি। ল্যাব ফাইনাল রিডিজাইন।",
      "chat.btn": "এমসিটি এআই",
      "chat.title": "এমসিটি সহায়ক",
      "chat.subtitle": "প্রোগ্রাম, ভর্তি, টিউশন ও যোগাযোগ",
      "chat.placeholder": "এমসিটি সম্পর্কে প্রশ্ন করুন...",
      "chat.welcome": "স্বাগতম! এমসিটি প্রোগ্রাম, ভর্তি, টিউশন ফি, বৃত্তি বা যোগাযোগ সম্পর্কে জিজ্ঞাসা করুন।",
      "chat.q1": "প্রোগ্রাম",
      "chat.q2": "ভর্তি",
      "chat.q3": "টিউশন ফি",
      "chat.q4": "বৃত্তি",
      "chat.q5": "যোগাযোগ"
    }
  };

  function getLang() {
    return localStorage.getItem("mct-diu-lang") === "bn" ? "bn" : "en";
  }

  function formatNum(n, lang) {
    const l = lang || getLang();
    return l === "bn" ? String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : String(n);
  }

  function t(key, lang) {
    const l = lang || getLang();
    return (TRANSLATIONS[l] && TRANSLATIONS[l][key]) || TRANSLATIONS.en[key] || key;
  }

  function applyLanguage(lang) {
    const next = lang === "bn" ? "bn" : "en";
    localStorage.setItem("mct-diu-lang", next);
    document.documentElement.lang = next;

    const titleKey = next === "bn" ? "data-title-bn" : "data-title-en";
    const pageTitle = document.body.getAttribute(titleKey);
    if (pageTitle) document.title = pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"), next);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"), next));
    });

    const toggleLabel = document.getElementById("lang-toggle-label");
    if (toggleLabel) toggleLabel.textContent = next === "bn" ? "EN" : "বাংলা";

    window.dispatchEvent(new CustomEvent("mct:langchange", { detail: { lang: next } }));
  }

  window.MCT_I18N = { getLang, t, formatNum, applyLanguage };
})();
