export const SERVICES_HI: Record<string, string> = {
  // authValidation.ts
  'At least 8 characters': 'कम से कम 8 अक्षर',
  'One uppercase letter': 'एक बड़ा अक्षर (uppercase)',
  'One number': 'एक संख्या',
  'One special character': 'एक विशेष वर्ण (special character)',

  // verificationValidation.ts
  'Files with "{ext}" extension are blocked for safety. InternShield never executes APKs, scripts, or archives.':
    'सुरक्षा के लिए "{ext}" एक्सटेंशन वाली फ़ाइलें ब्लॉक की गई हैं। InternShield कभी भी APK, स्क्रिप्ट या आर्काइव निष्पादित नहीं करता है।',
  'PDF, JPG, PNG, or DOCX': 'PDF, JPG, PNG, या DOCX',
  'JPG, PNG, or WEBP image': 'JPG, PNG, या WEBP छवि',
  'Unsupported file format ("{ext}"). Upload a {label} file.':
    'असमर्थित फ़ाइल प्रारूप ("{ext}")। कृपया {label} फ़ाइल अपलोड करें।',
  'The selected file is empty (0 bytes). Choose a valid file.':
    'चयनित फ़ाइल खाली है (0 बाइट्स)। एक मान्य फ़ाइल चुनें।',
  'File size ({size}) exceeds the 10 MB maximum limit.':
    'फ़ाइल का आकार ({size}) 10 MB की अधिकतम सीमा से अधिक है।',

  // authService.ts role metadata
  Student: 'छात्र',
  Recruiter: 'भर्तीकर्ता',
  'Placement Cell Officer': 'प्लेसमेंट सेल अधिकारी',
  'Placement Cell': 'प्लेसमेंट सेल',
  Administrator: 'प्रशासक',
  'Verify offers, job postings, recruiter messages, and lending apps.':
    'ऑफर, जॉब पोस्टिंग, भर्तीकर्ता संदेश और लोन ऐप की जांच करें।',
  'Apply for organization verification and publish verified openings.':
    'संगठन सत्यापन के लिए आवेदन करें और सत्यापित रिक्तियां प्रकाशित करें।',
  'Monitor anonymized campus trends, vet recruiters, and issue advisories.':
    'अनाम कैंपस रुझानों की निगरानी करें, भर्तीकर्ताओं की जांच करें और परामर्श जारी करें।',
  'Govern AI models, moderate reports, manage watchlists, and inspect audit logs.':
    'AI मॉडल नियंत्रित करें, रिपोर्ट की समीक्षा करें, वॉचलिस्ट प्रबंधित करें और ऑडिट लॉग जांचें।',

  // firebaseAuthService.ts error messages
  'Invalid email or password. Please verify your credentials and try again.':
    'अमान्य ईमेल या पासवर्ड। कृपया अपने विवरण की जांच करें और पुनः प्रयास करें।',
  'Please enter a valid email address.': 'कृपया एक मान्य ईमेल पता दर्ज करें।',
  'This account has been disabled. Contact an administrator for assistance.':
    'यह खाता अक्षम कर दिया गया है। सहायता के लिए प्रशासक से संपर्क करें।',
  'An account with this email address already exists. Try signing in instead.':
    'इस ईमेल पते से पहले से एक खाता मौजूद है। इसके बजाय साइन इन करने का प्रयास करें।',
  'Password is too weak. Choose a stronger password with at least 8 characters.':
    'पासवर्ड बहुत कमजोर है। कम से कम 8 अक्षरों वाला मजबूत पासवर्ड चुनें।',
  'Too many failed attempts. Access to this account has been temporarily restricted. Try again later or reset your password.':
    'बहुत अधिक असफल प्रयास। इस खाते तक पहुंच अस्थायी रूप से सीमित कर दी गई है। बाद में पुनः प्रयास करें या पासवर्ड रीसेट करें।',
  'Google sign-in was cancelled before completion. You can try again whenever you are ready.':
    'Google साइन-इन पूरा होने से पहले रद्द कर दिया गया। आप तैयार होने पर पुनः प्रयास कर सकते हैं।',
  'Your browser blocked the Google sign-in window. Please allow pop-ups for this site and try again.':
    'आपके ब्राउज़र ने Google साइन-इन विंडो को ब्लॉक कर दिया। कृपया इस साइट के लिए पॉप-अप की अनुमति दें और पुनः प्रयास करें।',
  'An account already exists with this email using a different sign-in method. Sign in with your original method.':
    'इस ईमेल से किसी अन्य साइन-इन विधि का उपयोग करके पहले से खाता मौजूद है। अपनी मूल विधि से साइन इन करें।',
  'This sign-in method is not enabled yet in Firebase Authentication. Enable it in Firebase Console → Authentication → Sign-in method.':
    'यह साइन-इन विधि अभी Firebase Authentication में सक्षम नहीं है। इसे Firebase Console → Authentication → Sign-in method में सक्षम करें।',
  'This domain is not authorized for Firebase sign-in yet. Add this hostname under Firebase Console → Authentication → Settings → Authorized domains.':
    'यह डोमेन अभी Firebase साइन-इन के लिए अधिकृत नहीं है। कृपया इस होस्टनाम को Firebase Console → Authentication → Settings → Authorized domains में जोड़ें।',
  'Network error while reaching authentication servers. Check your connection and try again.':
    'प्रमाणीकरण सर्वर से जुड़ने में नेटवर्क त्रुटि हुई। अपना कनेक्शन जांचें और पुनः प्रयास करें।',
  'Unable to reach the cloud database right now. Check your internet connection or network/VPN settings and try again.':
    'अभी क्लाउड डेटाबेस से संपर्क नहीं हो पा रहा है। अपना इंटरनेट कनेक्शन या नेटवर्क/VPN सेटिंग्स जांचें और पुनः प्रयास करें।',
  'Your account profile could not be loaded due to database permission rules. Please contact an administrator.':
    'डेटाबेस अनुमति नियमों के कारण आपका खाता प्रोफ़ाइल लोड नहीं हो सका। कृपया प्रशासक से संपर्क करें।',
  'Authentication could not be completed. Please try again.':
    'प्रमाणीकरण पूरा नहीं हो सका। कृपया पुनः प्रयास करें।',
  'Enter a valid email address.': 'एक मान्य ईमेल पता दर्ज करें।',
  'Enter your password.': 'अपना पासवर्ड दर्ज करें।',
  'This account has been deactivated by an administrator. Contact support for help.':
    'प्रशासक द्वारा इस खाते को निष्क्रिय कर दिया गया है। सहायता के लिए सपोर्ट से संपर्क करें।',
  'Please enter your full name (at least 2 characters).':
    'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
  'Enter your university or college name.': 'अपने विश्वविद्यालय या कॉलेज का नाम दर्ज करें।',
  'Password does not meet all security requirements.':
    'पासवर्ड सभी सुरक्षा आवश्यकताओं को पूरा नहीं करता है।',
  'Enter a valid corporate work email address.': 'एक मान्य कॉर्पोरेट कार्य ईमेल पता दर्ज करें।',
  'Recruiter registration requires an official corporate email domain. Personal email providers (Gmail, Yahoo, Outlook, etc.) are not permitted.':
    'भर्तीकर्ता पंजीकरण के लिए आधिकारिक कॉर्पोरेट ईमेल डोमेन आवश्यक है। व्यक्तिगत ईमेल प्रदाता (Gmail, Yahoo, Outlook आदि) अनुमत नहीं हैं।',
  'Enter your registered organization name.': 'अपना पंजीकृत संगठन नाम दर्ज करें।',
  'You must be signed in to resend a verification email.':
    'सत्यापन ईमेल पुनः भेजने के लिए आपका साइन इन होना आवश्यक है।',

  // riskReportUtils.ts
  'This assessment is advisory and is not proof of fraud or wrongdoing. Verify important findings independently before making a decision.':
    'यह आकलन केवल सलाहकारी है और धोखाधड़ी या गलत काम का प्रमाण नहीं है। कोई भी निर्णय लेने से पहले महत्वपूर्ण निष्कर्षों की स्वतंत्र रूप से पुष्टि करें।',
  'Internship or Job Offer': 'इंटर्नशिप या जॉब ऑफर',
  'Job or Internship Posting': 'जॉब या इंटर्नशिप पोस्टिंग',
  'Recruiter Communication': 'भर्तीकर्ता संदेश',
  'Loan or Finance App': 'लोन या फाइनेंस ऐप',
  'Analysis is currently in progress.': 'विश्लेषण अभी प्रगति पर है।',
  'Analysis did not finish; no confidence score was computed.':
    'विश्लेषण पूरा नहीं हुआ; कोई विश्वास स्कोर गणना नहीं की गई।',
  'Limited verifiable signals were available for automated scoring.':
    'स्वचालित स्कोरिंग के लिए सीमित सत्यापन योग्य संकेत उपलब्ध थे।',
  'Strong signal agreement across evaluated indicators (simulated).':
    'मूल्यांकित संकेतकों में मजबूत संकेत सहमति (सिम्युलेटेड)।',
  'Sufficient indicators screened, with some external checks unavailable.':
    'पर्याप्त संकेतकों की जांच की गई, हालांकि कुछ बाहरी जांचें अनुपलब्ध हैं।',
  'Partial indicators available; verify independently.':
    'आंशिक संकेतक उपलब्ध हैं; स्वतंत्र रूप से सत्यापन करें।',
  High: 'उच्च',
  Moderate: 'मध्यम',
  Low: 'निम्न',
  Pending: 'लंबित',
  Medium: 'मध्यम',
  Critical: 'गंभीर',

  // Why-it-matters explanations
  'Genuine employers and campus recruiters cover onboarding costs themselves and never ask interns for upfront payments.':
    'वास्तविक नियोक्ता और कैंपस भर्तीकर्ता ऑनबोर्डिंग लागत स्वयं वहन करते हैं और इंटर्न से कभी भी अग्रिम भुगतान नहीं मांगते।',
  'Matching an active corporate record reduces impersonation risk, though you should still verify the specific contact independently.':
    'सक्रिय कॉर्पोरेट रिकॉर्ड से मिलान होने पर प्रतिरूपण जोखिम कम होता है, फिर भी आपको संबंधित संपर्क की स्वतंत्र पुष्टि करनी चाहिए।',
  'Absence of common fraud patterns is encouraging, but always confirm critical details directly with the organization.':
    'सामान्य धोखाधड़ी पैटर्न की अनुपस्थिति सकारात्मक संकेत है, लेकिन महत्वपूर्ण विवरणों की पुष्टि सीधे संगठन से अवश्य करें।',
  'Upfront registration, training, laptop, or security deposits are the #1 indicator of internship and early-career job scams targeting students.':
    'अग्रिम पंजीकरण, प्रशिक्षण, लैपटॉप या सुरक्षा जमा राशि छात्रों को निशाना बनाने वाले इंटर्नशिप और शुरुआती नौकरी घोटालों का #1 संकेत है।',
  'Scammers register look-alike domains or use free-mail accounts to imitate real companies while bypassing corporate email security controls.':
    'धोखेबाज असली कंपनियों की नकल करने और कॉर्पोरेट ईमेल सुरक्षा नियंत्रणों को बायपास करने के लिए मिलते-जुलते डोमेन पंजीकृत करते हैं या फ्री-मेल खातों का उपयोग करते हैं।',
  'Authentic corporate offer letters include verifiable registration numbers (CIN), official office addresses, and traceable signatory contacts.':
    'प्रामाणिक कॉर्पोरेट ऑफर लेटर में सत्यापन योग्य पंजीकरण संख्या (CIN), आधिकारिक कार्यालय पते और सत्यापित हस्ताक्षरकर्ता संपर्क शामिल होते हैं।',
  'RBI digital lending rules prohibit lending apps from harvesting contacts, call logs, or photo galleries—data frequently misused in recovery harassment.':
    'RBI डिजिटल ऋण नियम लोन ऐप को संपर्क, कॉल लॉग या फोटो गैलरी एकत्र करने से रोकते हैं—इस डेटा का उपयोग अक्सर वसूली उत्पीड़न में किया जाता है।',
  'Artificial 24-hour deadlines and shifts to private Telegram or WhatsApp chats are used to rush students before they consult their Placement Cell.':
    'कृत्रिम 24-घंटे की समयसीमा और निजी Telegram या WhatsApp चैट पर स्थानांतरण का उपयोग छात्रों पर दबाव डालने के लिए किया जाता है ताकि वे अपने प्लेसमेंट सेल से सलाह न ले सकें।',
  'Unverifiable entities or missing NBFC/corporate disclosures make it difficult to hold an organization accountable if a dispute or scam occurs.':
    'असत्यापित संस्थाएं या NBFC/कॉर्पोरेट विवरणों का अभाव विवाद या धोखाधड़ी की स्थिति में किसी संगठन को जवाबदेह ठहराना कठिन बना देता है।',
  'Unresolved anomalies increase the likelihood of misrepresentation and warrant independent verification before sharing personal data.':
    'अनसुलझी विसंगतियां गलत बयानी की संभावना बढ़ाती हैं और व्यक्तिगत डेटा साझा करने से पहले स्वतंत्र सत्यापन की आवश्यकता दर्शाती हैं।',
  'Because external registry and DNS APIs are not connected in this prototype, confirm domain ownership and company registration directly through official sources.':
    'चूंकि इस प्रोटोटाइप में बाहरी रजिस्ट्री और DNS API कनेक्ट नहीं हैं, इसलिए डोमेन स्वामित्व और कंपनी पंजीकरण की पुष्टि सीधे आधिकारिक स्रोतों से करें।',
  'Static screening verifies file format and size boundaries without executing embedded scripts, macros, or installable APK payloads.':
    'स्थैतिक जांच बिना किसी एम्बेडेड स्क्रिप्ट, मैक्रो या इंस्टॉल करने योग्य APK पेलोड को चलाए फ़ाइल प्रारूप और आकार सीमाओं की पुष्टि करती है।',
  'Early-stage fee demands and pressure tactics are among the strongest behavioral indicators of recruitment fraud.':
    'शुरुआती चरण में शुल्क की मांग और दबाव की रणनीतियां भर्ती धोखाधड़ी के सबसे मजबूत व्यावहारिक संकेतकों में से हैं।',
  'Established corporate domains with valid SPF and DKIM authentication are far harder for impersonators to spoof.':
    'मान्य SPF और DKIM प्रमाणीकरण वाले स्थापित कॉर्पोरेट डोमेन की नकल करना धोखेबाजों के लिए कहीं अधिक कठिन होता है।',
  'Compliant digital lenders disclose an RBI-regulated NBFC or bank partner and avoid invasive device permissions.':
    'अनुपालन करने वाले डिजिटल ऋणदाता RBI-विनियमित NBFC या बैंक भागीदार का खुलासा करते हैं और अनावश्यक डिवाइस अनुमतियों से बचते हैं।',
  'Cross-checking against prior moderated scam reports helps warn students before repeat campaigns spread across campuses.':
    'पूर्व में समीक्षित घोटाला रिपोर्टों से मिलान करने से कैंपस में दोहराए जाने वाले अभियानों के फैलने से पहले छात्रों को सचेत करने में मदद मिलती है।',
  'Independent corroboration across multiple signals lowers the risk of relying on any single misleading clue.':
    'कई संकेतकों के बीच स्वतंत्र पुष्टि किसी एक भ्रामक संकेत पर निर्भर रहने के जोखिम को कम करती है।',

  // buildStructuredFindings labels
  'Insufficient Evidence': 'अपर्याप्त साक्ष्य',
  'Positive Signal': 'सकारात्मक संकेत',
  'Critical Risk': 'गंभीर जोखिम',
  'Flagged Risk': 'चिह्नित जोखिम',
  Caution: 'सावधानी',
  'Not Connected (Simulated)': 'कनेक्ट नहीं (सिम्युलेटेड)',
  '{check} passed': '{check} उत्तीर्ण',
  '{check} unavailable in prototype': 'प्रोटोटाइप में {check} अनुपलब्ध',
  '{detail}. No immediate anomaly was detected on this check.':
    '{detail}। इस जांच में कोई तात्कालिक विसंगति नहीं मिली।',
  '{detail}. Live external verification was not executed.':
    '{detail}। लाइव बाहरी सत्यापन निष्पादित नहीं किया गया।',
  'No upfront payment or deposit request detected': 'कोई अग्रिम भुगतान या जमा मांग नहीं मिली',
  'Neither your submission text nor your intake answers indicated a request for a registration fee, security deposit, or bank OTP.':
    'न तो आपके सबमिशन टेक्स्ट और न ही आपके विवरण में पंजीकरण शुल्क, सुरक्षा जमा या बैंक OTP की मांग पाई गई।',
  'Absence of an upfront fee request removes one of the most common hallmarks of internship fraud, though you should stop immediately if one is requested later.':
    'अग्रिम शुल्क मांग की अनुपस्थिति इंटर्नशिप धोखाधड़ी के सबसे आम लक्षण को दूर करती है, हालांकि बाद में कोई शुल्क मांगे जाने पर तुरंत रुक जाएं।',
  'Uploaded document validated statically': 'अपलोड किया गया दस्तावेज़ स्थैतिक रूप से मान्य',
  'The attached file ({fileName}) passed format and 10 MB size checks statically without execution.':
    'संलग्न फ़ाइल ({fileName}) बिना निष्पादन के स्थैतिक रूप से प्रारूप और 10 MB आकार जांच में उत्तीर्ण हुई।',
  'Static-only inspection protects your device from malicious macros, scripts, or executable payloads disguised as offer documents.':
    'केवल-स्थैतिक जांच आपके डिवाइस को ऑफर दस्तावेज़ों के रूप में छिपे दुर्भावनापूर्ण मैक्रोज़, स्क्रिप्ट या निष्पादन योग्य पेलोड से बचाती है।',
  'Evaluated without installing or executing APK': 'APK इंस्टॉल या निष्पादित किए बिना मूल्यांकित',
  'App identifiers were screened statically via package/store metadata rather than installing an unverified binary.':
    'किसी असत्यापित बाइनरी को इंस्टॉल करने के बजाय पैकेज/स्टोर मेटाडेटा के माध्यम से ऐप पहचानकर्ताओं की स्थैतिक जांच की गई।',
  'Reviewing an app before installation prevents predatory lenders from harvesting contacts, SMS messages, or photo galleries.':
    'इंस्टॉल करने से पहले ऐप की समीक्षा करने से शोषक ऋणदाताओं को संपर्क, SMS संदेश या फोटो गैलरी एकत्र करने से रोका जाता है।',

  // aiService.ts outputs
  'Submission contains payment, deposit, OTP, or sensitive document cues.':
    'सबमिशन में भुगतान, जमा राशि, OTP या संवेदनशील दस्तावेज़ संबंधी संकेत शामिल हैं।',
  'Declared requests: {items}.': 'घोषित मांगें: {items}।',
  'Upfront payment, deposit, or sensitive credential request':
    'अग्रिम भुगतान, जमा राशि या संवेदनशील क्रेडेंशियल की मांग',
  'Legitimate internships and early-career offers do not require upfront registration deposits, laptop fees, or bank OTPs.':
    'वैध इंटर्नशिप और शुरुआती करियर अवसरों में अग्रिम पंजीकरण जमा, लैपटॉप शुल्क या बैंक OTP की आवश्यकता नहीं होती।',
  'Artificial urgency or off-platform communication pattern':
    'कृत्रिम तात्कालिकता या प्लेटफ़ॉर्म-बाह्य संवाद पैटर्न',
  'Detected high-pressure deadline, guaranteed-placement claim, or shift to private chat.':
    'अत्यधिक दबाव वाली समयसीमा, गारंटीड प्लेसमेंट का दावा या निजी चैट पर स्थानांतरण पाया गया।',
  'Fraudulent recruiters commonly pressure students to act rapidly before verifying with their Placement Cell.':
    'धोखेबाज भर्तीकर्ता अक्सर छात्रों पर प्लेसमेंट सेल से पुष्टि करने से पहले तुरंत कार्रवाई करने का दबाव डालते हैं।',
  'Free-mail sender, shortened link, or look-alike domain cue':
    'फ्री-मेल प्रेषक, छोटा लिंक या मिलता-जुलता डोमेन संकेत',
  'Non-corporate domain pattern noted in text.': 'टेक्स्ट में गैर-कॉर्पोरेट डोमेन पैटर्न देखा गया।',
  'Unverified free-mail addresses and newly styled look-alike domains are frequently used to impersonate real companies.':
    'असत्यापित फ्री-मेल पते और नए मिलते-जुलते डोमेन का उपयोग अक्सर असली कंपनियों की नकल करने के लिए किया जाता है।',
  'Static File Metadata Screening': 'स्थैतिक फ़ाइल मेटाडेटा जांच',
  '{fileName} validated statically (not executed)':
    '{fileName} स्थैतिक रूप से मान्य (निष्पादित नहीं)',
  'Text-only offer details provided (no document file attached)':
    'केवल-टेक्स्ट ऑफर विवरण प्रदान किया गया (कोई दस्तावेज़ फ़ाइल संलग्न नहीं)',
  'Document wording & structural risk cue (simulated)':
    'दस्तावेज़ की शब्दावली और संरचनात्मक जोखिम संकेत (सिम्युलेटेड)',
  'Reviewed uploaded file metadata: {fileName}': 'अपलोड किए गए फ़ाइल मेटाडेटा की समीक्षा: {fileName}',
  'Verify corporate registration (CIN), official letterhead address, and signatory contact independently.':
    'कॉर्पोरेट पंजीकरण (CIN), आधिकारिक लेटरहेड पता और हस्ताक्षरकर्ता संपर्क की स्वतंत्र रूप से पुष्टि करें।',
  'Predatory instant-loan naming or invasive permission pattern':
    'शोषक इंस्टेंट-लोन नामकरण या अत्यधिक अनुमति पैटर्न',
  'RBI digital lending guidelines prohibit lending apps from harvesting contacts, call logs, or media galleries and require clear NBFC disclosure.':
    'RBI डिजिटल ऋण दिशानिर्देश लोन ऐप को संपर्क, कॉल लॉग या मीडिया गैलरी एकत्र करने से रोकते हैं और स्पष्ट NBFC खुलासा अनिवार्य करते हैं।',
  'Static Lending-App Risk Screening (Simulated)': 'स्थैतिक लोन-ऐप जोखिम जांच (सिम्युलेटेड)',
  'High-risk permission / instant-loan pattern matched':
    'उच्च-जोखिम अनुमति / इंस्टेंट-लोन पैटर्न मिला',
  'Confirm RBI-regulated NBFC disclosure manually': 'RBI-विनियमित NBFC खुलासे की मैन्युअल पुष्टि करें',
  'Posting Language & Link Screening (Simulated)': 'पोस्टिंग भाषा और लिंक जांच (सिम्युलेटेड)',
  '{count} indicator(s) identified from submitted text/URL':
    'प्रस्तुत टेक्स्ट/URL से {count} संकेतक पहचाने गए',
  'Communication & Sender Screening (Simulated)': 'संदेश और प्रेषक जांच (सिम्युलेटेड)',
  'Screenshot metadata ({fileName}) + text screened':
    'स्क्रीनशॉट मेटाडेटा ({fileName}) + टेक्स्ट की जांच की गई',
  'Message text screened': 'संदेश टेक्स्ट की जांच की गई',
  'Matches Verified Recruiter in demo registry': 'डेमो रजिस्ट्री में सत्यापित भर्तीकर्ता से मेल खाता है',
  '{entityName} aligns with a verified organization entry in the InternShield demo registry.':
    '{entityName} InternShield डेमो रजिस्ट्री में एक सत्यापित संगठन प्रविष्टि से मेल खाता है।',
  'Matches an active verified demo recruiter with no fee or urgency red flags detected.':
    'बिना किसी शुल्क या तात्कालिकता चेतावनी के एक सक्रिय सत्यापित डेमो भर्तीकर्ता से मेल खाता है।',
  'External WHOIS / SPF / DKIM Lookup': 'बाहरी WHOIS / SPF / DKIM जांच',
  'Not connected in prototype (simulated mode)': 'प्रोटोटाइप में कनेक्ट नहीं (सिम्युलेटेड मोड)',
  'Live Company Registry (MCA / CIN) & App-Store API':
    'लाइव कंपनी रजिस्ट्री (MCA / CIN) और ऐप-स्टोर API',
  'No common upfront-fee or urgency indicators detected':
    'कोई सामान्य अग्रिम-शुल्क या तात्कालिकता संकेतक नहीं मिला',
  'Simulated text screening did not flag common scam phrases.':
    'सिम्युलेटेड टेक्स्ट जांच में सामान्य घोटाला वाक्यांश नहीं मिले।',
  'A low simulated score is advisory only—always verify independently via the organization’s official portal.':
    'निम्न सिम्युलेटेड स्कोर केवल सलाहकारी है—हमेशा संगठन के आधिकारिक पोर्टल से स्वतंत्र पुष्टि करें।',
  'Simulated prototype analysis': 'सिम्युलेटेड प्रोटोटाइप विश्लेषण',
  'Simulated analysis error: unable to complete indicator extraction for this test request. Your submission was preserved so you can retry without re-entering details.':
    'सिम्युलेटेड विश्लेषण त्रुटि: इस परीक्षण अनुरोध के लिए संकेतक निष्कर्षण पूरा नहीं हो सका। आपका सबमिशन सुरक्षित रखा गया है ताकि आप बिना विवरण दोबारा दर्ज किए पुनः प्रयास कर सकें।',
  'Analysis failed (Simulated)': 'विश्लेषण विफल (सिम्युलेटेड)',
  'Submission Validation': 'सबमिशन सत्यापन',
  'Input format and size validated statically': 'इनपुट प्रारूप और आकार स्थैतिक रूप से मान्य',
  'Simulated Indicator Extraction': 'सिम्युलेटेड संकेतक निष्कर्षण',
  'Interrupted during simulated failure test': 'सिम्युलेटेड विफलता परीक्षण के दौरान बाधित',
  'Use Retry Analysis to re-run the assessment.':
    'आकलन को फिर से चलाने के लिए "विश्लेषण पुनः प्रयास करें" का उपयोग करें।',
  'Do not transfer money or share personal documents until verification completes.':
    'सत्यापन पूरा होने तक पैसे ट्रांसफर न करें या व्यक्तिगत दस्तावेज़ साझा न करें।',
  'Live WHOIS / DNS lookup': 'लाइव WHOIS / DNS जांच',
  'Live company / app-store registry': 'लाइव कंपनी / ऐप-स्टोर रजिस्ट्री',
  'Unable to determine a reliable risk score from the limited details provided (FR-DET-09). Add the full offer letter, posting URL, sender email address, or complete message text for a stronger assessment.':
    'प्रदान किए गए सीमित विवरणों से विश्वसनीय जोखिम स्कोर निर्धारित करने में असमर्थ (FR-DET-09)। अधिक सटीक आकलन के लिए पूरा ऑफर लेटर, पोस्टिंग URL, प्रेषक ईमेल पता या पूरा संदेश टेक्स्ट जोड़ें।',
  'Insufficient verifiable evidence submitted': 'अपर्याप्त सत्यापन योग्य साक्ष्य प्रस्तुत किया गया',
  'Short or incomplete text with no attached document, URL, or sender metadata.':
    'संलग्न दस्तावेज़, URL या प्रेषक मेटाडेटा के बिना संक्षिप्त या अधूरा टेक्स्ट।',
  'InternShield avoids guessing when confidence falls below threshold and instead provides manual verification steps.':
    'विश्वास स्तर सीमा से कम होने पर InternShield अनुमान लगाने से बचता है और इसके बजाय मैन्युअल सत्यापन चरण प्रदान करता है।',
  'Evidence Completeness Check': 'साक्ष्य पूर्णता जांच',
  'Below minimum confidence threshold for automated scoring':
    'स्वचालित स्कोरिंग के लिए न्यूनतम विश्वास सीमा से नीचे',
  'External Domain / Registry Lookup': 'बाहरी डोमेन / रजिस्ट्री जांच',
  'Re-submit with the full offer PDF, complete message text, sender email address, or official job URL.':
    'पूरे ऑफर PDF, पूर्ण संदेश टेक्स्ट, प्रेषक ईमेल पते या आधिकारिक जॉब URL के साथ पुनः सबमिट करें।',
  'Independently confirm the role via the organization’s official website or your Placement Cell.':
    'संगठन की आधिकारिक वेबसाइट या अपने प्लेसमेंट सेल के माध्यम से स्वतंत्र रूप से भूमिका की पुष्टि करें।',
  'Never pay a registration fee or share Aadhaar/PAN/OTP before independent confirmation.':
    'स्वतंत्र पुष्टि से पहले कभी भी पंजीकरण शुल्क न दें या Aadhaar/PAN/OTP साझा न करें।',
  'Live MCA CIN / App-Store metadata': 'लाइव MCA CIN / ऐप-स्टोर मेटाडेटा',
  'Simulated assessment flagged critical fraud indicators. Do not pay fees, share personal documents, or install unverified applications.':
    'सिम्युलेटेड आकलन में गंभीर धोखाधड़ी संकेतक पाए गए हैं। शुल्क न दें, व्यक्तिगत दस्तावेज़ साझा न करें और असत्यापित ऐप इंस्टॉल न करें।',
  'Simulated assessment identified multiple high-risk indicators associated with internship, recruitment, or lending-app scams.':
    'सिम्युलेटेड आकलन में इंटर्नशिप, भर्ती या लोन-ऐप घोटालों से जुड़े कई उच्च-जोखिम संकेतकों की पहचान हुई है।',
  'Simulated assessment found moderate caution signals. Confirm the organization independently through official channels before proceeding.':
    'सिम्युलेटेड आकलन में मध्यम सावधानी के संकेत मिले हैं। आगे बढ़ने से पहले आधिकारिक माध्यमों से संगठन की स्वतंत्र पुष्टि करें।',
  'Simulated screening found no common scam phrases or fee demands. Treat low risk as advisory only and verify through official channels.':
    'सिम्युलेटेड जांच में कोई सामान्य घोटाला वाक्यांश या शुल्क मांग नहीं मिली। निम्न जोखिम को केवल सलाहकारी मानें और आधिकारिक माध्यमों से पुष्टि करें।',
  'Do not pay any registration, training, laptop, or verification fee.':
    'कोई भी पंजीकरण, प्रशिक्षण, लैपटॉप या सत्यापन शुल्क न दें।',
  'Do not share Aadhaar, PAN, bank details, or one-time passwords (OTPs).':
    'Aadhaar, PAN, बैंक विवरण या वन-टाइम पासवर्ड (OTP) साझा न करें।',
  'Do not install the application or grant contacts, SMS, call log, or gallery permissions.':
    'ऐप इंस्टॉल न करें और संपर्क, SMS, कॉल लॉग या गैलरी अनुमतियां न दें।',
  'Verify the opportunity directly on the employer’s official careers website.':
    'नियोक्ता की आधिकारिक करियर वेबसाइट पर सीधे अवसर की पुष्टि करें।',
  'Share this report with your Placement Cell or consult cybercrime.gov.in / 1930 if financial loss or harassment occurred.':
    'यह रिपोर्ट अपने प्लेसमेंट सेल के साथ साझा करें या यदि वित्तीय नुकसान या उत्पीड़न हुआ है तो cybercrime.gov.in / 1930 से सहायता लें।',
  'Confirm the sender email domain and company registration details on the official company website.':
    'आधिकारिक कंपनी वेबसाइट पर प्रेषक ईमेल डोमेन और कंपनी पंजीकरण विवरण की पुष्टि करें।',
  'Ask your Placement Cell to vet the recruiter before sharing identity documents.':
    'पहचान दस्तावेज़ साझा करने से पहले अपने प्लेसमेंट सेल से भर्तीकर्ता की जांच करने को कहें।',
  'Stop immediately if any upfront fee or deposit is requested later.':
    'यदि बाद में कोई अग्रिम शुल्क या जमा राशि मांगी जाए तो तुरंत रुक जाएं।',
  'Proceed cautiously and confirm interview or offer details through your Placement Cell or official careers portal.':
    'सावधानी से आगे बढ़ें और अपने प्लेसमेंट सेल या आधिकारिक करियर पोर्टल के माध्यम से साक्षात्कार या ऑफर विवरण की पुष्टि करें।',
  'Never pay any upfront fee or share banking OTPs during subsequent onboarding steps.':
    'आगामी ऑनबोर्डिंग चरणों में कभी भी कोई अग्रिम शुल्क न दें या बैंकिंग OTP साझा न करें।',
  'Live WHOIS / SPF / DKIM lookup': 'लाइव WHOIS / SPF / DKIM जांच',
  'Live MCA company registry & App-Store metadata':
    'लाइव MCA कंपनी रजिस्ट्री और ऐप-स्टोर मेटाडेटा',

  // Seeded verification / report / hero preview items (verificationService.ts & mockDataService.ts)
  'Analyzed in 4.2s': '4.2 सेकंड में विश्लेषित',
  'Analyzed in 3.8s': '3.8 सेकंड में विश्लेषित',
  'Analyzed in 2.1s': '2.1 सेकंड में विश्लेषित',
  'Analyzed in 3.1s (Simulated)': '3.1 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Analyzed in 4.0s (Simulated)': '4.0 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Analyzed in 3.4s (Simulated)': '3.4 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Analyzed in 2.8s (Simulated)': '2.8 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Analyzed in 2.6s (Simulated)': '2.6 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Analyzed in 1.9s (Simulated)': '1.9 सेकंड में विश्लेषित (सिम्युलेटेड)',
  'Simulated demonstration report': 'सिम्युलेटेड प्रदर्शन रिपोर्ट',
  'Queued · Analyzing': 'कतारबद्ध · विश्लेषण जारी',
  'Software Engineering Intern Offer Letter': 'सॉफ्टवेयर इंजीनियरिंग इंटर्न ऑफर लेटर',
  'QuickRupee Instant Student Cash': 'QuickRupee इंस्टेंट स्टूडेंट कैश',
  'Summer Backend Intern — Interview Invite': 'समर बैकएंड इंटर्न — साक्षात्कार आमंत्रण',
  'AI Research Fellowship Offer PDF': 'AI रिसर्च फ़ेलोशिप ऑफर PDF',
  'Remote Data Analyst Stipend Listing': 'रिमोट डेटा एनालिस्ट स्टाइपेंड सूची',
  'FinTech Product Intern — Campus Drive': 'FinTech प्रोडक्ट इंटर्न — कैंपस ड्राइव',
  'FastCred Campus Micro-Loan App': 'FastCred कैंपस माइक्रो-लोन ऐप',
  'Cloud Ops Training & Placement Guarantee': 'क्लाउड ऑप्स प्रशिक्षण और प्लेसमेंट गारंटी',
  'Campus Ambassador Stipend Message': 'कैंपस एंबेसडर स्टाइपेंड संदेश',
  'Bioinformatics Semester Research Offer': 'बायोइन्फॉर्मेटिक्स सेमेस्टर रिसर्च ऑफर',
  'Telegram HR KYC & OTP Request': 'Telegram HR KYC और OTP अनुरोध',
  'Multiple high-risk indicators detected: upfront onboarding fee clause, newly registered look-alike domain, and missing corporate registration details.':
    'कई उच्च-जोखिम संकेतक मिले: अग्रिम ऑनबोर्डिंग शुल्क शर्त, हाल ही में पंजीकृत मिलता-जुलता डोमेन और कॉर्पोरेट पंजीकरण विवरण का अभाव।',
  'Upfront security & training fee requested': 'अग्रिम सुरक्षा और प्रशिक्षण शुल्क की मांग',
  'Legitimate employers do not require interns to pay registration, laptop, or training deposits.':
    'वैध नियोक्ता इंटर्न से पंजीकरण, लैपटॉप या प्रशिक्षण जमा राशि का भुगतान करने की अपेक्षा नहीं करते।',
  'Look-alike sender domain registered 11 days ago':
    '11 दिन पहले पंजीकृत मिलता-जुलता प्रेषक डोमेन',
  'Newly created domains impersonating established firms are a primary indicator of offer fraud.':
    'स्थापित कंपनियों की नकल करने वाले नव-निर्मित डोमेन ऑफर धोखाधड़ी का एक प्रमुख संकेतक हैं।',
  'Missing CIN and unverified signatory block': 'अनुपस्थित CIN और असत्यापित हस्ताक्षरकर्ता ब्लॉक',
  'Authentic Indian corporate offer letters typically include verifiable registered entity details.':
    'प्रामाणिक भारतीय कॉर्पोरेट ऑफर लेटर में आमतौर पर सत्यापन योग्य पंजीकृत संस्था विवरण शामिल होते हैं।',
  'Domain Age & DNS Auth': 'डोमेन आयु और DNS प्रमाणीकरण',
  '11 days old · SPF missing': '11 दिन पुराना · SPF अनुपस्थित',
  'Company Registry (CIN)': 'कंपनी रजिस्ट्री (CIN)',
  'No matching active entity': 'कोई मेल खाती सक्रिय संस्था नहीं',
  'Fee & Urgency NLP Scan': 'शुल्क और तात्कालिकता NLP स्कैन',
  '2 high-risk clauses flagged': '2 उच्च-जोखिम शर्तें चिह्नित',
  'Watchlist Similarity': 'वॉचलिस्ट समानता',
  'Matches 3 prior campus reports': '3 पिछली कैंपस रिपोर्टों से मेल खाता है',
  'Do not transfer any deposit, registration fee, or share Aadhaar/PAN copies.':
    'कोई भी जमा राशि या पंजीकरण शुल्क ट्रांसफर न करें और न ही Aadhaar/PAN की प्रतियां साझा करें।',
  'Verify the role directly through the official company careers portal.':
    'कंपनी के आधिकारिक करियर पोर्टल के माध्यम से सीधे भूमिका की पुष्टि करें।',
  'Share this report with your Placement Cell to alert other students.':
    'अन्य छात्रों को सतर्क करने के लिए यह रिपोर्ट अपने प्लेसमेंट सेल के साथ साझा करें।',
  'Critical risk indicators found: invasive contacts and photo-gallery permissions combined with no verifiable RBI-registered NBFC lending partner.':
    'गंभीर जोखिम संकेतक पाए गए: सत्यापन योग्य RBI-पंजीकृत NBFC ऋण भागीदार के बिना संपर्क और फोटो-गैलरी की अत्यधिक अनुमतियां।',
  'Invasive contact list & gallery access requested': 'संपर्क सूची और गैलरी तक अनावश्यक पहुंच की मांग',
  'RBI digital lending guidelines prohibit lending apps from accessing phone contacts and media galleries.':
    'RBI डिजिटल ऋण दिशानिर्देश लोन ऐप को फ़ोन संपर्क और मीडिया गैलरी तक पहुंचने से रोकते हैं।',
  'Unregistered lender / missing NBFC disclosure': 'अपंजीकृत ऋणदाता / NBFC खुलासा अनुपस्थित',
  'Developer listing omits an RBI-regulated NBFC or banking partner name.':
    'डेवलपर सूची में RBI-विनियमित NBFC या बैंकिंग भागीदार का नाम नहीं है।',
  'Compliant digital lending apps must clearly disclose their regulated lending entity.':
    'अनुपालन करने वाले डिजिटल ऋण ऐप को अपनी विनियमित ऋणदाता संस्था का स्पष्ट खुलासा करना आवश्यक है।',
  'Static Permission Audit': 'स्थैतिक अनुमति ऑडिट',
  'Contacts, Call Log, Gallery': 'संपर्क, कॉल लॉग, गैलरी',
  'RBI Digital Lending Check': 'RBI डिजिटल ऋण जांच',
  'No regulated NBFC disclosed': 'कोई विनियमित NBFC घोषित नहीं',
  'Developer Provenance': 'डेवलपर स्रोत',
  'Personal Gmail developer account': 'व्यक्तिगत Gmail डेवलपर खाता',
  'Community Complaints': 'सामुदायिक शिकायतें',
  '14 harassment patterns reported': '14 उत्पीड़न पैटर्न रिपोर्ट किए गए',
  'Do not install this application or grant contacts, storage, or SMS permissions.':
    'इस ऐप को इंस्टॉल न करें और संपर्क, स्टोरेज या SMS अनुमतियां न दें।',
  'If you have experienced recovery harassment, review the Cybercrime Reporting Guide (1930).':
    'यदि आपने वसूली उत्पीड़न का अनुभव किया है, तो साइबर अपराध रिपोर्टिंग गाइड (1930) देखें।',
  'No common recruitment-scam indicators detected. Sender domain passes email authentication and matches a verified recruiter in the InternShield registry.':
    'कोई सामान्य भर्ती-धोखाधड़ी संकेतक नहीं मिला। प्रेषक डोमेन ईमेल प्रमाणीकरण पास करता है और InternShield रजिस्ट्री में सत्यापित भर्तीकर्ता से मेल खाता है।',
  'Verified organization domain & active registry record':
    'सत्यापित संगठन डोमेन और सक्रिय रजिस्ट्री रिकॉर्ड',
  'Sender matches the official domain on file in InternShield’s verified recruiter registry.':
    'प्रेषक InternShield की सत्यापित भर्तीकर्ता रजिस्ट्री में दर्ज आधिकारिक डोमेन से मेल खाता है।',
  'No fee demands or off-platform pressure detected':
    'कोई शुल्क मांग या प्लेटफ़ॉर्म-बाह्य दबाव नहीं मिला',
  'Standard technical interview schedule via official calendar link.':
    'आधिकारिक कैलेंडर लिंक के माध्यम से मानक तकनीकी साक्षात्कार कार्यक्रम।',
  'Message language aligns with standard campus recruitment practices.':
    'संदेश की भाषा मानक कैंपस भर्ती प्रथाओं के अनुरूप है।',
  '6.4 yrs · SPF/DKIM valid': '6.4 वर्ष · SPF/DKIM मान्य',
  'Verified Recruiter Registry': 'सत्यापित भर्तीकर्ता रजिस्ट्री',
  'Verified through Dec 2026': 'दिसंबर 2026 तक सत्यापित',
  'No scam indicators found': 'कोई घोटाला संकेतक नहीं मिला',
  'No adverse records': 'कोई प्रतिकूल रिकॉर्ड नहीं',
  'Still confirm the interview slot via your Placement Cell or official careers page.':
    'फिर भी अपने प्लेसमेंट सेल या आधिकारिक करियर पृष्ठ के माध्यम से साक्षात्कार स्लॉट की पुष्टि करें।',
  'Never share bank OTPs or pay any fee during subsequent interview rounds.':
    'अगले साक्षात्कार चरणों में कभी भी बैंक OTP साझा न करें या कोई शुल्क न दें।',
  'This submission is currently undergoing static OCR extraction, domain age verification, and company registry matching.':
    'यह सबमिशन वर्तमान में स्थैतिक OCR निष्कर्षण, डोमेन आयु सत्यापन और कंपनी रजिस्ट्री मिलान से गुजर रहा है।',
  'Static Malware & File Check': 'स्थैतिक मैलवेयर और फ़ाइल जांच',
  'PDF validated cleanly': 'PDF स्वच्छ रूप से मान्य',
  'OCR & Metadata Extraction': 'OCR और मेटाडेटा निष्कर्षण',
  'In progress': 'प्रगति पर',
  'Domain & CIN Lookup': 'डोमेन और CIN जांच',
  Queued: 'कतारबद्ध',
  'Wait for the analysis to complete before signing the document or sharing ID proofs.':
    'दस्तावेज़ पर हस्ताक्षर करने या पहचान पत्र साझा करने से पहले विश्लेषण पूरा होने की प्रतीक्षा करें।',
  'Moderate risk indicators detected: recruiter uses a free Gmail contact address and the organization is not yet present in the verified recruiter registry.':
    'मध्यम जोखिम संकेतक मिले: भर्तीकर्ता फ्री Gmail संपर्क पते का उपयोग करता है और संगठन अभी सत्यापित भर्तीकर्ता रजिस्ट्री में मौजूद नहीं है।',
  'Free-mail recruiter address used on posting': 'पोस्टिंग पर फ्री-मेल भर्तीकर्ता पता उपयोग किया गया',
  'Established employers typically communicate from an official corporate domain.':
    'स्थापित नियोक्ता आमतौर पर आधिकारिक कॉर्पोरेट डोमेन से संवाद करते हैं।',
  'Unverified organization status': 'असत्यापित संगठन स्थिति',
  'No matching Verified Recruiter badge found in registry.':
    'रजिस्ट्री में कोई मेल खाता सत्यापित भर्तीकर्ता बैज नहीं मिला।',
  'Unverified status is not proof of fraud, but warrants independent confirmation.':
    'असत्यापित स्थिति धोखाधड़ी का प्रमाण नहीं है, लेकिन स्वतंत्र पुष्टि की आवश्यकता है।',
  'Sender Domain Auth': 'प्रेषक डोमेन प्रमाणीकरण',
  'Free-mail domain (gmail.com)': 'फ्री-मेल डोमेन (gmail.com)',
  'Unverified organization': 'असत्यापित संगठन',
  'No fee demand detected': 'कोई शुल्क मांग नहीं मिली',
  'Confirm the role directly on the company’s official LinkedIn page or website.':
    'कंपनी के आधिकारिक LinkedIn पृष्ठ या वेबसाइट पर सीधे भूमिका की पुष्टि करें।',
  'Do not pay any registration, certificate, or assessment fee during hiring.':
    'भर्ती के दौरान कोई भी पंजीकरण, प्रमाणपत्र या मूल्यांकन शुल्क न दें।',
  'Consistent with a legitimate campus offer. Official domain, CIN registration, and verified recruiter status all matched cleanly.':
    'वैध कैंपस ऑफर के अनुरूप। आधिकारिक डोमेन, CIN पंजीकरण और सत्यापित भर्तीकर्ता स्थिति सभी स्वच्छ रूप से मेल खाए।',
  'Verified corporate CIN & official signatory block':
    'सत्यापित कॉर्पोरेट CIN और आधिकारिक हस्ताक्षरकर्ता ब्लॉक',
  '8.1 yrs · SPF/DKIM valid': '8.1 वर्ष · SPF/DKIM मान्य',
  'Active registered entity': 'सक्रिय पंजीकृत संस्था',
  'Document OCR Completeness': 'दस्तावेज़ OCR पूर्णता',
  'All mandatory fields present': 'सभी अनिवार्य फ़ील्ड मौजूद',
  'No adverse matches': 'कोई प्रतिकूल मिलान नहीं',
  'Proceed through your Placement Cell’s standard acceptance process.':
    'अपने प्लेसमेंट सेल की मानक स्वीकृति प्रक्रिया के माध्यम से आगे बढ़ें।',
  'Still never pay any onboarding fee or share personal banking OTPs.':
    'फिर भी कभी कोई ऑनबोर्डिंग शुल्क न दें या व्यक्तिगत बैंकिंग OTP साझा न करें।',
  'High-risk lending app signals: excessive SMS and call-log permissions requested alongside unclear processing fee disclosures.':
    'उच्च-जोखिम ऋण ऐप संकेत: अस्पष्ट प्रोसेसिंग शुल्क खुलासों के साथ अत्यधिक SMS और कॉल-लॉग अनुमतियों की मांग।',
  'Sensitive SMS and call-log permissions requested':
    'संवेदनशील SMS और कॉल-लॉग अनुमतियों का अनुरोध',
  'Unnecessary device access increases risk of borrower data misuse.':
    'अनावश्यक डिवाइस पहुंच से उधारकर्ता डेटा के दुरुपयोग का जोखिम बढ़ता है।',
  'SMS & Call Log requested': 'SMS और कॉल लॉग मांगे गए',
  'NBFC partner unclear': 'NBFC भागीदार अस्पष्ट',
  'Limited developer history': 'सीमित डेवलपर इतिहास',
  '4 fee-dispute reports': '4 शुल्क-विवाद रिपोर्ट',
  'Avoid installing this app or sharing PAN/Aadhaar documents.':
    'इस ऐप को इंस्टॉल करने या PAN/Aadhaar दस्तावेज़ साझा करने से बचें।',
  'Use only RBI-regulated banks or verified NBFC lending partners.':
    'केवल RBI-विनियमित बैंकों या सत्यापित NBFC ऋण भागीदारों का उपयोग करें।',
  'Moderate-to-elevated caution advised: posting promises 100% guaranteed placement tied to a paid training seat.':
    'मध्यम-से-उच्च सावधानी की सलाह: पोस्टिंग सशुल्क प्रशिक्षण सीट से जुड़े 100% गारंटीड प्लेसमेंट का वादा करती है।',
  'Guaranteed-placement claim paired with paid training':
    'सशुल्क प्रशिक्षण के साथ गारंटीड प्लेसमेंट का दावा',
  'Paid training packages marketed as internships frequently misrepresent employment terms.':
    'इंटर्नशिप के रूप में प्रचारित सशुल्क प्रशिक्षण पैकेज अक्सर रोजगार शर्तों को गलत ढंग से प्रस्तुत करते हैं।',
  'Paid certification clause': 'सशुल्क प्रमाणपत्र शर्त',
  '2.3 yrs · SPF valid': '2.3 वर्ष · SPF मान्य',
  'Not verified': 'सत्यापित नहीं',
  'No watchlist match': 'कोई वॉचलिस्ट मिलान नहीं',
  'Distinguish paid training courses from genuine paid internships before committing funds.':
    'पैसे लगाने से पहले सशुल्क प्रशिक्षण पाठ्यक्रमों और वास्तविक सवैतनिक इंटर्नशिप में अंतर समझें।',
  'Ask for written placement disclosures and verify alumni outcomes independently.':
    'लिखित प्लेसमेंट विवरण मांगें और पूर्व छात्रों के परिणामों की स्वतंत्र पुष्टि करें।',
  'Unable to determine a reliable risk score from the short message provided. No official company name, domain, offer document, or payment terms were included.':
    'प्रदान किए गए संक्षिप्त संदेश से विश्वसनीय जोखिम स्कोर निर्धारित करने में असमर्थ। इसमें कोई आधिकारिक कंपनी नाम, डोमेन, ऑफर दस्तावेज़ या भुगतान शर्तें शामिल नहीं थीं।',
  'Single short Telegram message without organization name, website, or official email.':
    'संगठन नाम, वेबसाइट या आधिकारिक ईमेल के बिना एकल संक्षिप्त Telegram संदेश।',
  'InternShield avoids assigning a numeric score when verifiable identifiers are missing.':
    'सत्यापन योग्य पहचानकर्ता न होने पर InternShield संख्यात्मक स्कोर देने से बचता है।',
  'Below confidence threshold — missing company & domain identifiers':
    'विश्वास सीमा से नीचे — कंपनी और डोमेन पहचानकर्ता अनुपस्थित',
  'Ask the sender for an official corporate email address, company website, and written role details.':
    'प्रेषक से आधिकारिक कॉर्पोरेट ईमेल पता, कंपनी वेबसाइट और लिखित भूमिका विवरण मांगें।',
  'Re-submit once you receive a complete email, job posting URL, or offer letter.':
    'पूर्ण ईमेल, जॉब पोस्टिंग URL या ऑफर लेटर मिलने के बाद पुनः सबमिट करें।',
  'Never pay a registration fee or share Aadhaar, PAN, or OTPs over private chat.':
    'निजी चैट पर कभी भी पंजीकरण शुल्क न दें या Aadhaar, PAN या OTP साझा न करें।',
  'Live company registry verification': 'लाइव कंपनी रजिस्ट्री सत्यापन',

  // Campus Analytics & Category / Status labels from mockDataService
  'Offer Letters': 'ऑफर लेटर',
  'Job Postings': 'जॉब पोस्टिंग',
  'Recruiter Messages': 'भर्तीकर्ता संदेश',
  'Loan / Finance Apps': 'लोन / फाइनेंस ऐप',
  'Fraudulent job offers': 'फर्जी जॉब ऑफर',
  'Fake internships': 'नकली इंटर्नशिप',
  'Suspicious recruiters': 'संदिग्ध भर्तीकर्ता',
  'Predatory loan apps': 'शोषक लोन ऐप',
  'Other employment-related scams': 'अन्य रोजगार-संबंधी घोटाले',
  Confirmed: 'पुष्टिकृत',
  'Pending Moderation': 'मॉडरेशन लंबित',
  'Under Review': 'समीक्षाधीन',
  Rejected: 'अस्वीकृत',
  Submitted: 'प्रस्तुत',
  Approved: 'स्वीकृत',
  'Additional Proof Requested': 'अतिरिक्त प्रमाण अनुरोधित',
  'Under Admin Review': 'प्रशासक समीक्षाधीन',
  'Resolved — Reinstated': 'सुलझाया गया — बहाल',
  Upheld: 'बरकरार रखा गया',
  'Approved for Campus Drive': 'कैंपस ड्राइव के लिए स्वीकृत',
  'Pending Review': 'समीक्षा लंबित',
  Declined: 'अस्वीकृत',
  Active: 'सक्रिय',
  Removed: 'हटाया गया',
  Completed: 'पूर्ण',
  Domain: 'डोमेन',
  Organization: 'संगठन',
  'App Package': 'ऐप पैकेज',
  'Phone / Handle': 'फ़ोन / हैंडल',
  Campus: 'कैंपस',
  National: 'राष्ट्रीय',
  Internship: 'इंटर्नशिप',
  'Entry-Level Full-Time': 'प्रवेश-स्तरीय पूर्णकालिक',
  'Anonymous Student Reporter': 'अनाम छात्र रिपोर्टर',
  'Verified Campus Student': 'सत्यापित कैंपस छात्र',

  // Seeded company / alert / report / inquiry / vetting strings
  'Cloud & Enterprise Software': 'क्लाउड एवं एंटरप्राइज़ सॉफ्टवेयर',
  'Financial Technology': 'वित्तीय प्रौद्योगिकी (FinTech)',
  'HealthTech & Life Sciences': 'हेल्थटेक और जीवन विज्ञान',
  'Robotics & Industrial Automation': 'रोबोटिक्स और औद्योगिक स्वचालन',
  'Data & Analytics': 'डेटा और एनालिटिक्स',
  'EdTech & Training': 'एडटेक और प्रशिक्षण',
  'IT Services (Watchlisted Demo)': 'IT सेवाएं (वॉचलिस्टेड डेमो)',
  'Consumer Lending (Watchlisted Demo)': 'उपभोक्ता ऋण (वॉचलिस्टेड डेमो)',
  'Technology & Campus Hiring': 'प्रौद्योगिकी और कैंपस भर्ती',
  'Not Submitted': 'प्रस्तुत नहीं',
  'Not Registered': 'पंजीकृत नहीं',
  'Not Disclosed': 'प्रकट नहीं',
  'No RBI NBFC Disclosed': 'कोई RBI NBFC घोषित नहीं',
  'Unverified Location': 'असत्यापित स्थान',
  'Not yet specified': 'अभी निर्दिष्ट नहीं',
  'Matched Verified Record': 'सत्यापित रिकॉर्ड से मेल खाया',
  'Pending Recruiter Proof': 'भर्तीकर्ता प्रमाण लंबित',
  'Advisory Only': 'केवल सलाहकारी',
  'Offer Letter Domain Check': 'ऑफर लेटर डोमेन जांच',
  'Campus Drive Pre-Vetting': 'कैंपस ड्राइव पूर्व-जांच',
  'Job Posting Verification': 'जॉब पोस्टिंग सत्यापन',
  'Advisory Issued': 'परामर्श जारी',
  Resolved: 'सुलझाया गया',

  // Seeded reports & alerts titles
  'Upfront ₹2,500 UPI verification fee demanded on look-alike offer letter':
    'मिलते-जुलते ऑफर लेटर पर ₹2,500 अग्रिम UPI सत्यापन शुल्क की मांग',
  'WhatsApp side-loaded APK promising 5-minute student cash loans':
    '5 मिनट में छात्र नकद ऋण का वादा करने वाला WhatsApp साइड-लोडेड APK',
  'Paid "guaranteed placement" internship charging ₹4,999 registration module':
    '₹4,999 पंजीकरण मॉड्यूल शुल्क वाली सशुल्क "गारंटीड प्लेसमेंट" इंटर्नशिप',
  'Impersonator recruiter requesting Aadhaar, PAN, and bank OTP during screening':
    'स्क्रीनिंग के दौरान Aadhaar, PAN और बैंक OTP मांगने वाला प्रतिरूपक भर्तीकर्ता',
  'Part-time "app rating & task completion" prepaid wallet scheme targeting freshers':
    'फ्रेशर्स को निशाना बनाने वाली अंशकालिक "ऐप रेटिंग और टास्क पूर्णता" प्रीपेड वॉलेट योजना',
  'WhatsApp recruiter demanding ₹1,200 refundable ID badge fee for remote UI/UX role':
    'रिमोट UI/UX भूमिका के लिए ₹1,200 वापसी योग्य ID बैज शुल्क मांगने वाला WhatsApp भर्तीकर्ता',
  'Instant student micro-loan app requesting contact-list export during sign-up':
    'साइन-अप के दौरान संपर्क-सूची निर्यात मांगने वाला इंस्टेंट छात्र माइक्रो-लोन ऐप',
  'Look-alike offer letters requesting ₹2,500 training & laptop deposits':
    '₹2,500 प्रशिक्षण और लैपटॉप जमा राशि मांगने वाले मिलते-जुलते ऑफर लेटर',
  'Unregistered instant-loan APK circulating via student WhatsApp groups':
    'छात्र WhatsApp समूहों के माध्यम से प्रसारित हो रहा अपंजीकृत इंस्टेंट-लोन APK',
  'Verify off-campus recruiter email domains before sharing Aadhaar or PAN copies':
    'Aadhaar या PAN प्रतियां साझा करने से पहले ऑफ-कैंपस भर्तीकर्ता ईमेल डोमेन की जांच करें',
  'Prepaid task & "guaranteed placement" paid-training campaigns targeting freshers':
    'फ्रेशर्स को निशाना बनाने वाले प्रीपेड टास्क और "गारंटीड प्लेसमेंट" सशुल्क प्रशिक्षण अभियान',
};
