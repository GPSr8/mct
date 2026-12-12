/* ==========================================================================
   MCT Department Redesign — Bilingual Content Data (data/content.js)
   Every item includes both English (_en) and Bangla (_bn) versions.
   TODO comments mark placeholder details to replace with live department data.
   ========================================================================== */

window.MCT_CONTENT = {
  // TODO: Verify exact annual department figures with MCT Academic Office
  stats: [
    { value: 850, suffix: "+", label_en: "Active Students", label_bn: "বর্তমান শিক্ষার্থী" },
    { value: 25, suffix: "+", label_en: "Faculty & Mentors", label_bn: "শিক্ষক ও মেন্টর" },
    { value: 60, suffix: "%+", label_en: "Students with Waivers", label_bn: "বৃত্তিপ্রাপ্ত শিক্ষার্থী" },
    { value: 6, suffix: "", label_en: "Creative Tech Studios", label_bn: "ক্রিয়েটিভ টেক স্টুডিও" }
  ],

  // Six Core Program Tracks (Home & Academics)
  programs: [
    {
      icon: "fa-solid fa-cube",
      title_en: "3D Animation",
      title_bn: "থ্রিডি অ্যানিমেশন",
      desc_en: "Character modeling, rigging, shading, and story-driven 3D animation pipelines.",
      desc_bn: "ক্যারেক্টার মডেলিং, রিগিং, শেডিং এবং গল্পনির্ভর থ্রিডি অ্যানিমেশন পাইপলাইন।"
    },
    {
      icon: "fa-solid fa-wand-magic-sparkles",
      title_en: "VFX",
      title_bn: "ভিএফএক্স (ভিজ্যুয়াল ইফেক্টস)",
      desc_en: "Compositing, rotoscoping, match-moving, green-screen chroma, and particle simulations.",
      desc_bn: "কম্পোজিটিং, রোটোস্কোপিং, গ্রিন-স্ক্রিন ক্রোমা এবং পার্টিকেল সিমুলেশন।"
    },
    {
      icon: "fa-solid fa-vr-cardboard",
      title_en: "AR/VR",
      title_bn: "এআর/ভিআর",
      desc_en: "Immersive virtual worlds, spatial interfaces, and interactive augmented reality apps.",
      desc_bn: "ইমারসিভ ভার্চুয়াল জগৎ, স্পেশাল ইন্টারফেস এবং ইন্টারেক্টিভ এআর অ্যাপ্লিকেশন।"
    },
    {
      icon: "fa-solid fa-film",
      title_en: "Video Editing",
      title_bn: "ভিডিও এডিটিং",
      desc_en: "Narrative pacing, color grading, sound design, and broadcast-ready post-production.",
      desc_bn: "ন্যারেটিভ পেসিং, কালার গ্রেডিং, সাউন্ড ডিজাইন এবং পোস্ট-প্রোডাকশন।"
    },
    {
      icon: "fa-solid fa-gamepad",
      title_en: "Game Development",
      title_bn: "গেম ডেভেলপমেন্ট",
      desc_en: "Level design, real-time game engines, interactive mechanics, and playable prototypes.",
      desc_bn: "লেভেল ডিজাইন, রিয়েল-টাইম গেম ইঞ্জিন এবং খেলার উপযোগী গেম প্রোটোটাইপ।"
    },
    {
      icon: "fa-solid fa-pen-ruler",
      title_en: "UI/UX",
      title_bn: "ইউআই/ইউএক্স ডিজাইন",
      desc_en: "User research, accessible design systems, wireframing, and modern web/app interfaces.",
      desc_bn: "ইউজার রিসার্চ, অ্যাক্সেসিবল ডিজাইন সিস্টেম এবং আধুনিক ওয়েব ও অ্যাপ ইন্টারফেস।"
    }
  ],

  // TODO: Replace sample news items with live MCT announcements
  news: [
    {
      id: "n1",
      category: "Achievement",
      category_bn: "অর্জন",
      date_en: "Dec 04, 2026",
      date_bn: "০৪ ডিসেম্বর, ২০২৬",
      image: "assets/images/studio-3d.webp",
      title_en: "MCT Students Win Best 3D Short Film at National Youth Fest",
      title_bn: "জাতীয় যুব উৎসবে এমসিটি শিক্ষার্থীদের সেরা থ্রিডি শর্ট ফিল্ম পুরস্কার",
      summary_en: "A senior student team earned first prize for their stylized 3D animation crafted in the MCT Animation Studio.",
      summary_bn: "এমসিটি অ্যানিমেশন স্টুডিওতে নির্মিত থ্রিডি শর্ট ফিল্মের জন্য চূড়ান্ত বর্ষের দল প্রথম পুরস্কার অর্জন করেছে।"
    },
    {
      id: "n2",
      category: "Research",
      category_bn: "গবেষণা",
      date_en: "Nov 22, 2026",
      date_bn: "২২ নভেম্বর, ২০২৬",
      image: "assets/images/studio-vr.webp",
      title_en: "AR/VR Heritage Walkthrough Showcased at Daffodil Smart City",
      title_bn: "ড্যাফোডিল স্মার্ট সিটিতে এআর/ভিআর ঐতিহ্য প্রজেক্ট প্রদর্শিত",
      summary_en: "Faculty and undergraduates built a walkable VR museum preserving historic Bangladeshi terracotta art.",
      summary_bn: "শিক্ষক ও শিক্ষার্থীরা বাংলাদেশের ঐতিহাসিক টেরাকোটা শিল্প নিয়ে একটি ভার্চুয়াল জাদুঘর তৈরি করেছেন।"
    },
    {
      id: "n3",
      category: "Academics",
      category_bn: "একাডেমিক",
      date_en: "Nov 10, 2026",
      date_bn: "১০ নভেম্বর, ২০২৬",
      image: "assets/images/studio-video.webp",
      title_en: "Upgraded Color Grading & Audio Mixing Suite Open for Students",
      title_bn: "শিক্ষার্থীদের জন্য আধুনিক কালার গ্রেডিং ও অডিও মিক্সিং স্যুট চালু",
      summary_en: "New 4K calibrated monitors and studio microphones are now available for film and post-production labs.",
      summary_bn: "চলচ্চিত্র ও পোস্ট-প্রোডাকশন ল্যাবের জন্য নতুন ৪কে মনিটর ও স্টুডিও মাইক্রোফোন যুক্ত হয়েছে।"
    },
    {
      id: "n4",
      category: "Admission",
      category_bn: "ভর্তি",
      date_en: "Oct 28, 2026",
      date_bn: "২৮ অক্টোবর, ২০২৬",
      image: "assets/images/campus-diu.webp",
      title_en: "Spring Intake Open with Up to 100% Merit Tuition Waivers",
      title_bn: "সর্বোচ্চ ১০০% মেধাবৃত্তিসহ স্প্রিং সেমিস্টারে ভর্তি শুরু",
      summary_en: "Prospective BSc in MCT applicants can visit Daffodil Smart City for guided studio tours and advising.",
      summary_bn: "বিএসসি ইন এমসিটিতে ভর্তিচ্ছু শিক্ষার্থীরা ড্যাফোডিল স্মার্ট সিটিতে স্টুডিও ঘুরে দেখার সুযোগ পাচ্ছেন।"
    }
  ],

  // TODO: Replace sample events with official MCT semester calendar
  events: [
    {
      id: "e1",
      category: "Workshop",
      category_bn: "কর্মশালা",
      date_en: "Jan 18, 2027",
      date_bn: "১৮ জানুয়ারি, ২০২৭",
      venue_en: "MCT Animation Lab, AB4",
      venue_bn: "এমসিটি অ্যানিমেশন ল্যাব, এবি-৪",
      image: "assets/images/studio-3d.webp",
      title_en: "Blender 3D & VFX Compositing Hands-On Workshop",
      title_bn: "ব্লেন্ডার থ্রিডি ও ভিএফএক্স কম্পোজিটিং হাতে-কলমে কর্মশালা",
      summary_en: "Learn real-time lighting, camera tracking, and clean VFX compositing with studio alumni.",
      summary_bn: "অ্যালামনাই মেন্টরদের সাথে রিয়েল-টাইম লাইটিং, ক্যামেরা ট্র্যাকিং ও ভিএফএক্স কম্পোজিটিং শিখুন।"
    },
    {
      id: "e2",
      category: "Seminar",
      category_bn: "সেমিনার",
      date_en: "Feb 04, 2027",
      date_bn: "০৪ ফেব্রুয়ারি, ২০২৭",
      venue_en: "International Conference Hall, DIU",
      venue_bn: "আন্তর্জাতিক সম্মেলন কক্ষ, ডিআইইউ",
      image: "assets/images/event-hall.webp",
      title_en: "Careers in UI/UX & Interactive Media Design",
      title_bn: "ইউআই/ইউএক্স এবং ইন্টারেক্টিভ মিডিয়া ডিজাইনে ক্যারিয়ার",
      summary_en: "Product designers share portfolio advice, accessibility practices, and remote career pathways.",
      summary_bn: "প্রোডাক্ট ডিজাইনারদের কাছ থেকে পোর্টফোলিও প্রস্তুতি ও ক্যারিয়ারের দিকনির্দেশনা।"
    },
    {
      id: "e3",
      category: "Competition",
      category_bn: "প্রতিযোগিতা",
      date_en: "Feb 22, 2027",
      date_bn: "২২ ফেব্রুয়ারি, ২০২৭",
      venue_en: "Knowledge Tower Atrium",
      venue_bn: "নলেজ টাওয়ার অ্যাট্রিয়াম",
      image: "assets/images/studio-vr.webp",
      title_en: "48-Hour MCT Game Jam & XR Showcase",
      title_bn: "৪৮ ঘণ্টার এমসিটি গেম জ্যাম ও এক্সআর শোকেস",
      summary_en: "Student teams design, code, and pitch playable games and VR demos over one weekend.",
      summary_bn: "শিক্ষার্থী দলগুলো ৪৮ ঘণ্টায় খেলার উপযোগী গেম ও ভিআর ডেমো তৈরি করে উপস্থাপন করবে।"
    },
    {
      id: "e4",
      category: "Exhibition",
      category_bn: "প্রদর্শনী",
      date_en: "Mar 10, 2027",
      date_bn: "১০ মার্চ, ২০২৭",
      venue_en: "DIU Smart City Auditorium",
      venue_bn: "ডিআইইউ স্মার্ট সিটি অডিটোরিয়াম",
      image: "assets/images/studio-video.webp",
      title_en: "Annual MCT Short Film & Showreel Screening",
      title_bn: "বার্ষিক এমসিটি স্বল্পদৈর্ঘ্য চলচ্চিত্র ও শোরিল প্রদর্শনী",
      summary_en: "Public screening of capstone short films, motion graphics reels, and documentary projects.",
      summary_bn: "ক্যাপস্টোন স্বল্পদৈর্ঘ্য চলচ্চিত্র, মোশন গ্রাফিক্স রিল এবং প্রামাণ্যচিত্রের উন্মুক্ত প্রদর্শনী।"
    }
  ],

  // TODO: Replace placeholder faculty names/emails with official MCT faculty directory
  faculty: [
    {
      initials: "MH",
      name_en: "Dr. Mahmudul Hasan (TODO)",
      name_bn: "ড. মাহমুদুল হাসান (নমুনা)",
      role_en: "Associate Professor & Head of Department",
      role_bn: "সহযোগী অধ্যাপক ও বিভাগীয় প্রধান",
      expertise_en: "Computer Graphics, 3D Animation Pipelines",
      expertise_bn: "কম্পিউটার গ্রাফিক্স, থ্রিডি অ্যানিমেশন পাইপলাইন",
      email: "head.mct@diu.edu.bd"
    },
    {
      initials: "FS",
      name_en: "Prof. Farhana Sultana (TODO)",
      name_bn: "অধ্যাপক ফারহানা সুলতানা (নমুনা)",
      role_en: "Professor",
      role_bn: "অধ্যাপক",
      expertise_en: "Film Studies, Documentary & Video Editing",
      expertise_bn: "চলচ্চিত্র অধ্যয়ন, প্রামাণ্যচিত্র ও ভিডিও এডিটিং",
      email: "farhana.mct@diu.edu.bd"
    },
    {
      initials: "TR",
      name_en: "Tanvir Rahman (TODO)",
      name_bn: "তানভীর রহমান (নমুনা)",
      role_en: "Assistant Professor",
      role_bn: "সহকারী অধ্যাপক",
      expertise_en: "UI/UX Design, Web Accessibility, Frontend",
      expertise_bn: "ইউআই/ইউএক্স ডিজাইন, ওয়েব অ্যাক্সেসিবিলিটি, ফ্রন্টএন্ড",
      email: "tanvir.mct@diu.edu.bd"
    },
    {
      initials: "NK",
      name_en: "Nusrat Karim (TODO)",
      name_bn: "নুসরাত করিম (নমুনা)",
      role_en: "Assistant Professor",
      role_bn: "সহকারী অধ্যাপক",
      expertise_en: "VFX Compositing, Motion Graphics, Rigging",
      expertise_bn: "ভিএফএক্স কম্পোজিটিং, মোশন গ্রাফিক্স, রিগিং",
      email: "nusrat.mct@diu.edu.bd"
    },
    {
      initials: "AI",
      name_en: "Ariful Islam (TODO)",
      name_bn: "আরিফুল ইসলাম (নমুনা)",
      role_en: "Senior Lecturer",
      role_bn: "সিনিয়র প্রভাষক",
      expertise_en: "Game Development, Unity, AR/VR Systems",
      expertise_bn: "গেম ডেভেলপমেন্ট, ইউনিটি, এআর/ভিআর সিস্টেম",
      email: "ariful.mct@diu.edu.bd"
    },
    {
      initials: "SA",
      name_en: "Sadia Afrin (TODO)",
      name_bn: "সাদিয়া আফরিন (নমুনা)",
      role_en: "Lecturer",
      role_bn: "প্রভাষক",
      expertise_en: "Visual Design, Typography, Brand Identity",
      expertise_bn: "ভিজ্যুয়াল ডিজাইন, টাইপোগ্রাফি, ব্র্যান্ড আইডেন্টিটি",
      email: "sadia.mct@diu.edu.bd"
    }
  ],

  // Grouped Resource Link Cards (Resources Page)
  resources: [
    {
      group_en: "Academic Essentials",
      group_bn: "একাডেমিক রিসোর্স",
      icon: "fa-solid fa-book-open",
      links: [
        { label_en: "DIU Admission Portal", label_bn: "ডিআইইউ ভর্তি পোর্টাল", url: "https://admission.daffodilvarsity.edu.bd/" },
        { label_en: "BSc in MCT Syllabus (TODO: PDF Link)", label_bn: "বিএসসি ইন এমসিটি সিলেবাস (নমুনা)", url: "academics.html" },
        { label_en: "Tuition Fees & Waiver Calculator", label_bn: "টিউশন ফি ও ওয়েভার তথ্য", url: "https://daffodilvarsity.edu.bd/tuition-fees" }
      ]
    },
    {
      group_en: "Digital Learning Portals",
      group_bn: "ডিজিটাল লার্নিং পোর্টাল",
      icon: "fa-solid fa-laptop-code",
      links: [
        { label_en: "DIU Student Portal", label_bn: "ডিআইইউ স্টুডেন্ট পোর্টাল", url: "https://studentportal.diu.edu.bd/" },
        { label_en: "Blended Learning Center (e-Learn)", label_bn: "ব্লেন্ডেড লার্নিং সেন্টার (ই-লার্ন)", url: "https://elearn.daffodilvarsity.edu.bd/" },
        { label_en: "DIU Central Library", label_bn: "ডিআইইউ কেন্দ্রীয় গ্রন্থাগার", url: "https://library.daffodilvarsity.edu.bd/" }
      ]
    },
    {
      group_en: "Creative Tools & Studios",
      group_bn: "সফটওয়্যার ও স্টুডিও গাইড",
      icon: "fa-solid fa-clapperboard",
      links: [
        { label_en: "Blender 3D (Open Source)", label_bn: "ব্লেন্ডার থ্রিডি (ওপেন সোর্স)", url: "https://www.blender.org/" },
        { label_en: "Unreal / Unity Game Docs", label_bn: "গেম ইঞ্জিন ডকুমেন্টেশন", url: "https://unity.com/" },
        { label_en: "Lab Booking & Gear Policy (TODO)", label_bn: "ল্যাব বুকিং ও সরঞ্জাম নীতিমালা", url: "contact.html" }
      ]
    }
  ]
};
