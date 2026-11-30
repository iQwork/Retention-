const IMG_DENTURE = "/src/assets/images/real_complete_denture_clinical_1795959327399.jpg";
const IMG_INTAGLIO = "/src/assets/images/photo_denture_intaglio_1795960135463.jpg";
const IMG_PPS_CAST = "/src/assets/images/photo_pps_stone_cast_1795960135870.jpg";
const IMG_PALATE = "/src/assets/images/photo_intraoral_palate_1795960134703.jpg";
const IMG_ADHESIVE = "/src/assets/images/photo_adhesive_cream_denture_1795960136629.jpg";
const IMG_MOUTH_SULCUS = "/src/assets/images/photo_edentulous_mouth_sulcus_1795960136463.jpg";

export const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-surfaces-buccinator",
    imageUrl: IMG_DENTURE,
    supportsXray: false,
    imageAlt: "صورة مختبرية حقيقية لطقمين كاملين علوي وسفلي بأكريليك وردي على القوالب توضح السطح الإطباقي والمصقول",
    hudTitleAr: "أسطح الطقم الثلاثة وقبضة عضلة الخد (Craddock)",
    hudBadgeEn: "Denture Surfaces & Buccinator",
    interactiveParam: {
      labelAr: "قوة انقباض عضلة الـ Buccinator وزاوية الجناح الخدي",
      minLabel: "حافة مسطحة 0%",
      maxLabel: "انحدار مثالي 100%",
      defaultVal: 78,
      formatReadout: (val) => {
        if (val >= 65) return { text: `انقباض ${val}% · تثبيت مثالي للعلوي والسفلي`, tone: "ok" };
        if (val >= 35) return { text: `انقباض ${val}% · تثبيت عضلي متوسط`, tone: "warn" };
        return { text: `انقباض ${val}% · ميلان خاطئ يزيح الطقم`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.56 },
      p1: { x: 0.48, y: 0.30 },
      handleLabel: "اسحب لقياس قبض الخد على الحافة"
    },
    targets: [
      {
        id: "t1-occlusal",
        posPct: { x: 54, y: 52 },
        titleEn: "Occlusal Surface",
        labelAr: "السطح الإطباقي",
        descIq: "الجزء من سطح الطقم اللي يتلامس أو يقترب من التلامس ويا أسنان الطقم المقابل لتوزيع قوى المضغ.",
        syncKeywords: ["Occlusal surface", "opposing denture"],
        color: "#38BDF8"
      },
      {
        id: "t1-polished-upper",
        posPct: { x: 48, y: 26 },
        titleEn: "Upper Buccal Flange (Up & Out)",
        labelAr: "الجناح الخدي العلوي (Up & Out)",
        descIq: "سطح مصقول ينحدر للأعلى وللخارج من الأسنان حتى تدفعه عضلة الخد للأعلى وتثبته بمقعده.",
        syncKeywords: ["Polished surface", "Up & out"],
        color: "#2DD4BF"
      },
      {
        id: "t1-polished-lower",
        posPct: { x: 46, y: 74 },
        titleEn: "Lower Buccal Flange (Down & Out)",
        labelAr: "الجناح الخدي السفلي (Down & Out)",
        descIq: "ينحدر للأسفل وللخارج من مستوى الإطباق حتى تقلص الـ buccinator يكبسه ليجوة على العظم.",
        syncKeywords: ["down & out", "gripping action"],
        color: "#A78BFA"
      },
      {
        id: "t1-buccinator",
        posPct: { x: 25, y: 58 },
        titleEn: "Buccinator Muscle (Craddock)",
        labelAr: "قبضة عضلة الخد المبوقة (Craddock)",
        descIq: "وصف العالم كرادوك قبضتها على الحافة الخدية واللي تحول حركة الخد إلى قوة مثبتة بدل الطرد.",
        syncKeywords: ["Craddock", "buccinators muscle"],
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-buccinator-grip",
        labelAr: "قبضة الـ Buccinator المثبتة",
        badgeEn: "Buccinator Gripping Action",
        duration: 8,
        focus: { cx: 0.48, cy: 0.50, scale: 1.04 },
        highlightTargetId: "t1-buccinator",
        defaultParam: 82,
        seeIq: "شوف انحدار الجناح الخدي الوردي بالعلوي للأعلى وللخارج وبالسفلي للأسفل وللخارج.",
        whyIq: "بهذا الميلان تقلص عضلة الـ buccinator يضغط الطقمين على قواعدهم العظمية بدل ما يطردهم.",
        tipIq: "سؤال متكرر: العالم <mark class=\"hl-exam\">Craddock</mark> وصف الـ gripping action للـ buccinator على الطقم السفلي.",
        tipEn: "Craddock: Upper flange Up & Out + Lower flange Down & Out seats both dentures."
      },
      {
        id: "sc-polished-harmony",
        labelAr: "تناغم السطح المصقول والإطباقي",
        badgeEn: "Polished & Occlusal Harmony",
        duration: 8,
        focus: { cx: 0.52, cy: 0.52, scale: 1.28 },
        highlightTargetId: "t1-occlusal",
        defaultParam: 68,
        seeIq: "تلامس الأسنان العلوية والسفلية بمستوى الإطباق وسط تناغم السطح المصقول اللامع ويا الخد.",
        whyIq: "تصميم السطح المصقول لازم يطاوع حركة الخد واللسان حتى ما يصير أي دفع جانبي يفلت الطقم.",
        tipIq: "السطح المصقول يشمل أسطح الأسنان الـ <mark class=\"hl-class\">labial و buccal و lingual</mark> إضافة لقاعدة الطقم.",
        tipEn: "Proper polished contour must stay in harmony with tongue and cheeks."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const forceCol = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const cheek = toPx(0.24, 0.56);
      const upF = toPx(0.47, 0.27);
      const loF = toPx(0.45, 0.74);
      h2.drawFlowTrack(ctx, [cheek, upF, toPx(0.47, 0.14)], t, forceCol, { width: 2.6, showTip: true, pulseCount: 2 });
      h2.drawFlowTrack(ctx, [cheek, loF, toPx(0.45, 0.85)], t, forceCol, { width: 2.6, showTip: true, pulseCount: 2 });
      h2.drawFixedGuide(ctx, toPx(0.28, 0.52), toPx(0.78, 0.52), st.labelsVisible ? "Occlusal Plane" : "", "#38BDF8", true);
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, upF.x + 48, upF.y - 18, "Up & Out", "#2DD4BF");
        h2.drawCanvasPill(ctx, loF.x + 48, loF.y + 18, "Down & Out", "#A78BFA");
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-impression-surface",
    imageUrl: IMG_INTAGLIO,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية للسطح الطبعي الداخلي وحواف الطقم الكامل بيد الطبيب",
    hudTitleAr: "السطح الطبعي والغلق اللساني باللسان والرامس",
    hudBadgeEn: "Impression Surface & Borders",
    interactiveParam: {
      labelAr: "انطباق الحواف وإحكام الغلق المحيطي اللساني",
      minLabel: "جناح عمودي 0%",
      maxLabel: "ميلان مثالي للوسط 100%",
      defaultVal: 84,
      formatReadout: (val) => {
        if (val >= 65) return { text: `إحكام ${val}% · اللسان يكمل الـ Border Seal`, tone: "ok" };
        if (val >= 35) return { text: `إحكام ${val}% · تماس جزئي للسان`, tone: "warn" };
        return { text: `إحكام ${val}% · تسرب هواء من الحافة اللسانية`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.38, y: 0.56 },
      p1: { x: 0.64, y: 0.44 },
      handleLabel: "اسحب لمتابعة حافة السطح الطبعي للخلف"
    },
    targets: [
      {
        id: "t2-imp",
        posPct: { x: 51, y: 55 },
        titleEn: "Impression Surface (Intaglio)",
        labelAr: "السطح الطبعي الداخلي",
        descIq: "الجزء الملامس للأنسجة واللي ياخذ تفاصيله من الطبعة ويشمل الحواف ويمتد للسطح المصقول.",
        syncKeywords: ["Impression surface", "determined by the impression"],
        color: "#38BDF8"
      },
      {
        id: "t2-lingual-slope",
        posPct: { x: 47, y: 30 },
        titleEn: "Peripheral Border & Lingual Seal",
        labelAr: "حافة الطقم وإحكام الـ Border Seal",
        descIq: "الأسطح اللسانية للأجنحة اللسانية تميل نحو مركز الفم حتى يرتاح اللسان عليها ويكمل الغلق.",
        syncKeywords: ["center of the mouth", "fit against them"],
        color: "#2DD4BF"
      },
      {
        id: "t2-ramus-turn",
        posPct: { x: 66, y: 46 },
        titleEn: "Posterior Turn Toward Ramus",
        labelAr: "التفاف الخلف نحو الـ Ramus",
        descIq: "بالجزء الخلفي يلف الجناح اللساني جانبياً نحو عظم الرامس حتى يسد النهاية الخلفية للسفلي.",
        syncKeywords: ["laterally", "ramus"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-tongue-seal",
        labelAr: "تفاصيل السطح الطبعي والحدود",
        badgeEn: "Impression Intaglio & Border Seal",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.15 },
        highlightTargetId: "t2-imp",
        defaultParam: 85,
        seeIq: "السطح الداخلي المقعر للطقم المملوء بانطباعات اللثة وحوافه المستديرة الملساء الممتدة للسطح المصقول.",
        whyIq: "هذا السطح ياخذ شكله من الطبعة وميلان السطح اللساني نحو مركز الفم يخلي اللسان يكمل الغلق المحيطي.",
        tipIq: "السطح اللساني ينحدر نحو <mark class=\"hl-func\">center of the mouth</mark> حتى يكعد عليه اللسان.",
        tipEn: "Lingual flange slopes toward mouth center so tongue perfects lingual border seal."
      },
      {
        id: "sc-posterior-ramus",
        labelAr: "الالتفاف الخلفي نحو الرامس",
        badgeEn: "Posterior Turn Toward Ramus",
        duration: 8,
        focus: { cx: 0.62, cy: 0.48, scale: 1.38 },
        highlightTargetId: "t2-ramus-turn",
        defaultParam: 72,
        seeIq: "امتداد الحافة للخلف تلتف جانبياً لتحكم النهاية الخلفية وتمنع تسرب الهواء تحت القاعدة.",
        whyIq: "الالتفاف الجانبي بالخلف يضمن استمرار الغلق المحيطي بالنهاية الخلفية للطقم السفلي.",
        tipIq: "احفظها نصاً: <mark class=\"hl-exam\">Lingual flanges turn laterally in posterior part toward ramus</mark>.",
        tipEn: "Posterior lingual flange turns laterally toward ramus to seal rear border."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const center = toPx(0.51, 0.55);
      const borderTop = toPx(0.47, 0.30);
      const ramus = toPx(0.66, 0.46);
      h2.drawFlowTrack(ctx, [center, borderTop, ramus], t, col, { width: 2.8, showTip: true, pulseCount: 2 });
      h2.drawShockRings(ctx, ramus.x, ramus.y, t, 20, "#A78BFA");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, ramus.x, ramus.y - 26, "Border -> Ramus Seal", "#A78BFA");
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-ridge-forms",
    imageUrl: IMG_PPS_CAST,
    supportsXray: false,
    imageAlt: "صورة مختبرية حقيقية لقالب جبسي أصفر لفك أدرد توضح الحافة السنخية والمناطق الخلفية",
    hudTitleAr: "أشكال الحافة السنخية الخمسة وتدبيرها السريري",
    hudBadgeEn: "5 Alveolar Ridge Forms",
    interactiveParam: {
      labelAr: "درجة ملاءمة الحافة العظمية وتمديد الطبعة",
      minLabel: "مترهل أو حاد 0%",
      maxLabel: "تحضير مثالي 100%",
      defaultVal: 72,
      formatReadout: (val) => {
        if (val >= 65) return { text: `كفاءة ${val}% · مسار طبعة وتصميم آمن`, tone: "ok" };
        if (val >= 35) return { text: `كفاءة ${val}% · يتطلب relief أو block out`, tone: "warn" };
        return { text: `كفاءة ${val}% · خطورة جرح اللثة أو سقوط الطقم`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.44 },
      p1: { x: 0.66, y: 0.44 },
      handleLabel: "اسحب لفحص قمة الحافة والمنطقة الغائرة"
    },
    targets: [
      {
        id: "r-high",
        posPct: { x: 50, y: 27 },
        titleEn: "1. High & Flat Well-Formed Crest",
        labelAr: "1- حافة عالية ومشكّلة زين",
        descIq: "تظهر بعد القلع الحديث ومتشكلة زين بس مشكلتها الوحيدة قلة المساحة الكافية لصف الأسنان.",
        syncKeywords: ["High and flat crest", "no space for setting"],
        color: "#38BDF8"
      },
      {
        id: "r-flat",
        posPct: { x: 40, y: 48 },
        titleEn: "2. Flat Resorbed Ridge",
        labelAr: "2- حافة مسطحة متآكلة",
        descIq: "صعبة وما بيها ثبات فنحاول بالطبعة نمدد الحافة لأبعد من منطقة الـ mylohyoid لكسب الثبات.",
        syncKeywords: ["Flat one", "beyond mylohoid"],
        color: "#2DD4BF"
      },
      {
        id: "r-undercut",
        posPct: { x: 32, y: 61 },
        titleEn: "3. Bilateral Tuberosity Undercut",
        labelAr: "3- تجويف غائر بالحدبة الخلفية",
        descIq: "أكثر شي بالـ bilateral maxillary tuberosity نسوي جراحة بجهة و block out بالثانية ونغير مسار الإدخال.",
        syncKeywords: ["bilateral maxillary tuberosity", "block out"],
        color: "#FBBF24"
      },
      {
        id: "r-knife",
        posPct: { x: 64, y: 40 },
        titleEn: "4 & 5. Knife-Edge & Flabby Ridge",
        labelAr: "4 و 5- الحافة الحادة والرخوة المترهلة",
        descIq: "الحادة كالسكين تسبب جروح وألم فتحتاج relief والرخوة المتحركة تحتاج تعديل الطبعة أو جراحة.",
        syncKeywords: ["Knife ridge", "lacerations", "Flabby ridge"],
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-ridge-overview",
        labelAr: "تشريح الحافة السنخية عالقالب",
        badgeEn: "Alveolar Ridge Crest & Extension",
        duration: 8,
        focus: { cx: 0.50, cy: 0.48, scale: 1.24 },
        highlightTargetId: "r-flat",
        defaultParam: 75,
        seeIq: "القالب الجبسي الحقيقي للفك الأدرد يبين قمة الحافة الأمامية والخلفية ومناطق الارتكاز الحاملة للطقم.",
        whyIq: "العوامل التشريحية تقرر نوع الطبعة والتصميم وأكثر شي تأثر على الطقم السفلي لأن مساحته أصغر.",
        tipIq: "الـ <mark class=\"hl-func\">Flat ridge</mark> نمددها beyond mylohyoid والـ <mark class=\"hl-warn\">Knife ridge</mark> نسويلها relief.",
        tipEn: "Anatomical factors mainly affect lower denture: Flat->beyond mylohyoid | Knife->relief."
      },
      {
        id: "sc-ridge-undercut-knife",
        labelAr: "منطقة الـ Tuberosity والـ Knife-Edge",
        badgeEn: "Undercut & Knife-Edge Management",
        duration: 8,
        focus: { cx: 0.44, cy: 0.56, scale: 1.48 },
        highlightTargetId: "r-undercut",
        defaultParam: 42,
        seeIq: "منطقة الحدبة الفكية الخلفية على القالب توضح محل نشوء التجويف الغائر اللي يعارض مسار الإدخال.",
        whyIq: "الـ knife ridge تجرح اللثة بدون relief والـ bilateral tuberosity يعيق الإدخال بدون جراحة جهة.",
        tipIq: "ثنائي الـ tuberosity: <mark class=\"hl-exam\">جراحة بجهة وحدة و block out بالثانية</mark> مع تغيير مسار الإدخال.",
        tipEn: "Bilateral maxillary tuberosity: surgery on 1 side + block out other + change insertion path."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const crest = toPx(0.50, 0.27);
      const flatL = toPx(0.35, 0.46);
      const tub = toPx(0.32, 0.61);
      const knife = toPx(0.64, 0.40);
      h2.drawFlowTrack(ctx, [crest, flatL, tub], t, "#2DD4BF", { width: 2.5, showTip: true });
      h2.drawShockRings(ctx, knife.x, knife.y, t, 18, "#F87171");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, tub.x - 16, tub.y - 26, "1 Side Surgery + Block Out", "#FBBF24");
        h2.drawCanvasPill(ctx, knife.x + 12, knife.y - 24, "Relief Zone", "#F87171");
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-vault-forms",
    imageUrl: IMG_PALATE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية داخل الفم توضح شكل قبة سقف الحلق والجدران الجانبية للأنسجة",
    hudTitleAr: "أشكال سقف الحلق الثلاثة (U vs V vs Flat)",
    hudBadgeEn: "Palatal Vault Forms",
    interactiveParam: {
      labelAr: "عمق وتوازن قبة سقف الحلق",
      minLabel: "مسطح Flat 0%",
      maxLabel: "قبة U مثالية 100%",
      defaultVal: 86,
      formatReadout: (val) => {
        if (val >= 65) return { text: `عمق ${val}% · U-shaped ثبات واستقرار ممتاز`, tone: "ok" };
        if (val >= 35) return { text: `عمق ${val}% · V-shaped ثبات بدون استقرار`, tone: "warn" };
        return { text: `عمق ${val}% · Flat لا ثبات ولا استقرار`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.56 },
      p1: { x: 0.72, y: 0.56 },
      handleLabel: "اسحب لقياس تقوّس وعمق قبة الحنك"
    },
    targets: [
      {
        id: "v-u",
        posPct: { x: 50, y: 56 },
        titleEn: "U-Shaped Palatal Vault",
        labelAr: "قبة U-Shaped (المثالية)",
        descIq: "جدرانها عمودية متوازية وقمتها مدورة فتوفر أعلى ثبات وأعلى استقرار بوقت واحد.",
        syncKeywords: ["U shaped", "good in retention and stability"],
        color: "#2DD4BF"
      },
      {
        id: "v-v",
        posPct: { x: 50, y: 38 },
        titleEn: "V-Shaped Palatal Vault",
        labelAr: "قبة V-Shaped المدببة",
        descIq: "توفر ثبات أولي بس تفتقد للاستقرار وأي ضغط إطباقي يكسر الغلق ويزحلق الطقم.",
        syncKeywords: ["V shaped", "break the seal"],
        color: "#FBBF24"
      },
      {
        id: "v-flat",
        posPct: { x: 50, y: 74 },
        titleEn: "Flat-Shaped Palatal Vault",
        labelAr: "قبة Flat المسطحة",
        descIq: "ما بيها عمق كافي يقاوم القوى الجانبية أو الساحبة فتنعدم بيها صفتا الثبات والاستقرار.",
        syncKeywords: ["flat shaped", "no retention and stability"],
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-vault-u-vs-v",
        labelAr: "جدران قبة الـ U مقابل الـ V",
        badgeEn: "U vs V vs Flat Vaults",
        duration: 8,
        focus: { cx: 0.50, cy: 0.54, scale: 1.16 },
        highlightTargetId: "v-u",
        defaultParam: 86,
        seeIq: "سقف الحلق الحي داخل الفم يبين جدران القبة الملساء بالوسط وعمقها اللازم لمقاومة الحركة.",
        whyIq: "الأسطح المائلة بالـ V ما تمنع التزحلق وأي ضغط غير متوازن يفلت الـ border seal فوراً.",
        tipIq: "امتحان مضمون: الـ <mark class=\"hl-exam\">V-shaped</mark> بيه retention بس بدون stability وأي ضغط يكسر الـ seal.",
        tipEn: "U = Retention + Stability | V = Retention only (no stability) | Flat = Neither."
      },
      {
        id: "sc-vault-flat-fail",
        labelAr: "كسر الغلق في الـ V و Flat",
        badgeEn: "Seal Break in V & Flat",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.32 },
        highlightTargetId: "v-flat",
        defaultParam: 26,
        seeIq: "المنطقة الضحلة بالخلف أو الحادة بالأعلى توضح ضعف مقاومة التزحلق لما تنعدم الجدران المتوازية.",
        whyIq: "كل ما قل عمق القبة والجدران العمودية كل ما ضعفت مقاومة القوى الأفقية والعمودية.",
        tipIq: "الـ <mark class=\"hl-warn\">Flat-shaped</mark>: ماكو عمق كافي فـ no retention and no stability.",
        tipEn: "Flat palatal vault lacks depth resulting in loss of both retention and stability."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.65 ? "#2DD4BF" : f >= 0.35 ? "#FBBF24" : "#F87171";
      const leftWall = toPx(0.32, 0.54);
      const midDome = toPx(0.50, 0.58);
      const rightWall = toPx(0.68, 0.54);
      h2.drawFlowTrack(ctx, [leftWall, midDome, rightWall], t, col, { width: 2.8, reciprocate: true });
      h2.drawShockRings(ctx, midDome.x, midDome.y, t, 22, col);
      if (st.labelsVisible) {
        const lbl = f >= 0.65 ? "U-Vault: Retention + Stability" : f >= 0.35 ? "V-Vault: No Stability" : "Flat Vault: No Depth";
        h2.drawCanvasPill(ctx, midDome.x, midDome.y - 30, lbl, col);
      }
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-arch-relationship",
    imageUrl: IMG_PPS_CAST,
    supportsXray: false,
    imageAlt: "صورة مختبرية حقيقية لقالب فكي علوي توضح استدارة القوس الأمامية ونقاط التماس الأربع",
    hudTitleAr: "أشكال القوس (المربع الأفضل) وعلاقة Class III و II",
    hudBadgeEn: "Arch Form & Relationship",
    interactiveParam: {
      labelAr: "عدد نقاط الارتكاز ومقاومة القوى الجانبية",
      minLabel: "مستدق ضعيف 0%",
      maxLabel: "قوس مربع مثالي 100%",
      defaultVal: 90,
      formatReadout: (val) => {
        if (val >= 70) return { text: `ثبات ${val}% · قوس مربع (4 نقاط تماس)`, tone: "ok" };
        if (val >= 40) return { text: `ثبات ${val}% · قوس بيضاوي (تماس متوسط)`, tone: "warn" };
        return { text: `ثبات ${val}% · قوس مستدق ضعيف أمامياً`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.33, y: 0.45 },
      p1: { x: 0.67, y: 0.45 },
      handleLabel: "اسحب لقياس عرض واستدارة القوس الفكي"
    },
    targets: [
      {
        id: "a-squared",
        posPct: { x: 35, y: 40 },
        titleEn: "Squared Arch Form (Best)",
        labelAr: "القوس المربع (الأفضل)",
        descIq: "أفضل شكل قوس لأن يوفر 4 نقاط تماس ويا الطقم ويقاوم القوى الجانبية بقوة عالية.",
        syncKeywords: ["squared", "4 point of contact", "lateral forces"],
        color: "#2DD4BF"
      },
      {
        id: "a-ovoid",
        posPct: { x: 50, y: 26 },
        titleEn: "Ovoid Arch Form",
        labelAr: "القوس البيضاوي",
        descIq: "شكل متوسط بانحناء ناعم وتكون مقاومته للحركة الجانبية أقل من المربع.",
        syncKeywords: ["ovoid", "Arch Form"],
        color: "#38BDF8"
      },
      {
        id: "a-tapered",
        posPct: { x: 66, y: 42 },
        titleEn: "Tapered Arch Form",
        labelAr: "القوس المستدق",
        descIq: "ضيق من الأمام وتقل بيه مقاومة الانزلاق الجانبي مقارنة بالقوس المربع.",
        syncKeywords: ["tapered", "lateral forces"],
        color: "#FBBF24"
      },
      {
        id: "a-class3",
        posPct: { x: 50, y: 55 },
        titleEn: "Class III Pattern & Mucosa",
        labelAr: "علاقة Class III ونوع المخاطية",
        descIq: "أغلب فاقدي الأسنان يصيرون Class III بسبب نمط الذوبان مع حركة فتح وغلق فقط ومخاطية متماسكة.",
        syncKeywords: ["class III", "Compressible", "Small interarch"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-squared-4pts",
        labelAr: "نقاط التماس الأربع بالقوس المربع",
        badgeEn: "Squared Arch (4 Contact Points)",
        duration: 8,
        focus: { cx: 0.50, cy: 0.45, scale: 1.24 },
        highlightTargetId: "a-squared",
        defaultParam: 90,
        seeIq: "زوايا القوس الأربعة على القالب الحقيقي توزع قوى العض وتصد أي إزاحة جانبية.",
        whyIq: "وجود 4 نقاط ارتكاز واضحة يكفل ثبات واستقرار أمام أي ضغط جانبي وقت المضغ.",
        tipIq: "السؤال الثابت: أفضل arch form هو <mark class=\"hl-exam\">Squared</mark> لسببين: 4 نقاط تماس ومقاومة القوى الجانبية.",
        tipEn: "Best arch: Squared -> (1) 4 points of contact (2) resists lateral forces."
      },
      {
        id: "sc-arch-relationship",
        labelAr: "نمط الذوبان وعلاقة Class III و II",
        badgeEn: "Class III vs Class II Relation",
        duration: 8,
        focus: { cx: 0.50, cy: 0.52, scale: 1.18 },
        highlightTargetId: "a-class3",
        defaultParam: 55,
        seeIq: "نمط تراجع قوس الفك العلوي يوسع الفك السفلي نسبياً فيصير أغلب المرضى بصنف ثالث Class III.",
        whyIq: "نمط ذوبان العظم يحول أغلب المرضى إلى Class III بحركة فتح وغلق فقط بلا تقدم أمامي.",
        tipIq: "الأغلبية <mark class=\"hl-cause\">Class III</mark> (فتح وغلق فقط) بينما <mark class=\"hl-warn\">Class II</mark> سيء لصغر مساحته.",
        tipEn: "Most edentulous: Class III (open/close only). Class II unfavorable (small area)."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const p1 = toPx(0.39, 0.30);
      const p2 = toPx(0.61, 0.30);
      const p3 = toPx(0.66, 0.56);
      const p4 = toPx(0.34, 0.56);
      h2.drawFlowTrack(ctx, [p1, p2, p3, p4, p1], t, "#2DD4BF", { width: 2.3 });
      [p1, p2, p3, p4].forEach((pt) => {
        ctx.save();
        ctx.fillStyle = "#FBBF24";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.50, 0.22).x, toPx(0.50, 0.22).y, "4 Contact Points (Squared)", "#2DD4BF");
      }
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-adhesion",
    imageUrl: IMG_PALATE,
    supportsXray: false,
    imageAlt: "صورة سريرية داخل الفم لغشاء سقف الحلق الرطب المبلل بطبقة اللعاب اللازمة للالتصاق",
    hudTitleAr: "الالتصاق الفيزيائي (Adhesion): تجاذب الجزيئات المختلفة",
    hudBadgeEn: "Adhesion (Unlike Molecules)",
    interactiveParam: {
      labelAr: "قوة تجاذب الجزيئات المختلفة بين اللعاب والسطحين",
      minLabel: "جفاف الفم 0%",
      maxLabel: "ترطيب والتصاق مثالي 100%",
      defaultVal: 84,
      formatReadout: (val) => {
        if (val >= 65) return { text: `التصاق ${val}% · ترابط ثنائي قوي مع اللعاب`, tone: "ok" };
        if (val >= 35) return { text: `التصاق ${val}% · ضعف بتغطية السطح`, tone: "warn" };
        return { text: `التصاق ${val}% · جفاف وانقطاع التماس`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.55 },
      p1: { x: 0.66, y: 0.55 },
      handleLabel: "اسحب لقياس تماس طبقة اللعاب على الغشاء المخاطي"
    },
    targets: [
      {
        id: "adh-base",
        posPct: { x: 30, y: 50 },
        titleEn: "Denture Base Contact Interface",
        labelAr: "مقابل قاعدة الطقم الصلبة",
        descIq: "السطح الأكريليكي المبلل باللعاب واللي تنشأ بين جزيئاته وجزيئات الماء قوى جذب فيزيائي.",
        syncKeywords: ["denture base", "unlike molecule"],
        color: "#38BDF8"
      },
      {
        id: "adh-saliva",
        posPct: { x: 50, y: 58 },
        titleEn: "Glistening Saliva Film",
        labelAr: "طبقة اللعاب اللامعة",
        descIq: "الوسيط الفيزيائي بين سطحين مختلفين واللي يحول الرطوبة إلى شد يمسك الطقم.",
        syncKeywords: ["saliva", "Adhesion"],
        color: "#2DD4BF"
      },
      {
        id: "adh-mucosa",
        posPct: { x: 70, y: 50 },
        titleEn: "Oral Mucous Membrane",
        labelAr: "الغشاء المخاطي الرطب للفم",
        descIq: "الطرف الحي المبلل اللي يلتصق بيه اللعاب من الجهة المقابلة لإغلاق دائرة الـ Adhesion.",
        syncKeywords: ["oral tissue", "unlike molecule"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-unlike-bonds",
        labelAr: "الشد بين الجزيئات المختلفة",
        badgeEn: "Unlike Molecule Attraction",
        duration: 8,
        focus: { cx: 0.50, cy: 0.54, scale: 1.12 },
        highlightTargetId: "adh-saliva",
        defaultParam: 84,
        seeIq: "لمعان طبقة اللعاب الطبيعية فوك مخاطية سقف الحلق المبللة هو الوسيط اللي يربط الطقم باللثة.",
        whyIq: "الـ Adhesion معناها تجاذب بين جزيئات مادتين مختلفتين مو نفس المادة.",
        tipIq: "احفظ الكلمة المفتاحية: Adhesion = <mark class=\"hl-def\">Unlike molecules</mark> (عكس Cohesion).",
        tipEn: "Adhesion: physical attraction between unlike molecules (saliva-tissue & saliva-base)."
      },
      {
        id: "sc-air-gap-loss",
        labelAr: "تأثير انقطاع اللعاب والجفاف",
        badgeEn: "Loss of Adhesion Without Saliva",
        duration: 8,
        focus: { cx: 0.50, cy: 0.58, scale: 1.32 },
        highlightTargetId: "adh-mucosa",
        defaultParam: 24,
        seeIq: "من تنشف المخاطية أو تنحشر فقاعة هوا ينقطع تماس اللعاب ويا قاعدة الطقم.",
        whyIq: "بدون رطوبة مستمرة تنقطع الجسور الفيزيائية بين الطقم والأنسجة الفموية.",
        tipIq: "كل ما ابتعدت القاعدة عن المخاطية أو جف اللعاب تتعطل قوة الـ <mark class=\"hl-def\">Adhesion</mark>.",
        tipEn: "Air gap and dry mucosa eliminate adhesive molecular attraction."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const sPt = toPx(0.50, 0.58);
      const lPt = toPx(0.30, 0.50);
      const rPt = toPx(0.70, 0.50);
      h2.drawFlowTrack(ctx, [sPt, lPt], t, col, { width: 2.6, showTip: true, reciprocate: true });
      h2.drawFlowTrack(ctx, [sPt, rPt], t, "#A78BFA", { width: 2.6, showTip: true, reciprocate: true });
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, sPt.x, sPt.y - 28, "Saliva <-> Unlike Molecules", col);
      }
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-adhesion-factors",
    imageUrl: IMG_PALATE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لسقف الحلق الكامل توضح المساحة الحاملة العلوية 24 سم² وتوزيع اللعاب",
    hudTitleAr: "عوامل الـ Adhesion: اللعاب الخفيف مقابل الثخين والمساحة (24 vs 14)",
    hudBadgeEn: "Adhesion Factors & 24 vs 14 cm²",
    interactiveParam: {
      labelAr: "توازن اللزوجة ونسبة اللعاب المائي",
      minLabel: "لعاب ثخين Ropy 0%",
      maxLabel: "لعاب مائي Serous 100%",
      defaultVal: 82,
      formatReadout: (val) => {
        if (val >= 65) return { text: `جودة ${val}% · Thin serous saliva تثبيت عالي`, tone: "ok" };
        if (val >= 35) return { text: `جودة ${val}% · لزوجة مختلطة متوسطة`, tone: "warn" };
        return { text: `جودة ${val}% · Thick ropy يبني ضغط ويدفع الطقم`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.56 },
      p1: { x: 0.72, y: 0.56 },
      handleLabel: "اسحب لقياس عرض المساحة الحاملة 24 سم²"
    },
    targets: [
      {
        id: "af-serous",
        posPct: { x: 50, y: 54 },
        titleEn: "Thin Serous Saliva Film",
        labelAr: "اللعاب المائي الخفيف (الأفضل)",
        descIq: "ينتشر بطبقة رقيقة ومتساوية ويعطي أعلى قوة Adhesion بدون ما يدفع الطقم.",
        syncKeywords: ["Thin serous saliva", "better adhesion"],
        color: "#2DD4BF"
      },
      {
        id: "af-ropy",
        posPct: { x: 56, y: 74 },
        titleEn: "Thick Ropy Saliva Pooling",
        labelAr: "تجمع اللعاب المخاطي الثخين",
        descIq: "يتكتل ويولد ضغط هيدروليكي داخلي يدفع قاعدة الطقم ليبرة بعيداً عن اللثة.",
        syncKeywords: ["thick ropy saliva", "pushes the denture"],
        color: "#F87171"
      },
      {
        id: "af-adapt",
        posPct: { x: 26, y: 52 },
        titleEn: "Close Adaptation & Maxilla 24 cm²",
        labelAr: "مساحة العلوي 24 سم² مقابل السفلي 14",
        descIq: "العلوي يغطي 24 سم² مع تطابق قريب للقاعدة فينطي ثبات أعلى بكثير من السفلي (14 سم²).",
        syncKeywords: ["24 cm²", "14 cm²", "Close adaptation"],
        color: "#38BDF8"
      },
      {
        id: "af-deflect",
        posPct: { x: 74, y: 48 },
        titleEn: "V-Shaped Slope Deflection",
        labelAr: "انزلاق الجدران المائلة (V-Palate)",
        descIq: "القبة بشكل V تسبب انزلاق وانحراف ويقل الثبات بالالتصاق حتى لو اللعاب خفيف.",
        syncKeywords: ["V shaped palate", "sliding"],
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-serous-vs-ropy",
        labelAr: "اللعاب الخفيف مقابل الثخين",
        badgeEn: "Serous vs Thick Ropy Saliva",
        duration: 8,
        focus: { cx: 0.50, cy: 0.60, scale: 1.24 },
        highlightTargetId: "af-ropy",
        defaultParam: 32,
        seeIq: "تلاحظ لمعان اللعاب الرقيق الصافي عالحنك الصلب مقابل احتمال تجمعه الكثيف بالخلف.",
        whyIq: "اللعاب الثخين ما يتصرف بسهولة فينحشر ويشتغل كإسفين هيدروليكي يطرد الطقم.",
        tipIq: "اللعاب المثالي للثبات هو <mark class=\"hl-diff\">Thin serous saliva</mark> والسيء هو thick ropy.",
        tipEn: "Thick ropy saliva builds pressure and pushes denture out of position."
      },
      {
        id: "sc-24-vs-14",
        labelAr: "مساحة التحمل (24 ضد 14 سم²)",
        badgeEn: "Maxilla 24 cm² vs Mandible 14 cm²",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.08 },
        highlightTargetId: "af-adapt",
        defaultParam: 84,
        seeIq: "اتساع سقف الحنك والحافة العلوية (24 سم²) يفسر ليش التصاق الطقم العلوي أقوى بهواي من السفلي (14 سم²).",
        whyIq: "قوة الالتصاق تتناسب طردياً ويا المساحة فصغر مساحة السفلي يقلل ثباته مباشرة.",
        tipIq: "احفظ الرقمين للامتحان: Maxilla = <mark class=\"hl-num\">24 cm²</mark> | Mandible = <mark class=\"hl-num\">14 cm²</mark>.",
        tipEn: "Bearing area: Maxilla ~24 cm² vs Mandible ~14 cm² (less adhesion in mandible)."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const sal = toPx(0.50, 0.55);
      h2.drawShockRings(ctx, sal.x, sal.y, t, 26, f >= 0.45 ? "#2DD4BF" : "#F87171");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.28, 0.25).x, toPx(0.28, 0.25).y, "Maxilla Bearing Area: 24 cm²", "#38BDF8");
        h2.drawCanvasPill(ctx, toPx(0.72, 0.25).x, toPx(0.72, 0.25).y, "Mandible Bearing Area: 14 cm²", "#FBBF24");
      }
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-cohesion-tension",
    imageUrl: IMG_INTAGLIO,
    supportsXray: false,
    imageAlt: "صورة مقربة لطبقة اللعاب الرقيقة اللامعة على باطن الطقم الكامل لتوضيح التماسك والتوتر السطحي",
    hudTitleAr: "التماسك (Cohesion) والتوتر السطحي البيني",
    hudBadgeEn: "Cohesion & Surface Tension",
    interactiveParam: {
      labelAr: "رقة طبقة اللعاب ومقدار التوتر السطحي",
      minLabel: "طبقة سميكة 0%",
      maxLabel: "فيلم رقيق مثالي 100%",
      defaultVal: 86,
      formatReadout: (val) => {
        if (val >= 65) return { text: `تماسك ${val}% · أقصى Interfacial Surface Tension`, tone: "ok" };
        if (val >= 35) return { text: `تماسك ${val}% · طبقة متوسطة السمك`, tone: "warn" };
        return { text: `تماسك ${val}% · انهيار الغشاء السطحي وضعف الشد`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.62 },
      p1: { x: 0.62, y: 0.44 },
      handleLabel: "اسحب لتتبع رقة الغشاء السطحي اللعابي"
    },
    targets: [
      {
        id: "coh-like",
        posPct: { x: 52, y: 55 },
        titleEn: "Cohesion (Like Molecules)",
        labelAr: "التماسك داخل طبقة اللعاب",
        descIq: "قوة الجذب المتبادلة بين جزيئات اللعاب نفسها وهي تزداد باللعاب المائي الرقيق.",
        syncKeywords: ["Cohesion", "Like molecules"],
        color: "#2DD4BF"
      },
      {
        id: "coh-meniscus",
        posPct: { x: 47, y: 28 },
        titleEn: "Interfacial Surface Tension",
        labelAr: "التوتر السطحي البيني (انكماش الحافة)",
        descIq: "خاصية تجعل سطح اللعاب المكشوف عند حافة الطقم يتقلص لأصغر مساحة فيمسك الطقم.",
        syncKeywords: ["Interfacial surface tension", "smallest possibly"],
        color: "#FBBF24"
      },
      {
        id: "coh-adapt",
        posPct: { x: 64, y: 45 },
        titleEn: "Perfect Adaptation & Large Area",
        labelAr: "التطابق التام والمساحة الواسعة",
        descIq: "التطابق القريب مع اللثة يبقي فقط طبقة رقيقة من اللعاب وهو شرط أساسي لأقصى توتر سطحي.",
        syncKeywords: ["Perfect adaptation", "thin and even"],
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-thin-film",
        labelAr: "تماسك الطبقة الرقيقة",
        badgeEn: "Watery Serous Cohesion",
        duration: 8,
        focus: { cx: 0.52, cy: 0.54, scale: 1.24 },
        highlightTargetId: "coh-like",
        defaultParam: 88,
        seeIq: "اللمعان الرقيق الموحد للرطوبة فوق السطح المقعر يبين شلون تصير طبقة رقيقة ومتساوية.",
        whyIq: "اللعاب المائي الخفيف يگدر يسوي طبقة أرق وبالتماسك يصير أقوى من اللعاب المخاطي الثخين.",
        tipIq: "الـ <mark class=\"hl-def\">Cohesion</mark> هو تجاذب like molecules ويقوى بالـ watery serous saliva.",
        tipEn: "Watery serous saliva forms a thinner film and is more cohesive than mucous saliva."
      },
      {
        id: "sc-surface-tension-meniscus",
        labelAr: "انكماش الحافة (التوتر السطحي)",
        badgeEn: "Interfacial Meniscus Tension",
        duration: 8,
        focus: { cx: 0.50, cy: 0.38, scale: 1.38 },
        highlightTargetId: "coh-meniscus",
        defaultParam: 76,
        seeIq: "حول الحافة المستديرة المبللة يتقلص سطح اللعاب المكشوف لأصغر مساحة ليمنع دخول الهواء.",
        whyIq: "السطح المكشوف للسائل يميل للانكماش لأصغر مساحة ممكنة فيمنع انفصال الصفيحتين.",
        tipIq: "أقصى <mark class=\"hl-exam\">Interfacial surface tension</mark>: لعاب رقيق متساوي + تطابق مثالي + مساحة كبيرة + التصاق وتماسك زين.",
        tipEn: "Max interfacial tension: thin even saliva + perfect adaptation + large area + good adhesion/cohesion."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const top = toPx(0.47, 0.28);
      const mid = toPx(0.52, 0.55);
      h2.drawFlowTrack(ctx, [top, mid], t, "#2DD4BF", { width: 2.2 + f, reciprocate: true, pulseCount: 3 });
      h2.drawShockRings(ctx, top.x, top.y, t, 18, "#FBBF24");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, top.x + 12, top.y - 22, "Smallest Surface Meniscus", "#FBBF24");
      }
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-capillary-atmospheric",
    imageUrl: IMG_INTAGLIO,
    supportsXray: false,
    imageAlt: "صورة سريرية مقربة للسطح الداخلي وحواف الطقم الكامل لتوضيح الخاصية الشعرية والضغط السالب",
    hudTitleAr: "الخاصية الشعرية وتكوّن الضغط السالب بالضغط الجوي",
    hudBadgeEn: "Capillary & Atmospheric Seal",
    interactiveParam: {
      labelAr: "تقارب القاعدة وإحكام الغلق المحيطي للضغط الجوي",
      minLabel: "مسافة كبيرة وتسرب 0%",
      maxLabel: "مسافة ضيقة وغلق تام 100%",
      defaultVal: 84,
      formatReadout: (val) => {
        if (val >= 65) return { text: `شعرية وضغط جوي ${val}% · تكوّن ضغط سالب مثبت`, tone: "ok" };
        if (val >= 35) return { text: `شعرية وضغط جوي ${val}% · مسافة متسعة تضعف الشد`, tone: "warn" };
        return { text: `شعرية وضغط جوي ${val}% · انكسار الغلق وفقدان الضغط السالب`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.37, y: 0.46 },
      p1: { x: 0.54, y: 0.55 },
      handleLabel: "اسحب للتحكم بالمسافة بين الحافة والقبة"
    },
    targets: [
      {
        id: "cap-narrow",
        posPct: { x: 52, y: 55 },
        titleEn: "Capillary Attraction Gap",
        labelAr: "الفراغ الشعري الضيق",
        descIq: "كل ما صغرت المسافة بين الطقم واللثة زادت القوة الشعرية وكل ما زادت المسافة قلت القوة.",
        syncKeywords: ["Capillary attraction", "Greater the distance"],
        color: "#2DD4BF"
      },
      {
        id: "atm-neg",
        posPct: { x: 45, y: 46 },
        titleEn: "Negative Pressure Zone",
        labelAr: "منطقة الضغط السالب الداخلية",
        descIq: "يتكون بالداخل ضغط سالب لحظة تسليط قوة ساحبة على طقم عنده غلق حواف مضبوط.",
        syncKeywords: ["negative pressure", "dislodging force"],
        color: "#FBBF24"
      },
      {
        id: "atm-ext",
        posPct: { x: 37, y: 44 },
        titleEn: "Good Border Seal & Atmospheric Push",
        labelAr: "الغلق المحيطي ودفع الضغط الجوي",
        descIq: "من يصير ضغط سالب جوا الطقم يدفع الضغط الجوي من برا باتجاه المقعد العظمي فيثبته.",
        syncKeywords: ["atmospheric pressure", "basal seat", "good border seal"],
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-capillary",
        labelAr: "الخاصية الشعرية بالمسافة الضيقة",
        badgeEn: "Capillary Force vs Distance",
        duration: 8,
        focus: { cx: 0.51, cy: 0.54, scale: 1.28 },
        highlightTargetId: "cap-narrow",
        defaultParam: 85,
        seeIq: "الحيز الضيق المملوء بطبقة رطبة لامعة فوق الأكريليك يرفع اللعاب بالخاصية الشعرية نحو المخاطية.",
        whyIq: "الخاصية الشعرية تتناسب عكسياً ويا المسافة وطردياً ويا حجم المساحة الحاملة للطقم.",
        tipIq: "قاعدة مضمونة: <mark class=\"hl-func\">Greater the distance less the capillary force</mark>.",
        tipEn: "Capillary force increases with bearing area and decreases as distance grows."
      },
      {
        id: "sc-atmospheric",
        labelAr: "نشوء الضغط السالب وقت السحب",
        badgeEn: "Atmospheric Negative Pressure",
        duration: 8,
        focus: { cx: 0.46, cy: 0.46, scale: 1.24 },
        highlightTargetId: "atm-neg",
        defaultParam: 78,
        seeIq: "حول الحافة المستديرة المغلقة يتكون حاجز يمنع الهواء وبمجرد سحب الطقم ينزل الضغط بالوسط.",
        whyIq: "الضغط الجوي يشتغل فقط من تجي قوة تحاول تشيل الطقم وعنده good border seal محكم.",
        tipIq: "الضغط السالب يتكون لحظياً عند وجود <mark class=\"hl-exam\">good border seal</mark> وقوة سحب.",
        tipEn: "Dislodging force on well-sealed denture creates negative pressure inside."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const pushCol = f >= 0.45 ? "#38BDF8" : "#F87171";
      const sealPt = toPx(0.37, 0.44);
      const negPt = toPx(0.47, 0.50);
      h2.drawFlowTrack(ctx, [sealPt, negPt], t, pushCol, { width: 2.6, showTip: true });
      h2.drawShockRings(ctx, negPt.x, negPt.y, t, 20, "#FBBF24");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, negPt.x, negPt.y - 26, "Negative Pressure Inside", "#FBBF24");
      }
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-pps-peripheral",
    imageUrl: IMG_PPS_CAST,
    supportsXray: false,
    imageAlt: "صورة مختبرية حقيقية لقالب فكي علوي أصفر محدد عليه خط الاهتزاز وحفر الـ Posterior Palatal Seal",
    hudTitleAr: "الغلق المحيطي ومنطقة الـ Posterior Palatal Seal",
    hudBadgeEn: "Peripheral & Posterior Palatal Seal",
    interactiveParam: {
      labelAr: "الضغط الفسيولوجي على منطقة الـ PPS والـ Border Molding",
      minLabel: "تحت الضغط (فجوة) 0%",
      maxLabel: "ضغط فسيولوجي مثالي 100%",
      defaultVal: 76,
      formatReadout: (val) => {
        if (val >= 88) return { text: `ضغط ${val}% · تجاوز الحد الفسيولوجي (ألم وتقرح)`, tone: "bad" };
        if (val >= 55) return { text: `ضغط ${val}% · ضمن الحدود الفسيولوجية للأنسجة`, tone: "ok" };
        return { text: `ضغط ${val}% · تطابق ناقص يسمح بدخول الهواء`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.65 },
      p1: { x: 0.66, y: 0.65 },
      handleLabel: "اسحب على خط التقاء الحنك الصلب بالرخو"
    },
    targets: [
      {
        id: "pps-adapt",
        posPct: { x: 50, y: 45 },
        titleEn: "Closeness of Adaptation",
        labelAr: "دقة التطابق ومنع الهواء",
        descIq: "تعتمد على تقنية الطبعة ومادة الطبعة ذات الضغط البسيط المعمم وعمل border molding مضبوط.",
        syncKeywords: ["Closeness of adaptation", "border molding", "generalized pressure"],
        color: "#38BDF8"
      },
      {
        id: "pps-periph",
        posPct: { x: 31, y: 66 },
        titleEn: "Hamular Notch & Peripheral Border",
        labelAr: "الغلق المحيطي للحواف",
        descIq: "منطقة التماس المحكمة بين الغشاء المخاطي والسطح المصقول المحيطي لقاعدة الطقم.",
        syncKeywords: ["Peripheral seal", "peripheral polished surface"],
        color: "#2DD4BF"
      },
      {
        id: "pps-junction",
        posPct: { x: 50, y: 63 },
        titleEn: "Posterior Palatal Seal Area (PPS)",
        labelAr: "منطقة الغلق الحنكي الخلفي (PPS)",
        descIq: "الأنسجة الرخوة عند التقاء الحنك الصلب بالرخو يسلط عليها الطقم ضغطاً ضمن الحدود الفسيولوجية.",
        syncKeywords: ["Posterior palatal seal area", "junction of the hard and soft palates"],
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-pps-zone",
        labelAr: "حدود الـ PPS والضغط الفسيولوجي",
        badgeEn: "Hard-Soft Palate Junction",
        duration: 8,
        focus: { cx: 0.50, cy: 0.60, scale: 1.46 },
        highlightTargetId: "pps-junction",
        defaultParam: 76,
        seeIq: "على القالب الجبسي الحقيقي يظهر الخط المرسوم بالقلم وحفر الـ PPS عند التقاء الحنك الصلب بالرخو.",
        whyIq: "الضغط لازم يبقى ضمن الـ physiological limits حتى يسد الهواء بدون ما يسبب قرحة أو وجع.",
        tipIq: "تعريف وزاري ثابت: على طول <mark class=\"hl-exam\">junction of hard and soft palates</mark> ضمن <mark class=\"hl-exam\">physiological limits</mark>.",
        tipEn: "PPS: soft tissue at junction of hard & soft palates compressed within physiological limits."
      },
      {
        id: "sc-peripheral-molding",
        labelAr: "تطابق الطبعة والغلق المحيطي",
        badgeEn: "Adaptation & Border Molding",
        duration: 8,
        focus: { cx: 0.44, cy: 0.50, scale: 1.24 },
        highlightTargetId: "pps-periph",
        defaultParam: 80,
        seeIq: "الحافة الخلفية الممتدة بين الشقين الجانبيين توضح محل إحكام الـ border molding ومنع دخول الهواء.",
        whyIq: "الغلق المحيطي يعتمد على 3 أمور: تقنية الطبعة + مادة بضغط خفيف معمم + border molding.",
        tipIq: "حافظ على دقة <mark class=\"hl-func\">border molding</mark> ومادة الطبعة لتمنع دخول الهوا.",
        tipEn: "Closeness of adaptation = impression technique + slight generalized pressure + proper border molding."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.88 ? "#F87171" : f >= 0.50 ? "#FBBF24" : "#38BDF8";
      const jL = toPx(0.32, 0.66);
      const jM = toPx(0.50, 0.62);
      const jR = toPx(0.68, 0.66);
      h2.drawFlowTrack(ctx, [jL, jM, jR], t, col, { width: 2.8, reciprocate: true });
      h2.drawShockRings(ctx, jM.x, jM.y, t, 20, col);
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, jM.x, jM.y + 26, "PPS Junction (Physiological)", col);
      }
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-house-pps",
    imageUrl: IMG_PPS_CAST,
    supportsXray: false,
    imageAlt: "صورة مختبرية حقيقية للقالب الجبسي المحفور بشكل فراشة الـ PPS وأداة النحت السنية",
    hudTitleAr: "تصنيف House للـ PPS (الفراشة مقابل الخرزة) ووظائفه الأربع",
    hudBadgeEn: "House Class I / II / III",
    interactiveParam: {
      labelAr: "انحدار الحنك الرخو حسب تصنيف House",
      minLabel: "Class I مسطح (فراشة)",
      maxLabel: "Class III عميق (خرزة)",
      defaultVal: 22,
      formatReadout: (val) => {
        if (val < 34) return { text: "Class I · شكل Butterfly عرض 3-4mm وعمق 1.5mm", tone: "ok" };
        if (val < 67) return { text: "Class II · انحدار متوسط (Intermediate)", tone: "warn" };
        return { text: "Class III · شكل Bead عرض 1mm وعمق 1.5mm", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.64 },
      p1: { x: 0.64, y: 0.64 },
      handleLabel: "اسحب لقياس عرض شكل الفراشة مقابل الخرزة"
    },
    targets: [
      {
        id: "h-cl1",
        posPct: { x: 43, y: 63 },
        titleEn: "House Class I (Butterfly 3-4 x 1.5 mm)",
        labelAr: "صنف I المسطح: شكل الفراشة",
        descIq: "قبة واسعة ومسطحة فينحفر الـ PPS بشكل فراشة بعرض 3 إلى 4 ملم وعمق 1.5 ملم.",
        syncKeywords: ["Class I", "butter-fly", "3-4 mm"],
        color: "#2DD4BF"
      },
      {
        id: "h-cl2",
        posPct: { x: 50, y: 63 },
        titleEn: "House Class II (Intermediate)",
        labelAr: "صنف II الوسط",
        descIq: "زاوية ميلان متوسطة للحنك الرخو بين الفسيح والنازل بشكل حاد.",
        syncKeywords: ["Class II", "intermediate"],
        color: "#38BDF8"
      },
      {
        id: "h-cl3",
        posPct: { x: 58, y: 63 },
        titleEn: "House Class III (Bead 1 x 1.5 mm)",
        labelAr: "صنف III العميق: شكل الخرزة",
        descIq: "قبة عميقة وعالية والحنك الرخو نازل حاد فينعمل الـ PPS بشكل خرزة 1 ملم وعمق 1.5 ملم.",
        syncKeywords: ["Class III", "bead", "1mm"],
        color: "#FBBF24"
      },
      {
        id: "h-func",
        posPct: { x: 78, y: 46 },
        titleEn: "Carver & 4 Functions of PPS",
        labelAr: "النحت ووظائف الـ PPS الأربع",
        descIq: "يحافظ على التماس بالحكي والمضغ والبلع ويقلل الغثيان ويمنع تراكم الأكل ويعوض انكماش البلمرة.",
        syncKeywords: ["gag reflex", "polymerization shrinkage", "food accumulation"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-house-butterfly",
        labelAr: "Class I الفراشة (3-4 ملم)",
        badgeEn: "Class I Butterfly (3-4 mm)",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.56 },
        highlightTargetId: "h-cl1",
        defaultParam: 16,
        seeIq: "الحفر الحقيقي على القالب الجبسي يبين جناحي الفراشة العريضة بعرض 3 إلى 4 ملم.",
        whyIq: "كل ما كانت حركة الحنك الرخو قليلة أفقياً صار عندك مساحة أوسع لغلق محكم مريح.",
        tipIq: "حفظ الأرقام: Class I = <mark class=\"hl-num\">Butterfly 3-4 mm width & 1.5 depth</mark>.",
        tipEn: "House Class I (flat-wide) -> Butterfly PPS (3-4 mm width & 1.5 mm depth)."
      },
      {
        id: "sc-house-bead",
        labelAr: "Class III الخرزة (1 ملم) ووظائفه",
        badgeEn: "Class III Bead (1 mm) & Shrinkage",
        duration: 8,
        focus: { cx: 0.58, cy: 0.58, scale: 1.32 },
        highlightTargetId: "h-cl3",
        defaultParam: 84,
        seeIq: "الأداة المختبرية وأخدود الخرزة الرفيعة (1 ملم) تعوض انكماش البلمرة وتمنع التقيؤ والأكل.",
        whyIq: "الحنك الرخو يتحرك بقوة ليجوة فيتقلص المجال الآمن ويبقى الـ PPS يعوض انكماش الأكريليك.",
        tipIq: "Class III = <mark class=\"hl-num\">Bead 1 mm & 1.5 depth</mark> ويعوّض الـ <mark class=\"hl-exam\">polymerization shrinkage</mark>.",
        tipEn: "Class III -> Bead 1 mm (1.5 depth). PPS reduces gag reflex & compensates shrinkage."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const bL = toPx(0.35, 0.65);
      const bM = toPx(0.50, 0.63);
      const bR = toPx(0.65, 0.65);
      const col = f < 0.34 ? "#2DD4BF" : f < 0.67 ? "#38BDF8" : "#FBBF24";
      h2.drawFlowTrack(ctx, [bL, bM, bR], t, col, { width: 2.6, reciprocate: true });
      if (st.labelsVisible) {
        const lbl = f < 0.34 ? "Butterfly: 3-4 mm x 1.5 mm" : f < 0.67 ? "Class II: Intermediate" : "Bead: 1 mm x 1.5 mm";
        h2.drawCanvasPill(ctx, bM.x, bM.y - 28, lbl, col);
      }
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-gravity-viscosity",
    imageUrl: IMG_INTAGLIO,
    supportsXray: false,
    imageAlt: "صورة سريرية مقربة لسطح الطقم العلوي المبلل لتوضيح التبليل واللزوجة والجاذبية",
    hudTitleAr: "الجاذبية بالوضع المنتصب واللزوجة وقابلية التبليل",
    hudBadgeEn: "Gravity / Viscosity / Wettability",
    interactiveParam: {
      labelAr: "كمية اللعاب الإضافية والمسافة بين الطقم واللثة",
      minLabel: "طبقة متوازنة 0%",
      maxLabel: "لعاب إضافي زايد 100%",
      defaultVal: 26,
      formatReadout: (val) => {
        if (val <= 35) return { text: `مسافة ${val}% · تبليل متوازن وثبات ممتاز`, tone: "ok" };
        if (val <= 65) return { text: `مسافة ${val}% · تجمع لعاب يقلل الثبات`, tone: "warn" };
        return { text: `مسافة ${val}% · اللعاب الزايد يبعد الطقم ويفقد الثبات`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.54 },
      p1: { x: 0.62, y: 0.54 },
      handleLabel: "اسحب لزيادة اللعاب الإضافي وكشف أثره"
    },
    targets: [
      {
        id: "gvw-grav",
        posPct: { x: 46, y: 28 },
        titleEn: "Gravity (Upright Posture)",
        labelAr: "الجاذبية بالوضع المنتصب",
        descIq: "تعمل كقوة مثبتة للـ mandibular denture وقوة ساحبة ومزيحة للـ maxillary denture.",
        syncKeywords: ["Gravity", "upright posture", "displacement"],
        color: "#38BDF8"
      },
      {
        id: "gvw-visc",
        posPct: { x: 60, y: 54 },
        titleEn: "Viscosity & Additional Saliva",
        labelAr: "اللزوجة واللعاب الإضافي",
        descIq: "السائل عالي اللزوجة يقاوم الجريان بس اللعاب الإضافي الزايد يزيد المسافة فيضيع الثبات.",
        syncKeywords: ["Viscosity", "additional saliva", "increase in distance"],
        color: "#F87171"
      },
      {
        id: "gvw-wet",
        posPct: { x: 50, y: 54 },
        titleEn: "Wettability (Spreading on Acrylic)",
        labelAr: "قابلية التبليل (Wettability)",
        descIq: "شرط أساسي لحصول الـ adhesion فلازم السائل يبلل السطح الصلب وينفرش عليه أولاً.",
        syncKeywords: ["Wettability", "Wetting of solid"],
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-gravity-upright",
        labelAr: "الجاذبية: السفلي ضد العلوي",
        badgeEn: "Gravity: Mandibular vs Maxillary",
        duration: 8,
        focus: { cx: 0.48, cy: 0.44, scale: 1.15 },
        highlightTargetId: "gvw-grav",
        defaultParam: 26,
        seeIq: "وزن الطقم العلوي نفسه بالوضع المنتصب يسحبه للأسفل بعيداً عن سقف الحنك عكس السفلي.",
        whyIq: "المريض من يكون گاعد أو واقف (upright posture) وزن الطقم العلوي يشتغل ضده.",
        tipIq: "تذكر: بالـ upright posture الجاذبية <mark class=\"hl-diff\">retentive للسفلي</mark> و <mark class=\"hl-diff\">displacement للعلوي</mark>.",
        tipEn: "Gravity in upright posture: retentive for lower + displacing for upper."
      },
      {
        id: "sc-additional-saliva",
        labelAr: "اللعاب الزايد وكسر الثبات",
        badgeEn: "Additional Saliva Distance",
        duration: 8,
        focus: { cx: 0.52, cy: 0.54, scale: 1.32 },
        highlightTargetId: "gvw-visc",
        defaultParam: 82,
        seeIq: "تبليل السطح اللامع جيد بالطبقة الرقيقة بس أي لعاب إضافي زايد يبعد الطقم عن الغشاء المخاطي.",
        whyIq: "رغم مقاومة اللزوجة للجريان إلا إن أي كمية إضافية تزيد المسافة بين الطقم والمخاطية.",
        tipIq: "سؤال خادع: <mark class=\"hl-warn\">Additional saliva</mark> يسبب loss of retention لأنه يزيد المسافة.",
        tipEn: "Additional saliva causes loss of retention by increasing denture-mucosa distance."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const gTop = toPx(0.46, 0.24);
      const gBot = toPx(0.46, 0.42);
      const extraPt = toPx(0.60, 0.54);
      h2.drawFlowTrack(ctx, [gTop, gBot], t, "#38BDF8", { width: 2.6, showTip: true });
      if (f > 0.45) {
        h2.drawShockRings(ctx, extraPt.x, extraPt.y, t, 22, "#F87171");
      } else {
        h2.drawShockRings(ctx, toPx(0.50, 0.54).x, toPx(0.50, 0.54).y, t, 20, "#2DD4BF");
      }
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, gTop.x + 64, gTop.y + 8, "Gravity Downward", "#38BDF8");
      }
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-undercut-magnets",
    imageUrl: IMG_INTAGLIO,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لباطن وحواف الطقم الكامل توضح منطقة تعشيق الـ Undercut وتخطيط مسار الإدخال",
    hudTitleAr: "العوامل الميكانيكية: الـ Undercut والمغناطيس وزاوية التماس",
    hudBadgeEn: "Undercuts & Magnetic Overdenture",
    interactiveParam: {
      labelAr: "دقة مسار الإدخال ومحاذاة التثبيت الميكانيكي",
      minLabel: "مسار متصادم 0%",
      maxLabel: "تعشيق ومحاذاة تامة 100%",
      defaultVal: 84,
      formatReadout: (val) => {
        if (val >= 65) return { text: `محاذاة ${val}% · تثبيت ميكانيكي آمن بدون جرح`, tone: "ok" };
        if (val >= 35) return { text: `محاذاة ${val}% · احتكاك متوسط بالحافة`, tone: "warn" };
        return { text: `محاذاة ${val}% · جرح للمخاطية أو إعاقة إدخال الطقم`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.34 },
      p1: { x: 0.40, y: 0.62 },
      handleLabel: "اسحب لتخطيط مسار إدخال الطقم داخل الـ Undercut"
    },
    targets: [
      {
        id: "m-undercut",
        posPct: { x: 38, y: 52 },
        titleEn: "Unilateral Bony Undercut",
        labelAr: "التجويف العظمي بجهة واحدة",
        descIq: "التجويف بجهة وحدة يساعد بالثبات بينما بالجهتين يعيق الإدخال ويحتاج تصحيحاً جراحياً.",
        syncKeywords: ["Unilateral undercuts", "bilateral undercuts"],
        color: "#2DD4BF"
      },
      {
        id: "m-path",
        posPct: { x: 46, y: 30 },
        titleEn: "Planned Path of Insertion",
        labelAr: "تخطيط مسار الإدخال المائل",
        descIq: "نخطط مسار الإدخال بعناية حتى يستثمر التجويف العظمي وقت اللبس والنزع بدون ما يجرح اللثة.",
        syncKeywords: ["path of insertion", "traumatizing the mucosa"],
        color: "#38BDF8"
      },
      {
        id: "m-magnet-ridge",
        posPct: { x: 54, y: 56 },
        titleEn: "Intramucosal / Overdenture Magnets",
        labelAr: "موضع المثبتات المغناطيسية",
        descIq: "تزيد ثبات الحافة الشديدة الذوبان وتحسن ثبات الـ mandibular complete overdenture بشكل ملحوظ.",
        syncKeywords: ["Intramucosal magnetic", "mandibular complete over denture"],
        color: "#FBBF24"
      },
      {
        id: "m-magnet-loc",
        posPct: { x: 66, y: 46 },
        titleEn: "Magnet Location & Contact Angle",
        labelAr: "تأثير موقع المغناطيس وزاوية التماس",
        descIq: "موقع المثبتات المغناطيسية يأثر بشكل كبير جداً على مقدار قوة الثبات الكلية للطقم المحمول.",
        syncKeywords: ["location of magnetic attachments", "retentive force"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-magnets-overdenture",
        labelAr: "المغناطيس للحافة المتآكلة وموقعه",
        badgeEn: "Magnetic Overdenture Retention",
        duration: 8,
        focus: { cx: 0.54, cy: 0.52, scale: 1.24 },
        highlightTargetId: "m-magnet-ridge",
        defaultParam: 88,
        seeIq: "باطن الحافة السنخية بالطقم هو المكان اللي تنوضع بيه المثبتات المغناطيسية فوق الحافة المتآكلة.",
        whyIq: "بالحافات المتآكلة جداً تفشل القوى الفيزيائية فالمغناطيس يعوض ويعطي قوة مسك قوية وموضعية.",
        tipIq: "سؤال متكرر: <mark class=\"hl-exam\">Location of magnetic attachments</mark> يأثر بشدة على قوة الثبات.",
        tipEn: "Magnets aid resorbed ridges & mandibular overdentures. Magnet location greatly affects retention."
      },
      {
        id: "sc-unilateral-path",
        labelAr: "مسار الإدخال بالـ Unilateral Undercut",
        badgeEn: "Unilateral Undercut Path",
        duration: 8,
        focus: { cx: 0.42, cy: 0.48, scale: 1.34 },
        highlightTargetId: "m-undercut",
        defaultParam: 80,
        seeIq: "انحناء جدار الحافة الأكريليكية بجهة وحدة يحدد مسار إدخال الطقم المائل للاستفادة من الـ undercut.",
        whyIq: "لو جان بجهتين ما يطب الطقم ولهذا الـ unilateral يساعد والـ bilateral يحتاج جراحة.",
        tipIq: "<mark class=\"hl-diff\">Unilateral undercut</mark> = ثبات مع تخطيط مسار الإدخال | <mark class=\"hl-warn\">Bilateral</mark> = جراحة.",
        tipEn: "Unilateral undercut aids retention with careful path of insertion. Bilateral needs surgery."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const pathA = toPx(0.46, 0.28);
      const pathB = toPx(0.38, 0.54);
      const magL = toPx(0.54, 0.56);
      const magR = toPx(0.66, 0.46);
      h2.drawFlowTrack(ctx, [pathA, pathB], t, "#2DD4BF", { width: 2.6, showTip: true });
      h2.drawShockRings(ctx, magL.x, magL.y, t, 18, "#FBBF24");
      h2.drawShockRings(ctx, magR.x, magR.y, t, 18, "#A78BFA");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, pathB.x, pathB.y + 26, "Path of Insertion", "#2DD4BF");
      }
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-adhesive-indications",
    imageUrl: IMG_ADHESIVE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لأيدي الطبيب بالقفازات تضع لاصق الطقم على البطانة الداخلية لطقم علوي متقن",
    hudTitleAr: "لاصق الطقم: دواعي الاستعمال الأربعة ومنعه بالطقم السيء",
    hudBadgeEn: "Denture Adhesive Indications",
    interactiveParam: {
      labelAr: "جودة تطابق الطقم الأساسي قبل وضع اللاصق",
      minLabel: "طقم سيء Ill-fitting 0%",
      maxLabel: "طقم متقن Well-made 100%",
      defaultVal: 86,
      formatReadout: (val) => {
        if (val >= 65) return { text: `تطابق ${val}% · مسموح (Well-made + داعي طبي)`, tone: "ok" };
        if (val >= 35) return { text: `تطابق ${val}% · يلزم فحص التطابق قبل الوصف`, tone: "warn" };
        return { text: `تطابق ${val}% · ممنوع! (Ill-fitting denture)`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.48 },
      p1: { x: 0.57, y: 0.48 },
      handleLabel: "اسحب لتوزيع اللاصق على الطقم المتقن"
    },
    targets: [
      {
        id: "ai-cream",
        posPct: { x: 40, y: 46 },
        titleEn: "Adhesive on Well-Made Denture",
        labelAr: "اللاصق فوق طقم متقن (Well-made)",
        descIq: "تُستخدم فقط فوق طقم كامل مصنوع بإتقان إذا ما وصل لتوقعات المريض بالثبات والاستقرار.",
        syncKeywords: ["well-made complete dentures", "expectations"],
        color: "#2DD4BF"
      },
      {
        id: "ai-xero",
        posPct: { x: 56, y: 46 },
        titleEn: "Xerostomia & Neuro / Neoplasia Aid",
        labelAr: "تعويض جفاف الفم والأمراض العصبية",
        descIq: "ينفع مرضى جفاف الفم والجلطة واضطراب حركة الفم وبعد جراحة استئصال أورام الفم.",
        syncKeywords: ["xerostomia", "stroke", "Oral Neoplasia"],
        color: "#38BDF8"
      },
      {
        id: "ai-contra1",
        posPct: { x: 48, y: 60 },
        titleEn: "Contraindication: Ill-Fitting Denture",
        labelAr: "ممنوع بالطقم غير المتطابق",
        descIq: "يُمنع منعاً باتاً استخدام اللاصق لتغطية عيوب طقم غير قاعد صح على اللثة.",
        syncKeywords: ["ill-fitting dentures", "Contraindication"],
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-adhesive-4ind",
        labelAr: "الحالات الأربع المسموحة للاصق",
        badgeEn: "4 Clinical Indications",
        duration: 8,
        focus: { cx: 0.49, cy: 0.48, scale: 1.24 },
        highlightTargetId: "ai-cream",
        defaultParam: 88,
        seeIq: "الطبيب يضع خطين نظيفين من اللاصق على السطح الداخلي لطقم علوي متقن الصنع.",
        whyIq: "من يكون المريض عنده xerostomia أو stroke أو dyskinesia أو جراحة أورام فموية يحتاج دعم إضافي.",
        tipIq: "الدواعي الـ 4: <mark class=\"hl-cause\">Well-made لم يرضِ التوقعات + Xerostomia + Stroke/Dyskinesia + جراحة Oral neoplasia</mark>.",
        tipEn: "Indications: Well-made needing boost / xerostomia / stroke or dyskinesia / oral neoplasia surgery."
      },
      {
        id: "sc-ill-fitting-ban",
        labelAr: "منع اللاصق مع الـ Ill-Fitting",
        badgeEn: "Banned for Ill-Fitting Dentures",
        duration: 8,
        focus: { cx: 0.49, cy: 0.56, scale: 1.32 },
        highlightTargetId: "ai-contra1",
        defaultParam: 18,
        seeIq: "وسط القبة يذكرنا أن اللاصق مو حل لترقيع طقم غير متطابق أو واسع على اللثة.",
        whyIq: "اللاصق مو علاج للعيوب الميكانيكية وأكله بالكميات الكبيرة يسرّع تآكل العظم والتقرح.",
        tipIq: "أول مانع بالمحاضرة: <mark class=\"hl-warn\">Should not be used for patient with ill-fitting dentures</mark>.",
        tipEn: "Contraindication #1: Never use denture adhesive for ill-fitting dentures."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const cPt = toPx(0.40, 0.46);
      const pPt = toPx(0.56, 0.46);
      h2.drawFlowTrack(ctx, [cPt, pPt], t, col, { width: 2.6, reciprocate: true });
      h2.drawShockRings(ctx, cPt.x, cPt.y, t, 20, col);
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, pPt.x, pPt.y - 28, f >= 0.45 ? "Well-Made Only" : "Ill-Fitting: Banned", col);
      }
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-adhesive-mechanism",
    imageUrl: IMG_ADHESIVE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لوضع لاصق الطقم على البطانة الداخلية لسد الفراغات وزيادة اللزوجة",
    hudTitleAr: "آلية عمل اللاصق (انتفاخ باللعاب + سد الفراغات) وموانعه",
    hudBadgeEn: "Adhesive Swelling & Contraindications",
    interactiveParam: {
      labelAr: "درجة ترطيب وانتفاخ المادة اللاصقة باللعاب",
      minLabel: "جاف غير فعال 0%",
      maxLabel: "منفوخ وساد للفراغات 100%",
      defaultVal: 84,
      formatReadout: (val) => {
        if (val >= 65) return { text: `انتفاخ ${val}% · يسد كل الـ Voids ويرفع اللزوجة`, tone: "ok" };
        if (val >= 35) return { text: `انتفاخ ${val}% · ترطيب جزئي متوسط`, tone: "warn" };
        return { text: `انتفاخ ${val}% · فراغات هوائية مفتوحة`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.56 },
      p1: { x: 0.40, y: 0.36 },
      handleLabel: "اسحب لترطيب وانتفاخ اللاصق باللعاب"
    },
    targets: [
      {
        id: "am-swell",
        posPct: { x: 40, y: 46 },
        titleEn: "Hydrated Material Swells in Saliva",
        labelAr: "انتفاخ المادة المترطبة باللعاب",
        descIq: "بوجود اللعاب أو المي تنتفخ المادة وتتحول لجل لزج يلزك بسهولة بالسطحين.",
        syncKeywords: ["swells up", "water", "sticks readily"],
        color: "#2DD4BF"
      },
      {
        id: "am-voids",
        posPct: { x: 56, y: 46 },
        titleEn: "Eliminating Voids & Viscosity Boost",
        labelAr: "سد الفراغات ورفع اللزوجة",
        descIq: "يملي كل الجيوب والفراغات بين قاعدة الطقم واللثة ويرفع لزوجة اللعاب وقوى التماسك.",
        syncKeywords: ["Eliminating the voids", "viscosity of saliva"],
        color: "#38BDF8"
      },
      {
        id: "am-ban-imm",
        posPct: { x: 49, y: 60 },
        titleEn: "Banned: Immediate / Worn Out / Relining",
        labelAr: "ممنوع بالطقم الفوري والمهترئ",
        descIq: "يُمنع ويا الطقم الـ worn out وبديل الـ relining وللمقعد عن التنظيف وللـ immediate لخطر الـ infection.",
        syncKeywords: ["immediate dentures", "infections", "relining", "worn out"],
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-swell-voids",
        labelAr: "آلية الانتفاخ وسد الفراغات",
        badgeEn: "Swelling & Eliminating Voids",
        duration: 8,
        focus: { cx: 0.49, cy: 0.48, scale: 1.28 },
        highlightTargetId: "am-swell",
        defaultParam: 88,
        seeIq: "اللاصق الموضوع داخل ميزاب الحافة ينتفخ باللعاب ويتوسع ليسد كل الفراغات بين الطقم واللثة.",
        whyIq: "اللاصق يحسن الـ interfacial forces عن طريق زيادة الالتصاق والتماسك واللزوجة معاً.",
        tipIq: "الخطوات الخمس: <mark class=\"hl-func\">يزيد الالتصاق والتماسك واللزوجة + يسد voids + ينتفخ باللعاب ويلزك</mark>.",
        tipEn: "Hydrated adhesive swells in saliva/water and eliminates voids while boosting viscosity to stick."
      },
      {
        id: "sc-6-bans",
        labelAr: "الموانع الستة (خصوصاً الفوري)",
        badgeEn: "Immediate Denture Infection Risk",
        duration: 8,
        focus: { cx: 0.49, cy: 0.54, scale: 1.34 },
        highlightTargetId: "am-ban-imm",
        defaultParam: 24,
        seeIq: "تنبيه خطر الالتهاب إذا انحط اللاصق داخل طقم فوري بعد القلع أو على طقم مهترئ.",
        whyIq: "الجروح الحديثة تحجز بقايا اللاصق فتتلوث وتلتهب والاعتماد عليه بدل الـ relining خطأ علاجي.",
        tipIq: "امتحان: ممنوع بالـ <mark class=\"hl-warn\">temporary / immediate</mark> بسبب خطر <mark class=\"hl-warn\">infections</mark> وممنوع كبديل للـ relining.",
        tipEn: "Never use on immediate dentures (infection risk) or as substitute for relining/tissue conditioner."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const swPt = toPx(0.40, 0.46);
      const vdPt = toPx(0.56, 0.46);
      h2.drawShockRings(ctx, swPt.x, swPt.y, t, 14 + f * 12, col);
      h2.drawShockRings(ctx, vdPt.x, vdPt.y, t, 14 + f * 10, "#38BDF8");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, swPt.x, swPt.y - 26, "Swells in Saliva", col);
      }
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-adhesive-forms-zinc",
    imageUrl: IMG_ADHESIVE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لأنبوبة لاصق الكريم على باطن الطقم العلوي وتنبيه الإفراط بمعدن الزنك",
    hudTitleAr: "أشكال اللاصق (Powder vs Cream) وأضرار سمية الزنك",
    hudBadgeEn: "Powder vs Cream & Zinc Toxicity",
    interactiveParam: {
      labelAr: "تغير الفعالية مع مرور ساعات الاستخدام",
      minLabel: "بداية الوضع 0 ساعة",
      maxLabel: "مع مرور الوقت 10 ساعات",
      defaultVal: 72,
      formatReadout: (val) => {
        if (val <= 30) return { text: `الزمن ${val}% · Powder بأقصى قوة | Cream مقبول`, tone: "ok" };
        if (val <= 70) return { text: `الزمن ${val}% · Powder يتراجع | Cream يتصاعد`, tone: "warn" };
        return { text: `الزمن ${val}% · Cream بأقصى فعالية | Powder يضعف`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.48 },
      p1: { x: 0.60, y: 0.48 },
      handleLabel: "اسحب لمقارنة البودرة بالكريم عبر الساعات"
    },
    targets: [
      {
        id: "az-powder",
        posPct: { x: 56, y: 48 },
        titleEn: "Powder Form Curve",
        labelAr: "شكل البودرة (يبدي أقصى ويقل)",
        descIq: "يبدي عمله فوراً بأقصى فعالية ممكنة بالبداية ثم تنخفض فعاليته مع مرور الوقت.",
        syncKeywords: ["Powder form", "decrease with time"],
        color: "#FBBF24"
      },
      {
        id: "az-cream",
        posPct: { x: 40, y: 46 },
        titleEn: "Cream Form Curve",
        labelAr: "شكل الكريم (يبدي مقبول ويصعد)",
        descIq: "يبدي فوراً بفعالية مقبولة ثم تتصاعد قوته لتصل للحد الأقصى مع الوقت.",
        syncKeywords: ["Cream form", "increases to maximum"],
        color: "#2DD4BF"
      },
      {
        id: "az-zinc",
        posPct: { x: 65, y: 24 },
        titleEn: "Zinc Toxicity Side Effects",
        labelAr: "سمية الزنك بالدم والأعصاب والنخاع",
        descIq: "الإفراط يرفع الزنك بالدم ويسبب تلف الأعصاب وتنميل الأطراف وفقر الدم وفشل نخاع العظم.",
        syncKeywords: ["Zinc Blood Levels", "Nerve Damage", "Paresthesia", "Bone Marrow Failure"],
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-powder-vs-cream",
        labelAr: "منحنى البودرة مقابل الكريم",
        badgeEn: "Powder vs Cream Over Time",
        duration: 8,
        focus: { cx: 0.49, cy: 0.48, scale: 1.24 },
        highlightTargetId: "az-cream",
        defaultParam: 74,
        seeIq: "توزيع خط الكريم داخل ميزاب الطقم وكلاهما البودرة والكريم يبدي فوراً بس يتعاكسون ويا الساعات.",
        whyIq: "اثنينهم يبدون فوراً (immediately) بس اختلافهم باتجاه تغير الفعالية ويا الساعات.",
        tipIq: "الـ <mark class=\"hl-diff\">Powder</mark>: فوراً Max ويقل | الـ <mark class=\"hl-diff\">Cream</mark>: فوراً Accepted ويصعد للـ Max.",
        tipEn: "Both start immediately: Powder = Max -> Decreases | Cream = Accepted -> Increases to Max."
      },
      {
        id: "sc-zinc-toxicity",
        labelAr: "أخطار ارتفاع الزنك الخمسة",
        badgeEn: "Elevated Zinc Side Effects",
        duration: 8,
        focus: { cx: 0.58, cy: 0.36, scale: 1.28 },
        highlightTargetId: "az-zinc",
        defaultParam: 85,
        seeIq: "الاستعمال المفرط لأنبوبة اللاصق يرفع الزنك بالدم ويأذي الأعصاب ونخاع العظم.",
        whyIq: "ابتلاع كميات مفرطة من اللواصق الحاوية عالزنك يسبب سمية عصبية ودموية خطيرة.",
        tipIq: "الـ 5 مضاعفات: <mark class=\"hl-exam\">Elevated Zinc</mark> + Nerve damage + <mark class=\"hl-warn\">Paresthesia</mark> + Anemia + Bone marrow failure.",
        tipEn: "Side effects: High Zinc + Nerve damage + Arms/legs paresthesia + Anemia + Bone marrow failure."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const crPt = toPx(0.40, 0.46);
      const pwPt = toPx(0.56, 0.48);
      h2.drawShockRings(ctx, crPt.x, crPt.y, t, 14 + f * 12, "#2DD4BF");
      h2.drawShockRings(ctx, pwPt.x, pwPt.y, t, 24 - f * 10, "#FBBF24");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, crPt.x - 16, crPt.y - 26, `Cream -> Max (${Math.round(45 + f * 55)}%)`, "#2DD4BF");
        h2.drawCanvasPill(ctx, pwPt.x + 20, pwPt.y + 26, `Powder Down (${Math.round(98 - f * 58)}%)`, "#FBBF24");
      }
    }
  },

  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-vacuum-hyperplasia",
    imageUrl: IMG_PALATE,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية لسقف الحلق البشري توضح منطقة الحنك الصلب المعرضة للتضخم مع غرف الشفط القديمة",
    hudTitleAr: "جهاز التفريغ القديم (Vacuum Device) وتضخم سقف الحلق",
    hudBadgeEn: "Suction Chamber & Hyperplasia",
    interactiveParam: {
      labelAr: "شدة الشفط بالضغط السالب وتأثيرها على الحنك",
      minLabel: "طبيعي بدون غرفة 0%",
      maxLabel: "شفط قوي مزمن 100%",
      defaultVal: 78,
      formatReadout: (val) => {
        if (val >= 60) return { text: `شفط ${val}% · خطر عالي لحدوث Palatal Hyperplasia`, tone: "bad" };
        if (val >= 25) return { text: `شفط ${val}% · وذمة وتهيج بالغشاء المخاطي`, tone: "warn" };
        return { text: `شفط ${val}% · حنك سليم بدون جهاز تفريغ`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.50, y: 0.66 },
      p1: { x: 0.50, y: 0.44 },
      handleLabel: "اسحب لقياس موضع غرفة الشفط وسط الحنك"
    },
    targets: [
      {
        id: "vh-chamber",
        posPct: { x: 50, y: 54 },
        titleEn: "Palatal Hyperplasia Risk Zone",
        labelAr: "منطقة خطر تضخم الحنك المرضي",
        descIq: "وسط سقف الحلق السليم هذا يتضخم مرضياً (palatal hyperplasia) لو انحطت غرفة شفط أو قرص مطاط.",
        syncKeywords: ["palatal hyperplasia", "avoided now"],
        color: "#F87171"
      },
      {
        id: "vh-neg",
        posPct: { x: 50, y: 36 },
        titleEn: "Suction Chamber / Rubber Disk Zone",
        labelAr: "موضع نافذة الحنك القديمة (Negative Pressure)",
        descIq: "بالماضي استعملوا suction chamber / rubber disk / palatal window لخلق ضغط سالب يزيد الثبات.",
        syncKeywords: ["suction chamber", "rubber disk", "palatal window", "negative pressure"],
        color: "#38BDF8"
      },
      {
        id: "vh-healthy",
        posPct: { x: 50, y: 74 },
        titleEn: "Healthy Uninvolved Posterior Palate",
        labelAr: "الغشاء المخاطي السليم بالخلف",
        descIq: "النسيج الطبيعي يبقى سليماً بدون أجهزة تفريغ فلهذا ترك الأطباء هذه الطريقة.",
        syncKeywords: ["In the past", "increase retention"],
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-palatal-hyperplasia",
        labelAr: "تأثير غرفة الشفط على وسط الحنك",
        badgeEn: "Avoided Due to Palatal Hyperplasia",
        duration: 8,
        focus: { cx: 0.50, cy: 0.54, scale: 1.24 },
        highlightTargetId: "vh-chamber",
        defaultParam: 88,
        seeIq: "الحنك الصلب بالوسط هو المنطقة اللي تنسحب للداخل لو استُعملت غرفة الشفط القديمة وتصير بيها hyperplasia.",
        whyIq: "الضغط السالب المزمن بغرفة الشفط يسحب الأنسجة ويسبب تضخم نسيجي مرضي فلهذا انترك الجهاز.",
        tipIq: "سؤال امتحان مضمون: تُتجنب حالياً بسبب قدرتها على إحداث <mark class=\"hl-exam\">palatal hyperplasia</mark>.",
        tipEn: "Avoided now due to potency for creating palatal hyperplasia."
      },
      {
        id: "sc-suction-past",
        labelAr: "آلية الضغط السالب بالماضي",
        badgeEn: "Past Suction Chamber / Disk",
        duration: 8,
        focus: { cx: 0.50, cy: 0.46, scale: 1.18 },
        highlightTargetId: "vh-neg",
        defaultParam: 46,
        seeIq: "منطقة الوسط كانت تُترك مجوفة بنافذة الحنك أو قرص المطاط لصنع ضغط سالب وقتي.",
        whyIq: "الهدف القديم جان خلق منطقة negative pressure تثبت الطقم ميكانيكياً بسقف الحلق.",
        tipIq: "الأسماء البديلة الثلاثة: <mark class=\"hl-def\">Suction chamber / Rubber disk / Palatal window</mark>.",
        tipEn: "Vacuum device alternative names: suction chamber or rubber disk or palatal window."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const les = toPx(0.50, 0.54);
      h2.drawShockRings(ctx, les.x, les.y, t, 18 + f * 12, "#F87171");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, les.x, les.y - 32, f >= 0.55 ? "Palatal Hyperplasia Risk" : "Old Negative Pressure Zone", "#F87171");
      }
    }
  },

  "p9-t2": {
    topicId: "p9-t2",
    simId: "p9-muscular-neutral-zone",
    imageUrl: IMG_MOUTH_SULCUS,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية داخل الفم توضح المنطقة المحايدة بين اللسان من الداخل والخدين والشفة من الخارج",
    hudTitleAr: "المنطقة المحايدة (Neutral Zone) وشروط التثبيت العضلي",
    hudBadgeEn: "Muscular Neutral Zone",
    interactiveParam: {
      labelAr: "تمركز الأسنان داخل الـ Neutral Zone وتوازن القوى",
      minLabel: "منحرف للسان أو الخد 0%",
      maxLabel: "متعادل وسط المنطقة المحايدة 100%",
      defaultVal: 86,
      formatReadout: (val) => {
        if (val >= 65) return { text: `توازن ${val}% · قوى اللسان والخد متعادلة تماماً`, tone: "ok" };
        if (val >= 35) return { text: `توازن ${val}% · ضغط جانبي متوسط يخل الثبات`, tone: "warn" };
        return { text: `توازن ${val}% · الأسنان خارج المنطقة المحايدة`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.56 },
      p1: { x: 0.50, y: 0.56 },
      handleLabel: "اسحب بين الخد واللسان لتحديد المنطقة المحايدة"
    },
    targets: [
      {
        id: "nz-zone",
        posPct: { x: 35, y: 66 },
        titleEn: "Neutral Zone Arch Corridor",
        labelAr: "الممر المحايد (Neutral Zone)",
        descIq: "المنطقة اللي تتساوى بيها قوة دفع اللسان من الداخل ويا قوة الخدود والشفايف من الخارج.",
        syncKeywords: ["neutral zone", "between the cheeks and tongue"],
        color: "#2DD4BF"
      },
      {
        id: "nz-cheek",
        posPct: { x: 24, y: 54 },
        titleEn: "Buccinator / Modiolus / Orbicularis",
        labelAr: "الضغط الخارجي للخد وزاوية الفم",
        descIq: "الـ buccinator و orbicularis oris و modiolus تضغط عالسطح المصقول من الخارج فتثبت الطقم.",
        syncKeywords: ["Modiolus", "Buccinator", "Orbicularis oris"],
        color: "#38BDF8"
      },
      {
        id: "nz-ext",
        posPct: { x: 50, y: 76 },
        titleEn: "Max Proper Extension & Occlusal Plane",
        labelAr: "أقصى امتداد سليم ومستوى الإطباق",
        descIq: "قاعدة الطقم تغطي أكبر مساحة بدون أذية الأنسجة المحيطة ويكون الـ occlusal plane بمستواه الصحيح.",
        syncKeywords: ["maximum area possible", "occlusal plane"],
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-neutral-balance",
        labelAr: "توازن اللسان والخد بالمنطقة المحايدة",
        badgeEn: "Tongue vs Cheek Equilibrium",
        duration: 8,
        focus: { cx: 0.48, cy: 0.60, scale: 1.12 },
        highlightTargetId: "nz-zone",
        defaultParam: 86,
        seeIq: "الحيز الموجود فوق الحافة السفلية بين اللسان بالوسط ومخاطية الخد والشفة من بره هو الـ Neutral Zone.",
        whyIq: "لما الأسنان تتصف بالـ neutral zone والسطح المصقول يتصمم صح فالعضلات تنطينا قوة ثبات إضافية.",
        tipIq: "شرطا القوى الإضافية: الأسنان بالـ <mark class=\"hl-exam\">neutral zone</mark> + تشكيل الـ polished surfaces صح.",
        tipEn: "Muscular retention requires teeth in neutral zone + properly contoured polished surfaces."
      },
      {
        id: "sc-3-conditions",
        labelAr: "الشروط الثلاثة للفعالية العضلية",
        badgeEn: "3 Conditions for Retention",
        duration: 8,
        focus: { cx: 0.50, cy: 0.54, scale: 1.06 },
        highlightTargetId: "nz-ext",
        defaultParam: 76,
        seeIq: "تغطية أكبر مساحة سليمة بالدهليز مع بقاء مستوى الإطباق منتصف الفم يحققان شروط الثبات العضلي.",
        whyIq: "إذا ارتفع أو نزل مستوى الإطباق أو قصرت الحافة ما تگدر العضلات تمسك الطقم بفعالية.",
        tipIq: "الشروط الـ 3: <mark class=\"hl-exam\">Max proper extension</mark> + <mark class=\"hl-exam\">Correct occlusal plane</mark> + <mark class=\"hl-exam\">Neutral zone</mark>.",
        tipEn: "3 conditions: max healthy base extension + correct occlusal plane level + arch in neutral zone."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const balCol = st.paramVal >= 65 ? "#2DD4BF" : "#F87171";
      const cheek = toPx(0.24, 0.56);
      const nzL = toPx(0.35, 0.66);
      const tongue = toPx(0.50, 0.62);
      h2.drawFlowTrack(ctx, [cheek, nzL], t, "#38BDF8", { width: 2.5, showTip: true });
      h2.drawFlowTrack(ctx, [tongue, nzL], t, "#FBBF24", { width: 2.5, showTip: true });
      h2.drawShockRings(ctx, nzL.x, nzL.y, t, 20, balCol);
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, nzL.x, nzL.y - 28, "Neutral Zone Balance", balCol);
      }
    }
  },

  "p10-t1": {
    topicId: "p10-t1",
    simId: "p10-three-muscles",
    imageUrl: IMG_MOUTH_SULCUS,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية داخل الفم توضح العضلات الثلاث المؤثرة بالثبات: الخد والشفة واللسان",
    hudTitleAr: "العضلات الثلاث المؤثرة بالثبات والتحكم باللعاب",
    hudBadgeEn: "Buccinator / Orbicularis Oris / Tongue",
    interactiveParam: {
      labelAr: "دقة امتداد الحافة وتناغم العضلات الثلاث",
      minLabel: "امتداد خاطئ (تسرب) 0%",
      maxLabel: "تقارب دقيق مضبوط 100%",
      defaultVal: 86,
      formatReadout: (val) => {
        if (val >= 65) return { text: `دقة ${val}% · ضبط جريان اللعاب وتثبيت نشط`, tone: "ok" };
        if (val >= 35) return { text: `دقة ${val}% · تسرب جزئي تحت الحافة`, tone: "warn" };
        return { text: `دقة ${val}% · دخول لعاب وهواء وفقدان الثبات`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.56 },
      p1: { x: 0.76, y: 0.56 },
      handleLabel: "اسحب لمتابعة تماس عضلتي الخد واللسان"
    },
    targets: [
      {
        id: "m3-bucc",
        posPct: { x: 23, y: 54 },
        titleEn: "Buccinator Muscle (Cheeks)",
        labelAr: "عضلة الخد المبوقة (Buccinators)",
        descIq: "تضبط الحافة الخدية الخلفية وتتحكم بتدفق اللعاب لتوسيع المساحة الفعالة للثبات.",
        syncKeywords: ["Buccinators"],
        color: "#2DD4BF"
      },
      {
        id: "m3-orb",
        posPct: { x: 50, y: 88 },
        titleEn: "Orbicularis Oris (Lips)",
        labelAr: "العضلة الدويرية الفموية (Orbicularis Oris)",
        descIq: "تستقر على الجناح الشفوي الأمامي وتغلق الطقم من الأمام لمنع دخول الهواء واللعاب الزايد.",
        syncKeywords: ["orbicularis oris", "lip"],
        color: "#38BDF8"
      },
      {
        id: "m3-tongue",
        posPct: { x: 50, y: 60 },
        titleEn: "Muscles of Tongue & Active Fixation",
        labelAr: "عضلات اللسان وتثبيته النشط",
        descIq: "ثالث العضلات الثلاث وتمنع تسرب الهواء واللعاب عبر التلامس الدقيق ويا الأسطح البيئية.",
        syncKeywords: ["muscle of tongue", "Active muscle fixation", "flow of saliva"],
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-accurate-saliva",
        labelAr: "التقارب الدقيق وضبط اللعاب",
        badgeEn: "Accurate Approximation",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.08 },
        highlightTargetId: "m3-tongue",
        defaultParam: 88,
        seeIq: "اللسان بالوسط والشفة السفلية والعلوية بالأمام والخدان بالجانبين هي العضلات الثلاث المذكورة بالمحاضرة.",
        whyIq: "السيطرة على جريان اللعاب تزيد المساحة الفعالة للثبات وتحقق الـ active muscle fixation.",
        tipIq: "العضلات الثلاثة بالاسم: <mark class=\"hl-class\">Buccinators + Orbicularis oris + Muscle of tongue</mark>.",
        tipEn: "3 muscles: Buccinators + orbicularis oris + tongue muscles control saliva flow for retention."
      },
      {
        id: "sc-inaccurate-air",
        labelAr: "الامتداد الخاطئ ودخول الهواء",
        badgeEn: "Inaccurate Extension Leak",
        duration: 8,
        focus: { cx: 0.50, cy: 0.72, scale: 1.24 },
        highlightTargetId: "m3-orb",
        defaultParam: 22,
        seeIq: "الحافة القصيرة بالدهليز الشفوي تفتح مسافة يدخل منها لعاب زايد وهواء تحت الطقم.",
        whyIq: "الامتداد غير الدقيق يكسر الـ seal ويسمح بدخول لعاب زايد وهواء فيسقط الطقم.",
        tipIq: "الـ <mark class=\"hl-warn\">Inaccurate extension</mark> يسمح بدخول increased saliva & air = loss of retention.",
        tipEn: "Inaccurate extension lets extra saliva and air enter beneath denture causing retention loss."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.45 ? "#2DD4BF" : "#F87171";
      const bucc = toPx(0.23, 0.54);
      const tongue = toPx(0.50, 0.60);
      const orb = toPx(0.50, 0.88);
      h2.drawFlowTrack(ctx, [bucc, tongue], t, col, { width: 2.5, reciprocate: true });
      h2.drawShockRings(ctx, orb.x, orb.y, t, 18, "#38BDF8");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, orb.x, orb.y - 24, "Orbicularis Oris Seal", "#38BDF8");
        h2.drawCanvasPill(ctx, bucc.x + 14, bucc.y - 24, "Buccinator", "#2DD4BF");
      }
    }
  },

  "p10-t2": {
    topicId: "p10-t2",
    simId: "p10-surgical-factors",
    imageUrl: IMG_MOUTH_SULCUS,
    supportsXray: false,
    imageAlt: "صورة سريرية حقيقية داخل الفم توضح عمق الدهليز والحافة السنخية ومنطقة الحدبة الفكية الخلفية",
    hudTitleAr: "العوامل الجراحية الثلاثة (Vestibuloplasty / Tuberoplasty / Ridge Augmentation)",
    hudBadgeEn: "Pre-Prosthetic Surgical Factors",
    interactiveParam: {
      labelAr: "الارتفاع المكتسب للحافة السنخية وعمق الدهليز",
      minLabel: "حافة متآكلة قبل الجراحة 0%",
      maxLabel: "بعد الترميم الجراحي 100%",
      defaultVal: 82,
      formatReadout: (val) => {
        if (val >= 65) return { text: `كسب تشريحي ${val}% · دهليز عميق وعظم كافي للثبات`, tone: "ok" };
        if (val >= 35) return { text: `كسب تشريحي ${val}% · تحسن متوسط بمساحة التحمل`, tone: "warn" };
        return { text: `كسب تشريحي ${val}% · دهليز ضحل وحافة ممسوحة تحتاج جراحة`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.50, y: 0.86 },
      p1: { x: 0.50, y: 0.72 },
      handleLabel: "اسحب لقياس عمق الدهليز وارتفاع الحافة"
    },
    targets: [
      {
        id: "sf-vest",
        posPct: { x: 50, y: 82 },
        titleEn: "1) Vestibuloplasty",
        labelAr: "1- تعميق الدهليز (Vestibuloplasty)",
        descIq: "تعميق الميزاب الدهليزي وإزاحة ارتباط العضلات لزيادة مساحة وطول جناح الطقم.",
        syncKeywords: ["Vestibuloplasty"],
        color: "#2DD4BF"
      },
      {
        id: "sf-tubero",
        posPct: { x: 28, y: 36 },
        titleEn: "2) Tuberoplasty",
        labelAr: "2- تجميل الحدبة الخلفية (Tuberoplasty)",
        descIq: "إصلاح جراحي لمنطقة الـ maxillary tuberosity بالخلف لتوفير مجال للغلق وارتفاع إطباقي مناسب.",
        syncKeywords: ["Tuberoplasty"],
        color: "#38BDF8"
      },
      {
        id: "sf-aug",
        posPct: { x: 50, y: 31 },
        titleEn: "3) Ridge Augmentation",
        labelAr: "3- ترقيع وتكبير الحافة (Ridge Augmentation)",
        descIq: "زيادة ارتفاع وعرض العظم السنخي المتآكل بشدة ليتمكن الطقم من الحصول على ثبات واستقرار.",
        syncKeywords: ["Ridge augmentation"],
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-vestibuloplasty",
        labelAr: "تعميق الدهليز وترميم الحافة",
        badgeEn: "Vestibuloplasty & Augmentation",
        duration: 8,
        focus: { cx: 0.50, cy: 0.72, scale: 1.24 },
        highlightTargetId: "sf-vest",
        defaultParam: 86,
        seeIq: "الميزاب الدهليزي النظيف العميق بالأسفل يتيح للـ labial & buccal flange الامتداد لعمق مثالي.",
        whyIq: "من يكون الدهليز ضحل والعضلات شادة فالجراحة توسع مساحة التحمل وتحرر حواف الطقم.",
        tipIq: "الجراحات الـ 3: <mark class=\"hl-class\">1- Vestibuloplasty</mark> و <mark class=\"hl-class\">2- Tuberoplasty</mark> و <mark class=\"hl-class\">3- Ridge augmentation</mark>.",
        tipEn: "Surgical factors: 1) Vestibuloplasty 2) Tuberoplasty 3) Ridge augmentation."
      },
      {
        id: "sc-tuberoplasty",
        labelAr: "منطقة الحدبة الفكية الخلفية (Tuberoplasty)",
        badgeEn: "Posterior Tuberoplasty Area",
        duration: 8,
        focus: { cx: 0.42, cy: 0.36, scale: 1.28 },
        highlightTargetId: "sf-tubero",
        defaultParam: 76,
        seeIq: "الزاوية الخلفية العلوية بالصورة هي محل الـ tuberoplasty لو كانت متضخمة أو قريبة من السفلي.",
        whyIq: "تعديل الحدبة الفكية يفتح المسافة الخلفية اللازمة لامتداد القاعدتين بدون تداخل.",
        tipIq: "العامل الخامس بالثبات هو <mark class=\"hl-class\">Surgical factor</mark> عبر 3 عمليات رئيسية.",
        tipEn: "Tuberoplasty reshapes maxillary tuberosity while augmentation restores resorbed ridge height."
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const vestA = toPx(0.32, 0.82);
      const vestB = toPx(0.68, 0.82);
      const augPt = toPx(0.50, 0.31);
      const tubPt = toPx(0.28, 0.36);
      h2.drawFlowTrack(ctx, [vestA, toPx(0.50, 0.86), vestB], t, f >= 0.45 ? "#2DD4BF" : "#F87171", { width: 2.8, reciprocate: true });
      h2.drawShockRings(ctx, augPt.x, augPt.y, t, 18, "#FBBF24");
      h2.drawShockRings(ctx, tubPt.x, tubPt.y, t, 16, "#38BDF8");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.50, 0.88).x, toPx(0.50, 0.88).y - 26, "Vestibuloplasty Sulcus", "#2DD4BF");
      }
    }
  }
};
