const translations = {
  ar: {
    navFeatures: "الميزات",
    navCompare: "مجاني vs مدفوع",
    navPricing: "الأسعار",
    navFaq: "الأسئلة",
    navDownload: "تحميل",
    heroPill: "v2026.12 • Windows 10 / 11 • نسخة محمولة • 5 لغات",
    heroTitle: "الحقيبة الشاملة لصيانة وتجهيز ويندوز <span>للمستخدمين والفنيين</span>",
    heroSub: "ثبّت أكثر من 204 برنامج بصمت، وراقب حرارة العتاد، وافحص أمان النظام، واصنع نسخ Windows ISO مخصصة مع $OEM$، وقدّم تقارير احترافية بشعار ورشتك.",
    btnDownloadFree: "تحميل المجاني (Windows x64)",
    btnGetPro: "الحصول على ترخيص Pro",
    statApps: "برنامج صامت",
    statCats: "فئة منظمة",
    statLangs: "لغات (مع العربية)",
    statOffline: "تفعيل أوفلاين",
    featTitle: "كل ما تحتاجه بعد فورمات ويندوز في مكان واحد",
    f1Title: "تثبيت البرامج الصامت",
    f1Desc: "أكثر من 204 برنامجاً في 22 فئة تشمل المحاكيات، والبرمجة، والمتصفحات، والخصوصية، مع التحقق من SHA-256.",
    f2Title: "فحص الأمان والتحسينات",
    f2Desc: "يفحص Defender وSMB1 وRDP وUAC وBitLocker وSecure Boot والمنافذ المفتوحة، مع تحسينات مصنفة حسب الخطورة.",
    f3Title: "Win Creator + $OEM$ ISO",
    f3Desc: "توليد autounattend.xml، وتجاوز فحوصات TPM، وتعديل install.wim، ودمج البرنامج للتثبيت التلقائي بعد الفورمات.",
    f4Title: "العتاد والصحة الحية",
    f4Desc: "معلومات CPU-Z مفصلة، ورسوم حية للمعالج والرام والحرارة، وصحة أقراص S.M.A.R.T، وتقرير البطارية، وفحص البكسلات.",
    f5Title: "تقارير الفني للزبائن",
    f5Desc: "إنشاء تقارير HTML/PDF احترافية بشعار الورشة تتضمن اسم الزبون ومؤشر الصحة والأمان والتغييرات المنفّذة.",
    f6Title: "تراخيص مقفولة ببصمة الجهاز",
    f6Desc: "مفاتيح RSA-SHA256 موقّعة رقمياً ومرتبطة بـ Device ID — تعمل أوفلاين 100% بعد الفورمات بدون إنترنت.",
    cmpTitle: "مقارنة النسخة المجانية والمدفوعة (Pro)",
    cmpColFeat: "الميزة",
    rPersonal: "شخصي",
    priceTitle: "أسعار واضحة بدون اشتراكات قسرية",
    pFreeTitle: "المجاني (Free)",
    pFreeSub: "للاستخدام الشخصي والمنزلي للأبد",
    pYearTitle: "Pro — سنة واحدة",
    pYearSub: "جهاز واحد • مرتبط ببصمة الجهاز • أوفلاين",
    pLifeTitle: "Pro — مدى الحياة",
    pLifeSub: "جهاز واحد • دفعة واحدة بدون اشتراك",
    bestValue: "الأكثر طلباً",
    btnBuyYear: "شراء ترخيص سنة",
    btnBuyLife: "شراء ترخيص دائم",
    faqTitle: "الأسئلة الشائعة",
    q1: "أين أجد رمز الجهاز (Device ID)؟",
    a1: "افتح KingSetup Pro ← اضغط على شارة FREE (أو الإعدادات ⚙ ← License) ← اضغط Copy Device ID ثم الصقه عند الدفع.",
    q2: "كيف يتم الدفع وتوليد مفتاح التفعيل؟",
    a2: "أدخل رمز جهازك (Device ID) ثم اضغط للمتابعة عبر بوت تيليجرام الرسمي؛ بعد إتمام الدفع وتأكيده، يوقّع خادمنا الآمن مفتاح KSPRO1 مرتبطاً برمز جهازك عبر RSA-SHA256 ويرسله لك مباشرة في الخاص.",
    q3: "هل يعمل التفعيل بدون إنترنت بعد الفورمات؟",
    a3: "نعم! التحقق يتم محلياً 100% باستخدام المفتاح العام المدمج داخل البرنامج دون حاجة للاتصال بالإنترنت.",
    modalNote: "سيتم قفل مفتاح الترخيص رقمياً على رمز الجهاز (Device ID) أدناه وإرساله لك عبر بوت تيليجرام الرسمي بعد الدفع.",
    lblName: "الاسم الكامل / اسم الورشة (اختياري)",
    lblEmail: "البريد الإلكتروني (اختياري)",
    lblDevice: "رمز الجهاز Device ID * (من داخل KingSetup Pro)",
    btnProceedPay: "المتابعة للدفع عبر بوت تيليجرام ✈"
  }
};

const originalEn = {};
document.querySelectorAll("[data-i18n]").forEach(el => {
  originalEn[el.dataset.i18n] = el.innerHTML;
});

let currentLang = "en";
const langBtn = document.getElementById("langToggle");
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = currentLang === "en" ? "العربية" : "English";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = currentLang === "ar" ? (translations.ar[key] || originalEn[key]) : originalEn[key];
  });
});

// Checkout Modal & Device ID live formatting / validation
const modal = document.getElementById("checkoutModal");
const modalTitle = document.getElementById("modalPlanTitle");
const deviceInput = document.getElementById("custDeviceId");
const deviceHint = document.getElementById("deviceIdHint");
const resultBox = document.getElementById("checkoutResult");
let selectedPlan = "pro-lifetime";
let tgUserId = "";
let refCode = "";
// Put your exact Telegram bot username (without @) here!
const TELEGRAM_BOT_USERNAME = "kingsetup_Pro_bot";
// Optional: only set this if you later connect a direct card webhook server (e.g. Paddle / Polar / Stripe)
const PAYMENT_API_BASE = "";

// Pre-fill plan, Device ID, Telegram user, and referral code from URL (?plan=pro-year&device=...&tg=...&ref=...)
const params = new URLSearchParams(window.location.search);
if (params.get("tg")) tgUserId = params.get("tg");
if (params.get("ref")) refCode = params.get("ref");
if (params.get("device")) {
  deviceInput.value = params.get("device").toUpperCase();
}
if (params.get("plan")) {
  const targetPlan = params.get("plan");
  const matchBtn = document.querySelector(`.buy-btn[data-plan="${targetPlan}"]`);
  if (matchBtn) {
    selectedPlan = targetPlan;
    modalTitle.textContent = matchBtn.dataset.label;
    modal.classList.remove("hidden");
  }
}

document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedPlan = btn.dataset.plan;
    modalTitle.textContent = btn.dataset.label;
    resultBox.classList.add("hidden");
    modal.classList.remove("hidden");
  });
});

document.getElementById("closeModal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });

const hwidRegex = /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/;
deviceInput.addEventListener("input", () => {
  const hex = deviceInput.value.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 16);
  const parts = hex.match(/.{1,4}/g) || [];
  deviceInput.value = parts.join("-");
  if (hwidRegex.test(deviceInput.value)) {
    deviceHint.textContent = "✓ Valid Device ID format";
    deviceHint.className = "hint ok";
  } else {
    deviceHint.textContent = "Format: XXXX-XXXX-XXXX-XXXX";
    deviceHint.className = "hint err";
  }
});

document.getElementById("checkoutForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const deviceId = deviceInput.value.trim().toUpperCase();

  if (!hwidRegex.test(deviceId)) {
    deviceHint.textContent = "Please enter a valid Device ID (XXXX-XXXX-XXXX-XXXX).";
    deviceHint.className = "hint err";
    return;
  }

  if (PAYMENT_API_BASE) {
    try {
      const resp = await fetch(`${PAYMENT_API_BASE}/api/create-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, plan: selectedPlan, deviceId, tgUserId, refCode })
      });
      const data = await resp.json();
      if (resp.ok && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      resultBox.classList.remove("hidden");
      resultBox.innerHTML = `<strong>Checkout error:</strong> ${data.error || "Unable to start payment."}`;
      return;
    } catch (err) {
      resultBox.classList.remove("hidden");
      resultBox.innerHTML = `<strong>Network error:</strong> ${err.message}`;
      return;
    }
  }

  // Primary checkout flow: open official Telegram Bot with plan + Device ID pre-filled!
  const planCode = selectedPlan === "pro-year" ? "year" : "life";
  const devHex = deviceId.replace(/-/g, "");
  const botStartParam = `buy_${planCode}_${devHex}`;
  const botUrl = `https://t.me/${encodeURIComponent(TELEGRAM_BOT_USERNAME)}?start=${botStartParam}`;
  const planText = selectedPlan === "pro-year" ? "Pro — 1 Year ($10)" : "Pro — Lifetime ($50)";
  const isAr = currentLang === "ar";

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = isAr
    ? `<strong>✅ تم تجهيز طلبك!</strong><br>` +
      `الخطة: <b>${planText}</b><br>` +
      `بصمة الجهاز: <code>${deviceId}</code><br><br>` +
      `<a href="${botUrl}" target="_blank" rel="noopener" class="btn btn-gold btn-block" style="display:inline-block;text-align:center;margin-top:6px;">✈ افتح بوت تيليجرام لإكمال الدفع</a>` +
      `<br><small class="muted">سيتم إنشاء طلبك تلقائياً برمز جهازك داخل المحادثة الخاصة بالبوت.</small>`
    : `<strong>✅ Your order is ready!</strong><br>` +
      `Plan: <b>${planText}</b><br>` +
      `Device ID: <code>${deviceId}</code><br><br>` +
      `<a href="${botUrl}" target="_blank" rel="noopener" class="btn btn-gold btn-block" style="display:inline-block;text-align:center;margin-top:6px;">✈ Open Telegram Bot &amp; Complete Payment</a>` +
      `<br><small class="muted">Your plan and Device ID will be pre-filled privately inside the bot chat.</small>`;

  window.open(botUrl, "_blank", "noopener");
});
