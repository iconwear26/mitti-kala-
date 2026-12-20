import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../data/storeConfig';

function detectHindiIntent(text) {
  if (/[\u0900-\u097F]/.test(text)) return true;
  const hinglishWords = [
    'kya',
    'hai',
    'kitne',
    'rate',
    'batao',
    'chahiye',
    'bhaiya',
    'kaise',
    'mitti',
    'kullad',
    'kulhad',
    'gamla',
    'handi',
    'bhej',
    'order',
    'karna',
    'namaste',
    'haan',
    'thok',
    'sasta',
  ];
  const lower = text.toLowerCase();
  return hinglishWords.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower));
}

export function generateAssistantReply(userMessage, uiLang = 'en') {
  const text = (userMessage || '').trim();
  const lower = text.toLowerCase();
  const useHindi = uiLang === 'hi' || detectHindiIntent(text);

  // Greeting
  if (/^(hi|hello|hey|namaste|namaskar|hlo|राम राम|नमस्ते)\b/i.test(lower)) {
    return {
      text: useHindi
        ? `नमस्ते! ${STORE_CONFIG.brandName.hi} में आपका स्वागत है। मैं आपका AI असिस्टेंट हूँ — कुल्हड़ के थोक रेट, मिट्टी की हांडी, गमले, सजावटी फाउंटेन या ऑर्डर से जुड़ा कोई भी सवाल पूछें!`
        : `Namaste! Welcome to ${STORE_CONFIG.brandName.en}. Ask me about designer kullad bulk pricing, terracotta cookware, garden planters, clay care tips, or delivery details!`,
      products: PRODUCTS.slice(0, 2),
    };
  }

  // Wholesale / Bulk inquiry
  if (/(bulk|wholesale|thok|cafe|tapri|wedding|shaadi|shadi|500|1000|2.40|2.60|3.00|थोक|शादी|कैफे)/i.test(lower)) {
    const kulladMatches = PRODUCTS.filter((p) => p.category === 'kullads').slice(0, 3);
    return {
      text: useHindi
        ? `थोक (Wholesale) चाय कुल्हड़ सीधे कारीगर रेट पर उपलब्ध हैं:\n• क्लासिक / फ्लूटेड कुल्हड़: ₹2.40 से ₹2.90 प्रति पीस\n• ईंट/ब्रिक व डायमंड जाली कुल्हड़: ₹3.00 से ₹3.20 प्रति पीस\n\n500 से 50,000+ पीस तक पूरे भारत में सुरक्षित ट्रांसपोर्ट से सप्लाई होती है। तुरंत कोटेशन के लिए WhatsApp करें: ${STORE_CONFIG.phone}`
        : `Our direct kiln wholesale rates for Chai Kullads start from:\n• Classic & Fluted Kullads: ₹2.40 – ₹2.90/pc\n• Brick & Diamond Jaali Designer Kullads: ₹3.00 – ₹3.20/pc\n\nWe supply 500 to 50,000+ pieces pan-India for cafes, halwais & weddings. Call or WhatsApp ${STORE_CONFIG.phone} for an instant quote!`,
      products: kulladMatches,
    };
  }

  // Delivery / Shipping / COD / UPI / Contact
  if (/(deliver|shipping|cod|cash|upi|payment|price|contact|phone|number|call|whatsapp|डिलीवरी|पेमेंट|नंबर)/i.test(lower)) {
    return {
      text: useHindi
        ? `₹${STORE_CONFIG.freeShippingThreshold} से ऊपर के ऑर्डर पर डिलीवरी बिल्कुल मुफ़्त है (वरना ₹${STORE_CONFIG.shippingCharge} सुरक्षित पैकिंग शुल्क)। हम Cash on Delivery (COD) और UPI (${STORE_CONFIG.upiId}) दोनों स्वीकार करते हैं। सीधे बात करने के लिए कॉल/WhatsApp करें: ${STORE_CONFIG.phone}`
        : `We offer FREE doorstep delivery on orders above ₹${STORE_CONFIG.freeShippingThreshold} (otherwise ₹${STORE_CONFIG.shippingCharge} eco-safe packaging). Both Cash on Delivery (COD) and UPI (${STORE_CONFIG.upiId}) are accepted. Direct support: ${STORE_CONFIG.phone}.`,
      products: [],
    };
  }

  // Clay care / seasoning
  if (/(care|clean|wash|season|oil|crack|use|bhigo|साफ|इस्तेमाल|धो|तेल)/i.test(lower)) {
    return {
      text: useHindi
        ? `मिट्टी के बर्तन पहली बार इस्तेमाल करने के 3 आसान नियम:\n1) नई हांडी या कुल्हड़ को 6–12 घंटे साफ पानी में भिगोएँ।\n2) रसोई की हांडी को सुखाकर अंदर हल्का सरसों का तेल लगाएँ और धीमी आँच पर गरम करें।\n3) केमिकल साबुन की जगह बेसन, बेकिंग सोडा या गुनगुने पानी से साफ करें।`
        : `3 quick steps before first use:\n1) Soak new clay handis or kullads in clean water for 6–12 hours.\n2) Dry cookware, lightly coat inside with mustard oil, and warm on low flame.\n3) Wash with warm water, baking soda, or besan instead of harsh dish soap.`,
      products: PRODUCTS.filter((p) => p.category === 'cookware').slice(0, 2),
    };
  }

  // Search matching across all products
  const tokens = lower.split(/\s+/).filter((t) => t.length > 2);
  const scored = PRODUCTS.map((p) => {
    const hay = `${p.name.en} ${p.name.hi} ${p.shortDesc.en} ${p.shortDesc.hi} ${p.category}`.toLowerCase();
    let score = 0;
    for (const tk of tokens) {
      if (hay.includes(tk)) score += 2;
    }
    if (/kullad|kulhad|chai|cup|tea|kettle|lassi|कुल्हड़|चाय|केतली|लस्सी/.test(lower) && p.category === 'kullads') score += 3;
    if (/handi|cook|casserole|pan|dahi|bowl|रोटी|हांडी|बर्तन|दही/.test(lower) && p.category === 'cookware') score += 3;
    if (/gamla|plant|pot|flower|garden|गमला|पौधा/.test(lower) && p.category === 'planters') score += 3;
    if (/fountain|statue|murti|buddha|gullak|decor|फाउंटेन|मूर्ति|गुल्लक|सजावट/.test(lower) && p.category === 'decor') score += 3;
    if (/chillum|scrub|foot|jhama|kalash|चिलम|झांवा/.test(lower) && p.category === 'utility') score += 3;
    return { p, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.p);

  if (scored.length > 0) {
    return {
      text: useHindi
        ? `आपकी ज़रूरत के हिसाब से ये शुद्ध मिट्टी के आइटम सबसे बेहतरीन हैं — आप नीचे से सीधे बैग में जोड़ सकते हैं:`
        : `Here are the best handcrafted clay matches for you — you can view details or add them straight to your bag:`,
      products: scored,
    };
  }

  // Helpful fallback
  return {
    text: useHindi
      ? `हमारे पास डिज़ाइनर कुल्हड़, चाय केतली सेट, मिट्टी हांडी व स्टील-रिम कैसरोल, गमले, वाटर फाउंटेन, गुल्लक और मूर्तियाँ उपलब्ध हैं। आप किस आइटम की कीमत या जानकारी जानना चाहते हैं? आप चाहें तो ${STORE_CONFIG.phone} पर सीधे WhatsApp भी कर सकते हैं।`
      : `We craft designer kullads, tea kettle sets, mitti cooking handis & casseroles, garden planters, water fountains, gullaks, and decor idols. Tell me what you're looking for, or reach us directly on WhatsApp at ${STORE_CONFIG.phone}!`,
    products: PRODUCTS.slice(0, 2),
  };
}
