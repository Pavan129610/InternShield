export const STUDENT_HI: Record<string, string> = {
  // WorkflowStepper.tsx
  'Verification workflow progress': 'सत्यापन कार्यप्रवाह प्रगति',
  'Select Type': 'प्रकार चुनें',
  Type: 'प्रकार',
  'Enter Information': 'जानकारी दर्ज करें',
  Details: 'विवरण',
  Review: 'समीक्षा',
  Analysis: 'विश्लेषण',
  Analyze: 'विश्लेषण',
  Results: 'परिणाम',

  // FileDropzone.tsx
  'Unable to validate the selected file.': 'चयनित फ़ाइल की पुष्टि नहीं की जा सकी।',
  'Validated statically (not executed)': 'स्थैतिक रूप से मान्य (निष्पादित नहीं)',
  'Remove {name}': '{name} हटाएं',
  Remove: 'हटाएं',
  'Click to choose a file or drag and drop': 'फ़ाइल चुनने के लिए क्लिक करें या यहाँ खींचकर छोड़ें',
  'Static inspection only — executable files and APKs are blocked and never executed.':
    'केवल स्थैतिक जांच — निष्पादन योग्य फ़ाइलें और APK ब्लॉक किए जाते हैं और कभी चलाए नहीं जाते।',

  // AnalysisProgressCard.tsx
  'Validating submission': 'सबमिशन की पुष्टि की जा रही है',
  'Checking file format, size boundaries, and required submission fields statically.':
    'फ़ाइल प्रारूप, आकार सीमाओं और आवश्यक सबमिशन फ़ील्ड की स्थैतिक जांच की जा रही है।',
  'Extracting information': 'जानकारी निकाली जा रही है',
  'Parsing submitted text, sender details, URLs, and document metadata.':
    'प्रस्तुत टेक्स्ट, प्रेषक विवरण, URL और दस्तावेज़ मेटाडेटा का विश्लेषण किया जा रहा है।',
  'Checking available indicators': 'उपलब्ध संकेतकों की जांच की जा रही है',
  'Screening against scam fee phrases, urgency cues, and demo registry entries.':
    'धोखाधड़ी शुल्क वाक्यांशों, तात्कालिकता संकेतों और डेमो रजिस्ट्री प्रविष्टियों के विरुद्ध जांच जारी है।',
  'Preparing risk assessment': 'जोखिम आकलन तैयार किया जा रहा है',
  'Composing explainable risk indicators, advisory verdict, and next steps.':
    'व्याख्या योग्य जोखिम संकेतक, सलाहकारी निष्कर्ष और अगले चरण तैयार किए जा रहे हैं।',
  'Running Prototype Assessment': 'प्रोटोटाइप आकलन चल रहा है',
  Evaluating: 'मूल्यांकन जारी:',
  'Analysis stages': 'विश्लेषण चरण',
  'Prototype simulation notice:': 'प्रोटोटाइप सिमुलेशन सूचना:',
  'This stage runs local indicator screening only. Real external WHOIS/DNS, MCA company registry, live OCR, and app-store API lookups are not connected in this prototype.':
    'यह चरण केवल स्थानीय संकेतक जांच चलाता है। इस प्रोटोटाइप में वास्तविक बाहरी WHOIS/DNS, MCA कंपनी रजिस्ट्री, लाइव OCR और ऐप-स्टोर API जांचें कनेक्ट नहीं हैं।',

  // VerificationResultView.tsx
  'Simulated Analysis Report (Prototype)': 'सिम्युलेटेड विश्लेषण रिपोर्ट (प्रोटोटाइप)',
  'Generated locally for demonstration and saved to your Verification History. External WHOIS, MCA registry, live OCR, and app-store checks are not connected.':
    'प्रदर्शन के लिए स्थानीय रूप से निर्मित और आपके सत्यापन इतिहास में सहेजी गई। बाहरी WHOIS, MCA रजिस्ट्री, लाइव OCR और ऐप-स्टोर जांचें कनेक्ट नहीं हैं।',
  'ID:': 'ID:',
  'Analysis Could Not Be Completed': 'विश्लेषण पूरा नहीं हो सका',
  'Your submission record ({id}) has been saved with a Failed status so no details are lost (NFR-REL-04). Retry the assessment or edit your inputs below.':
    'आपका सबमिशन रिकॉर्ड ({id}) "विफल" स्थिति के साथ सहेजा गया है ताकि कोई विवरण नष्ट न हो (NFR-REL-04)। आकलन पुनः प्रयास करें या नीचे अपने इनपुट संपादित करें।',
  'Retry Analysis': 'विश्लेषण पुनः प्रयास करें',
  'Edit Submission': 'सबमिशन संपादित करें',
  'Return to Dashboard': 'डैशबोर्ड पर लौटें',
  Model: 'मॉडल',
  'Confidence {percent}%': 'विश्वास स्तर {percent}%',
  'Attached file:': 'संलग्न फ़ाइल:',
  'Provide a complete offer document, job URL, or full message text to generate a scored assessment.':
    'स्कोर आधारित आकलन प्राप्त करने के लिए पूरा ऑफर दस्तावेज़, जॉब URL या पूरा संदेश टेक्स्ट प्रदान करें।',
  'Provide More Details': 'अधिक विवरण प्रदान करें',
  'Checks Performed': 'की गई जांचें',
  'Simulated local screening results alongside external lookups marked unavailable.':
    'अनुपलब्ध चिह्नित बाहरी जांचों के साथ सिम्युलेटेड स्थानीय जांच परिणाम।',
  'Key Indicators & Evidence': 'प्रमुख संकेतक और साक्ष्य',
  'Plain-language reasons contributing to this advisory assessment.':
    'इस सलाहकारी आकलन में योगदान देने वाले सरल-भाषा कारण।',
  'Advisory guidance only — always verify independently before acting.':
    'केवल सलाहकारी मार्गदर्शन — कार्रवाई करने से पहले हमेशा स्वतंत्र पुष्टि करें।',
  'Report financial fraud at cybercrime.gov.in (Helpline 1930)':
    'वित्तीय धोखाधड़ी की रिपोर्ट cybercrime.gov.in (हेल्पलाइन 1930) पर करें',
  'Back to Dashboard': 'डैशबोर्ड पर वापस जाएं',
  'Verify Another': 'एक और सत्यापित करें',
  'Open Saved Report': 'सहेजी गई रिपोर्ट खोलें',

  // RiskScoreMeter.tsx
  'Assessment Failed': 'आकलन विफल',
  'Assessment In Progress': 'आकलन प्रगति पर',
  'Critical Risk Detected': 'गंभीर जोखिम पाया गया',
  'High Risk Detected': 'उच्च जोखिम पाया गया',
  'Moderate Caution Advised': 'मध्यम सावधानी की सलाह',
  'Low Risk Indicators': 'निम्न जोखिम संकेतक',
  'Unable to Determine Risk': 'जोखिम निर्धारित करने में असमर्थ',
  'Pending Assessment': 'आकलन लंबित',
  'Composite risk score {score} out of 100, {headline}':
    'समग्र जोखिम स्कोर 100 में से {score}, {headline}',
  'Simulated Risk Score': 'सिम्युलेटेड जोखिम स्कोर',
  'of 100': '100 में से',
  'Not scored': 'स्कोर नहीं किया गया',
  'Risk Severity Scale': 'जोखिम गंभीरता पैमाना',
  'Score position: {score}/100': 'स्कोर स्थिति: {score}/100',
  'Score unavailable': 'स्कोर अनुपलब्ध',
  'Confidence Indicator:': 'विश्वास संकेतक:',
  'Confidence level {level}, {bars} of 4 bars': 'विश्वास स्तर {level}, 4 में से {bars} बार',

  // FindingsSection.tsx
  'All Findings': 'सभी निष्कर्ष',
  'Risk & Caution': 'जोखिम और सावधानी',
  'Positive Signals': 'सकारात्मक संकेत',
  'Not Connected': 'कनेक्ट नहीं',
  'Detailed Evidence & Findings': 'विस्तृत साक्ष्य और निष्कर्ष',
  'Both positive and risk indicators evaluated from your submission, explained in plain language.':
    'आपके सबमिशन से मूल्यांकित सकारात्मक और जोखिम दोनों संकेतक, सरल भाषा में समझाए गए हैं।',
  'Filter findings': 'निष्कर्ष फ़िल्टर करें',
  'Unable to determine — insufficient verifiable evidence':
    'निर्धारित करने में असमर्थ — अपर्याप्त सत्यापन योग्य साक्ष्य',
  'InternShield avoids guessing when key identifiers (such as an official offer letter, corporate domain, job URL, or full message text) are missing. Submit additional evidence for a stronger assessment.':
    'जब मुख्य पहचानकर्ता (जैसे आधिकारिक ऑफर लेटर, कॉर्पोरेट डोमेन, जॉब URL या पूरा संदेश टेक्स्ट) अनुपस्थित हों, तो InternShield अनुमान लगाने से बचता है। अधिक सटीक आकलन के लिए अतिरिक्त साक्ष्य सबमिट करें।',
  'Submit More Evidence': 'अधिक साक्ष्य सबमिट करें',
  'Detailed findings will populate here as soon as analysis finishes.':
    'विश्लेषण पूरा होते ही विस्तृत निष्कर्ष यहाँ दिखाई देंगे।',
  'No findings in this filter category for the current submission.':
    'वर्तमान सबमिशन के लिए इस फ़िल्टर श्रेणी में कोई निष्कर्ष नहीं है।',
  'Observed Evidence': 'देखे गए साक्ष्य',
  'Why it matters:': 'यह क्यों महत्वपूर्ण है:',

  // ReportFeedbackCard.tsx
  'Accurate assessment': 'सटीक आकलन',
  'Partially accurate': 'आंशिक रूप से सटीक',
  'Inaccurate / false signal': 'गलत / झूठा संकेत',
  'Select whether this assessment was accurate, partially accurate, or inaccurate.':
    'चुनें कि यह आकलन सटीक, आंशिक रूप से सटीक या गलत था।',
  'Submit Assessment Feedback': 'आकलन प्रतिक्रिया सबमिट करें',
  'Help improve indicator explanations and false-positive screening (FR-RPT-05).':
    'संकेतक स्पष्टीकरण और गलत-संकेत जांच को बेहतर बनाने में मदद करें (FR-RPT-05)।',
  'Assessment accuracy rating': 'आकलन सटीकता रेटिंग',
  'Additional Context (Optional)': 'अतिरिक्त संदर्भ (वैकल्पिक)',
  'Let us know if any finding was unclear or if you verified the entity independently.':
    'हमें बताएं कि क्या कोई निष्कर्ष अस्पष्ट था या आपने संस्था की स्वतंत्र पुष्टि की है।',
  'Share optional feedback on the accuracy or clarity of these findings...':
    'इन निष्कर्षों की सटीकता या स्पष्टता पर वैकल्पिक प्रतिक्रिया साझा करें...',
  'Feedback recorded ({date}) for quality review.':
    'गुणवत्ता समीक्षा के लिए प्रतिक्रिया ({date}) दर्ज की गई।',
  'Feedback recorded for quality review.': 'गुणवत्ता समीक्षा के लिए प्रतिक्रिया दर्ज की गई।',
  'Update Feedback': 'प्रतिक्रिया अपडेट करें',
  'Submit Feedback': 'प्रतिक्रिया सबमिट करें',

  // ShareReportModal.tsx
  'InternShield Risk Assessment Summary (Simulated Prototype)':
    'InternShield जोखिम आकलन सारांश (सिम्युलेटेड प्रोटोटाइप)',
  'Verification ID:': 'सत्यापन ID:',
  'Submitted Item:': 'प्रस्तुत आइटम:',
  'Type:': 'प्रकार:',
  'Date:': 'तिथि:',
  'Risk Score:': 'जोखिम स्कोर:',
  'Category:': 'श्रेणी:',
  'Summary:': 'सारांश:',
  'Disclaimer:': 'अस्वीकरण:',
  'Share Risk Assessment Report': 'जोखिम आकलन रिपोर्ट साझा करें',
  'Reports stay strictly private to your account unless you explicitly share them.':
    'जब तक आप स्पष्ट रूप से साझा न करें, रिपोर्ट आपके खाते में पूरी तरह निजी रहती हैं।',
  'Share with Institution Placement Cell': 'संस्थान प्लेसमेंट सेल के साथ साझा करें',
  'Send this advisory summary to your institution’s Placement Cell Officer so they can vet the recruiter or warn other students (FR-RPT-06).':
    'यह सलाहकारी सारांश अपने संस्थान के प्लेसमेंट सेल अधिकारी को भेजें ताकि वे भर्तीकर्ता की जांच कर सकें या अन्य छात्रों को सचेत कर सकें (FR-RPT-06)।',
  'Shared with your Placement Cell (explicit consent recorded).':
    'आपके प्लेसमेंट सेल के साथ साझा किया गया (स्पष्ट सहमति दर्ज)।',
  'I explicitly consent to share this report with my Placement Cell Officer':
    'मैं इस रिपोर्ट को अपने प्लेसमेंट सेल अधिकारी के साथ साझा करने की स्पष्ट सहमति देता/देती हूँ',
  'Only this report summary is shared; your other verification history remains private.':
    'केवल इस रिपोर्ट का सारांश साझा किया जाता है; आपका शेष सत्यापन इतिहास निजी रहता है।',
  'Confirm & Share with Placement Cell': 'पुष्टि करें और प्लेसमेंट सेल के साथ साझा करें',
  'Copy Advisory Summary': 'सलाहकारी सारांश कॉपी करें',
  'Copy a plain-text summary (including the simulated notice and disclaimer) to share with a mentor or faculty advisor.':
    'मेंटर या संकाय सलाहकार के साथ साझा करने के लिए सादा-टेक्स्ट सारांश (सिम्युलेटेड सूचना और अस्वीकरण सहित) कॉपी करें।',
  Copied: 'कॉपी किया गया',
  'Copy text': 'टेक्स्ट कॉपी करें',

  // RiskOverviewChart.tsx
  'Risk Overview': 'जोखिम अवलोकन',
  'Distribution across your completed Low, Medium, High, and Critical assessments.':
    'आपके पूर्ण निम्न, मध्यम, उच्च और गंभीर आकलनों का वितरण।',
  '{count} completed': '{count} पूर्ण',
  'No risk breakdown yet': 'अभी कोई जोखिम विवरण नहीं',
  'Complete your first offer, message, or lending-app verification to see how assessments distribute across risk levels.':
    'यह देखने के लिए कि आकलन जोखिम स्तरों में कैसे वितरित होते हैं, अपना पहला ऑफर, संदेश या लोन-ऐप सत्यापन पूरा करें।',
  '{count} assessment': '{count} आकलन',
  '{count} assessments': '{count} आकलन',
  Count: 'संख्या',

  // StudentDashboardPage.tsx
  'Offer Letter': 'ऑफर लेटर',
  'Job Posting': 'जॉब पोस्टिंग',
  'Recruiter Message': 'भर्तीकर्ता संदेश',
  'Loan / Finance App': 'लोन / फाइनेंस ऐप',
  'Verify an offer': 'ऑफर सत्यापित करें',
  'Offer letter, posting, or email': 'ऑफर लेटर, पोस्टिंग या ईमेल',
  'Check a recruiter': 'भर्तीकर्ता की जांच करें',
  'Verified badge & domain lookup': 'सत्यापित बैज और डोमेन जांच',
  'Check a loan app': 'लोन ऐप की जांच करें',
  'Permissions & RBI lender check': 'अनुमतियां और RBI ऋणदाता जांच',
  'Report a scam': 'घोटाले की रिपोर्ट करें',
  'Warn your campus anonymously': 'अपने कैंपस को गुमनाम रूप से सतर्क करें',
  'Good evening, {name}': 'शुभ संध्या, {name}',
  'Stay informed. Verify before you trust.': 'सतर्क रहें। भरोसा करने से पहले सत्यापन करें।',
  Student: 'छात्र',
  Overview: 'अवलोकन',
  'Jump to student sections...': 'छात्र अनुभागों पर जाएं...',
  'Verify an opportunity': 'अवसर सत्यापित करें',
  'Verification summary': 'सत्यापन सारांश',
  'Total verifications': 'कुल सत्यापन',
  'Saved submissions in this account': 'इस खाते में सहेजे गए सबमिशन',
  'High-risk items detected': 'उच्च-जोखिम आइटम पाए गए',
  'Scored high or critical risk': 'उच्च या गंभीर जोखिम स्कोर वाले',
  'Pending verifications': 'लंबित सत्यापन',
  'All checks completed': 'सभी जांचें पूर्ण',
  'Currently analyzing': 'वर्तमान में विश्लेषण जारी',
  'Scam reports submitted': 'सबमिट की गई घोटाला रिपोर्टें',
  'Private until moderated': 'मॉडरेशन तक निजी',
  'Quick actions': 'त्वरित कार्य',
  'Recent activity': 'हाल की गतिविधि',
  'Recent Activity': 'हाल की गतिविधि',
  'Your latest internship, job offer, recruiter message, and lending-app checks.':
    'आपकी नवीनतम इंटर्नशिप, जॉब ऑफर, भर्तीकर्ता संदेश और लोन-ऐप जांचें।',
  'Full History': 'पूरा इतिहास',
  'Search submission, company, or ID...': 'सबमिशन, कंपनी या ID खोजें...',
  'Search recent verifications': 'हाल के सत्यापन खोजें',
  'Filter by submission type': 'सबमिशन प्रकार के अनुसार फ़िल्टर करें',
  'All types': 'सभी प्रकार',
  'Filter by risk category': 'जोखिम श्रेणी के अनुसार फ़िल्टर करें',
  'All risk levels': 'सभी जोखिम स्तर',
  'Pending Analysis': 'विश्लेषण लंबित',
  'Analysis Failed': 'विश्लेषण विफल',
  Reset: 'रीसेट करें',
  'No verification activity yet': 'अभी कोई सत्यापन गतिविधि नहीं',
  'Upload an offer letter, paste a recruiter message, or check a lending app to generate your first explainable risk report.':
    'अपनी पहली व्याख्या योग्य जोखिम रिपोर्ट बनाने के लिए ऑफर लेटर अपलोड करें, भर्तीकर्ता संदेश पेस्ट करें या लोन ऐप जांचें।',
  'No matching submissions': 'कोई मेल खाता सबमिशन नहीं',
  'No verification records match your current search or filter selection.':
    'कोई भी सत्यापन रिकॉर्ड आपकी वर्तमान खोज या फ़िल्टर चयन से मेल नहीं खाता।',
  'Clear filters': 'फ़िल्टर साफ़ करें',
  'Submission name': 'सबमिशन नाम',
  'Submission type': 'सबमिशन प्रकार',
  'Risk category': 'जोखिम श्रेणी',
  'Submission date': 'सबमिशन तिथि',
  'Analysis status': 'विश्लेषण स्थिति',
  Report: 'रिपोर्ट',
  'Pending score': 'स्कोर लंबित',
  'View report': 'रिपोर्ट देखें',
  'Showing {start}–{end} of {total} submissions': 'कुल {total} में से {start}–{end} सबमिशन दिखाए जा रहे हैं',
  Previous: 'पिछला',
  Next: 'अगला',
  'Risk overview and campus safety': 'जोखिम अवलोकन और कैंपस सुरक्षा',
  'Campus Safety': 'कैंपस सुरक्षा',
  'Recent scam advisories for students.': 'छात्रों के लिए हाल के घोटाला परामर्श।',
  'Helpline 1930 · cybercrime.gov.in': 'हेल्पलाइन 1930 · cybercrime.gov.in',
  'View all': 'सभी देखें',

  // VerifyWorkflowPage.tsx
  'Internship or job offer': 'इंटर्नशिप या जॉब ऑफर',
  'Check an offer letter PDF, image, or DOCX for upfront fee demands, domain anomalies, and missing corporate clauses.':
    'अग्रिम शुल्क मांग, डोमेन विसंगतियों और अनुपस्थित कॉर्पोरेट शर्तों के लिए ऑफर लेटर PDF, छवि या DOCX की जांच करें।',
  'PDF, JPG, PNG, DOCX (max 10 MB)': 'PDF, JPG, PNG, DOCX (अधिकतम 10 MB)',
  'Job or internship posting': 'जॉब या इंटर्नशिप पोस्टिंग',
  'Screen a public job board URL or pasted role description for guaranteed-placement traps and unverified contacts.':
    'गारंटीड-प्लेसमेंट जाल और असत्यापित संपर्कों के लिए सार्वजनिक जॉब बोर्ड URL या पेस्ट किए गए विवरण की जांच करें।',
  'Posting URL or pasted text': 'पोस्टिंग URL या पेस्ट किया गया टेक्स्ट',
  'Recruiter communication': 'भर्तीकर्ता संवाद',
  'Evaluate suspicious recruiter emails, WhatsApp or Telegram messages, and chat screenshots for impersonation cues.':
    'प्रतिरूपण संकेतों के लिए संदिग्ध भर्तीकर्ता ईमेल, WhatsApp या Telegram संदेश और चैट स्क्रीनशॉट का मूल्यांकन करें।',
  'Email/message text & screenshots': 'ईमेल/संदेश टेक्स्ट और स्क्रीनशॉट',
  'Loan or finance app': 'लोन या फाइनेंस ऐप',
  'Inspect a student lending or credit app before installing it using static package metadata and permission risk checks.':
    'इंस्टॉल करने से पहले स्थैतिक पैकेज मेटाडेटा और अनुमति जोखिम जांच का उपयोग करके छात्र ऋण या क्रेडिट ऐप का निरीक्षण करें।',
  'App-store URL or package name': 'ऐप-स्टोर URL या पैकेज नाम',
  'Offer Title or Role': 'ऑफर शीर्षक या भूमिका',
  'e.g. Summer Backend Engineering Intern Offer': 'उदा. समर बैकएंड इंजीनियरिंग इंटर्न ऑफर',
  'Company or Issuing Organization': 'कंपनी या जारीकर्ता संगठन',
  'e.g. ApexGlobal Cloud Solutions': 'उदा. ApexGlobal Cloud Solutions',
  'Role or Posting Title': 'भूमिका या पोस्टिंग शीर्षक',
  'e.g. Remote Data Analyst Internship': 'उदा. रिमोट डेटा एनालिस्ट इंटर्नशिप',
  'Company or Platform Name': 'कंपनी या प्लेटफ़ॉर्म नाम',
  'e.g. BrightPath Analytics Hub': 'उदा. BrightPath Analytics Hub',
  'Message Subject or Summary': 'संदेश विषय या सारांश',
  'e.g. Urgent Interview Confirmation on WhatsApp': 'उदा. WhatsApp पर तत्काल साक्षात्कार पुष्टि',
  'Organization or Recruiter Name': 'संगठन या भर्तीकर्ता नाम',
  'e.g. Kinetix Systems Pvt. Ltd.': 'उदा. Kinetix Systems Pvt. Ltd.',
  'App Display Name': 'ऐप प्रदर्शन नाम',
  'e.g. QuickRupee Student Cash': 'उदा. QuickRupee Student Cash',
  'Developer or NBFC Name': 'डेवलपर या NBFC नाम',
  'e.g. QuickRupee FinServe (or Unknown)': 'उदा. QuickRupee FinServe (या अज्ञात)',
  'Upfront registration or training fee': 'अग्रिम पंजीकरण या प्रशिक्षण शुल्क',
  'Refundable security deposit': 'वापसी योग्य सुरक्षा जमा राशि',
  'Bank OTP or UPI PIN': 'बैंक OTP या UPI PIN',
  'Aadhaar, PAN, or bank passbook copy': 'Aadhaar, PAN, या बैंक पासबुक प्रति',
  'Enter a short title to identify this verification.': 'इस सत्यापन की पहचान के लिए एक संक्षिप्त शीर्षक दर्ज करें।',
  'Enter the company, recruiter, or app name.': 'कंपनी, भर्तीकर्ता या ऐप का नाम दर्ज करें।',
  'Upload an offer letter file (PDF, JPG, PNG, or DOCX) or paste the offer text to continue.':
    'आगे बढ़ने के लिए ऑफर लेटर फ़ाइल (PDF, JPG, PNG, या DOCX) अपलोड करें या ऑफर टेक्स्ट पेस्ट करें।',
  'Enter a job posting URL or paste the posting text to continue.':
    'आगे बढ़ने के लिए जॉब पोस्टिंग URL दर्ज करें या पोस्टिंग टेक्स्ट पेस्ट करें।',
  'Enter a valid URL starting with http:// or https://.':
    'http:// या https:// से शुरू होने वाला एक मान्य URL दर्ज करें।',
  'Paste the recruiter email/message text or upload a chat screenshot to continue.':
    'आगे बढ़ने के लिए भर्तीकर्ता ईमेल/संदेश टेक्स्ट पेस्ट करें या चैट स्क्रीनशॉट अपलोड करें।',
  'Enter an App Store / Play Store URL or Android package name (e.g. com.example.app).':
    'App Store / Play Store URL या Android पैकेज नाम (उदा. com.example.app) दर्ज करें।',
  'Direct .apk downloads are not accepted or executed. Enter the official store URL or package ID.':
    'सीधे .apk डाउनलोड स्वीकार या निष्पादित नहीं किए जाते। आधिकारिक स्टोर URL या पैकेज ID दर्ज करें।',
  'Enter a valid http(s) store URL or an Android package name (e.g. com.company.app).':
    'एक मान्य http(s) स्टोर URL या Android पैकेज नाम (उदा. com.company.app) दर्ज करें।',
  'You must confirm consent to process this submission before running the assessment.':
    'आकलन चलाने से पहले आपको इस सबमिशन को संसाधित करने की सहमति की पुष्टि करनी होगी।',
  'Not specified': 'निर्दिष्ट नहीं',
  'Yes — payment, deposit, OTP, or personal documents requested':
    'हाँ — भुगतान, जमा राशि, OTP या व्यक्तिगत दस्तावेज़ मांगे गए',
  'No — none requested': 'नहीं — कुछ नहीं मांगा गया',
  'Loan App Check': 'लोन ऐप जांच',
  'Verify Opportunity': 'अवसर सत्यापित करें',
  'Evaluate a lending or finance app using static metadata and permission screening before installing it.':
    'इंस्टॉल करने से पहले स्थैतिक मेटाडेटा और अनुमति जांच का उपयोग करके ऋण या वित्त ऐप का मूल्यांकन करें।',
  'Follow the step-by-step workflow to screen an offer letter, job posting, recruiter message, or lending app.':
    'ऑफर लेटर, जॉब पोस्टिंग, भर्तीकर्ता संदेश या लोन ऐप की जांच के लिए चरण-दर-चरण कार्यप्रवाह का पालन करें।',
  'Step 1 · Select Verification Type': 'चरण 1 · सत्यापन प्रकार चुनें',
  'Choose what you want InternShield to evaluate. Each type uses tailored input validation and indicator checks.':
    'चुनें कि आप InternShield से क्या मूल्यांकन करवाना चाहते हैं। प्रत्येक प्रकार विशिष्ट इनपुट सत्यापन और संकेतक जांच का उपयोग करता है।',
  'Verification type': 'सत्यापन प्रकार',
  'Accepts:': 'स्वीकार्य:',
  Continue: 'आगे बढ़ें',
  'Step 2 · Enter Information': 'चरण 2 · जानकारी दर्ज करें',
  'Selected type:': 'चयनित प्रकार:',
  'Load sample data': 'नमूना डेटा लोड करें',
  'Upload Offer Letter Document': 'ऑफर लेटर दस्तावेज़ अपलोड करें',
  'Accepted formats: PDF, JPG, PNG, or DOCX up to 10 MB. Files are inspected statically and never executed.':
    'स्वीकार्य प्रारूप: 10 MB तक PDF, JPG, PNG, या DOCX। फ़ाइलों की जांच स्थैतिक रूप से होती है और उन्हें कभी निष्पादित नहीं किया जाता।',
  'Key Offer Clauses or Email Text (Optional if file uploaded)':
    'मुख्य ऑफर शर्तें या ईमेल टेक्स्ट (फ़ाइल अपलोड होने पर वैकल्पिक)',
  'Paste stipend terms, joining instructions, sender email, or fee clauses for deeper text screening.':
    'गहन टेक्स्ट जांच के लिए स्टाइपेंड शर्तें, जॉइनिंग निर्देश, प्रेषक ईमेल या शुल्क शर्तें पेस्ट करें।',
  'Paste key text from the offer letter or accompanying email...':
    'ऑफर लेटर या संलग्न ईमेल से मुख्य टेक्स्ट पेस्ट करें...',
  'Job or Internship Posting URL': 'जॉब या इंटर्नशिप पोस्टिंग URL',
  'Paste a public listing link (http:// or https://), or leave blank if pasting text below.':
    'सार्वजनिक सूची लिंक (http:// या https://) पेस्ट करें, या नीचे टेक्स्ट पेस्ट करने पर खाली छोड़ दें।',
  'Pasted Job Posting Text': 'पेस्ट किया गया जॉब पोस्टिंग टेक्स्ट',
  'Include role description, stipend/salary, contact email, and any application fee notes.':
    'भूमिका विवरण, स्टाइपेंड/वेतन, संपर्क ईमेल और कोई भी आवेदन शुल्क नोट शामिल करें।',
  'Paste the full job or internship posting text here...':
    'पूरा जॉब या इंटर्नशिप पोस्टिंग टेक्स्ट यहाँ पेस्ट करें...',
  'Sender Email Address, Phone, or Handle (Optional)': 'प्रेषक ईमेल पता, फ़ोन या हैंडल (वैकल्पिक)',
  'Example: hr@company.com, WhatsApp number, or Telegram handle.':
    'उदाहरण: hr@company.com, WhatsApp नंबर, या Telegram हैंडल।',
  'Email or Message Text': 'ईमेल या संदेश टेक्स्ट',
  'Paste the full recruiter email, WhatsApp message, or Telegram chat.':
    'पूरा भर्तीकर्ता ईमेल, WhatsApp संदेश या Telegram चैट पेस्ट करें।',
  'Paste the recruiter communication text here...': 'भर्तीकर्ता संवाद टेक्स्ट यहाँ पेस्ट करें...',
  'Upload Chat or Email Screenshot (Optional)': 'चैट या ईमेल स्क्रीनशॉट अपलोड करें (वैकल्पिक)',
  'JPG, PNG, or WEBP up to 10 MB.': '10 MB तक JPG, PNG, या WEBP।',
  'App Store URL or Android Package Name': 'ऐप स्टोर URL या Android पैकेज नाम',
  'Enter a Play Store / App Store link or Android package ID (e.g. com.company.loanapp). APK files are never executed.':
    'Play Store / App Store लिंक या Android पैकेज ID (उदा. com.company.loanapp) दर्ज करें। APK फ़ाइलें कभी निष्पादित नहीं की जातीं।',
  'Requested Permissions, Interest Terms, or Messages (Optional)':
    'अनुरोधित अनुमतियां, ब्याज शर्तें या संदेश (वैकल्पिक)',
  'Note whether the app requests contacts, gallery, SMS, or call-log permissions, or lacks an RBI NBFC disclosure.':
    'दर्ज करें कि क्या ऐप संपर्क, गैलरी, SMS या कॉल-लॉग अनुमतियां मांगता है, या उसमें RBI NBFC खुलासे का अभाव है।',
  'Describe any permissions requested, hidden fees, or recovery messages...':
    'मांगी गई किसी भी अनुमति, छिपे हुए शुल्क या वसूली संदेशों का वर्णन करें...',
  'Has the recruiter requested an upfront payment, security deposit, OTP or personal documents?':
    'क्या भर्तीकर्ता ने अग्रिम भुगतान, सुरक्षा जमा, OTP या व्यक्तिगत दस्तावेज़ मांगे हैं?',
  Optional: 'वैकल्पिक',
  'Used directly as a high-confidence fraud indicator during risk scoring.':
    'जोखिम स्कोरिंग के दौरान सीधे उच्च-विश्वास धोखाधड़ी संकेतक के रूप में उपयोग किया जाता है।',
  'Payment or document request status': 'भुगतान या दस्तावेज़ मांग स्थिति',
  'Prototype Simulation Outcome': 'प्रोटोटाइप सिमुलेशन परिणाम',
  'Leave on Standard to score your input, or test insufficient-information and failure handling.':
    'अपने इनपुट को स्कोर करने के लिए मानक पर छोड़ें, या अपर्याप्त-जानकारी और विफलता हैंडलिंग का परीक्षण करें।',
  'Prototype simulation outcome': 'प्रोटोटाइप सिमुलेशन परिणाम',
  'Standard simulated analysis': 'मानक सिम्युलेटेड विश्लेषण',
  'Test: Insufficient information': 'परीक्षण: अपर्याप्त जानकारी',
  'Test: Simulated failure': 'परीक्षण: सिम्युलेटेड विफलता',
  Back: 'वापस',
  'Review Submission': 'सबमिशन की समीक्षा करें',
  'Step 3 · Review & Confirm': 'चरण 3 · समीक्षा और पुष्टि करें',
  'Verify your details and confirm consent before submitting for prototype analysis.':
    'प्रोटोटाइप विश्लेषण के लिए सबमिट करने से पहले अपने विवरणों की जांच करें और सहमति की पुष्टि करें।',
  'Verification Type': 'सत्यापन प्रकार',
  'Upfront payment / OTP / documents': 'अग्रिम भुगतान / OTP / दस्तावेज़',
  'Items:': 'आइटम:',
  'Attached File': 'संलग्न फ़ाइल',
  'Static metadata only — never executed': 'केवल स्थैतिक मेटाडेटा — कभी निष्पादित नहीं',
  'Posting URL': 'पोस्टिंग URL',
  'Sender Details': 'प्रेषक विवरण',
  'App Store URL / Package ID': 'ऐप स्टोर URL / पैकेज ID',
  'Submitted Text': 'प्रस्तुत टेक्स्ट',
  'Privacy & Prototype Consent Notice (DPDP Act 2023)':
    'गोपनीयता और प्रोटोटाइप सहमति सूचना (DPDP अधिनियम 2023)',
  'Your submission stays private to your Student account and is not shared with your Placement Cell unless you explicitly choose to share the generated report. In this prototype, analysis is simulated locally and does not perform live external WHOIS, MCA registry, or app-store API lookups. Results are advisory only and do not constitute legal advice.':
    'आपका सबमिशन आपके छात्र खाते में निजी रहता है और आपके प्लेसमेंट सेल के साथ तब तक साझा नहीं किया जाता जब तक आप जनरेट की गई रिपोर्ट को साझा करने का विकल्प स्वयं न चुनें। इस प्रोटोटाइप में, विश्लेषण स्थानीय रूप से सिम्युलेटेड है और लाइव बाहरी WHOIS, MCA रजिस्ट्री या ऐप-स्टोर API जांच नहीं करता है। परिणाम केवल सलाहकारी हैं और कानूनी सलाह नहीं हैं।',
  'I consent to process this submission for simulated fraud risk assessment':
    'मैं सिम्युलेटेड धोखाधड़ी जोखिम आकलन के लिए इस सबमिशन को संसाधित करने की सहमति देता/देती हूँ',
  'I understand the output is advisory and that uploaded files are inspected statically.':
    'मैं समझता/समझती हूँ कि यह परिणाम सलाहकारी है और अपलोड की गई फ़ाइलों की जांच स्थैतिक रूप से की जाती है।',
  'Edit Details': 'विवरण संपादित करें',
  'Submit for Verification': 'सत्यापन के लिए सबमिट करें',

  // StudentReportDetailPage.tsx
  'Risk Report Not Found': 'जोखिम रिपोर्ट नहीं मिली',
  'The requested verification report could not be located in your account.':
    'अनुरोधित सत्यापन रिपोर्ट आपके खाते में नहीं मिल सकी।',
  'Verification report unavailable': 'सत्यापन रिपोर्ट अनुपलब्ध',
  'No report matching verification ID "{id}" was found in your account history.':
    'आपके खाता इतिहास में सत्यापन ID "{id}" से मेल खाने वाली कोई रिपोर्ट नहीं मिली।',
  'Select a submission from your dashboard or verification history to inspect its risk report.':
    'उसकी जोखिम रिपोर्ट देखने के लिए अपने डैशबोर्ड या सत्यापन इतिहास से कोई सबमिशन चुनें।',
  'View Verification History': 'सत्यापन इतिहास देखें',
  'Risk Assessment Report': 'जोखिम आकलन रिपोर्ट',
  'Verification {id} · {typeLabel}': 'सत्यापन {id} · {typeLabel}',
  'Simulated prototype notice': 'सिम्युलेटेड प्रोटोटाइप सूचना',
  'Simulated Demonstration Assessment (Prototype Mode)': 'सिम्युलेटेड प्रदर्शन आकलन (प्रोटोटाइप मोड)',
  'This report displays simulated risk indicators generated locally for prototype evaluation. Real external WHOIS/DNS, MCA company registry, live OCR, and app-store API verifications are not connected.':
    'यह रिपोर्ट प्रोटोटाइप मूल्यांकन के लिए स्थानीय रूप से निर्मित सिम्युलेटेड जोखिम संकेतक दिखाती है। वास्तविक बाहरी WHOIS/DNS, MCA कंपनी रजिस्ट्री, लाइव OCR और ऐप-स्टोर API सत्यापन कनेक्ट नहीं हैं।',
  'Simulated Output': 'सिम्युलेटेड आउटपुट',
  Shared: 'साझा किया गया',
  'Share Report': 'रिपोर्ट साझा करें',
  'PDF Downloaded': 'PDF डाउनलोड हो गया',
  'Download PDF': 'PDF डाउनलोड करें',
  'Unable to generate the PDF in this browser session. You can copy the report summary using Share Report instead.':
    'इस ब्राउज़र सत्र में PDF जनरेट करने में असमर्थ। इसके बजाय आप "रिपोर्ट साझा करें" का उपयोग करके रिपोर्ट सारांश कॉपी कर सकते हैं।',
  'Submitted organization / target:': 'प्रस्तुत संगठन / लक्ष्य:',
  'Report Ref:': 'रिपोर्ट संदर्भ:',
  'Engine:': 'इंजन:',
  'Verification ID': 'सत्यापन ID',
  'Submission Type': 'सबमिशन प्रकार',
  'Upfront Fee / OTP Flag': 'अग्रिम शुल्क / OTP संकेत',
  'Yes — reported by user': 'हाँ — उपयोगकर्ता द्वारा रिपोर्ट किया गया',
  'None reported': 'कोई रिपोर्ट नहीं',
  'Placement Cell Sharing': 'प्लेसमेंट सेल साझाकरण',
  'Shared with Placement Cell': 'प्लेसमेंट सेल के साथ साझा',
  'Private to your account': 'आपके खाते में निजी',
  'Risk Summary': 'जोखिम सारांश',
  'Composite score, risk tier, confidence indicator, and plain-language executive summary.':
    'समग्र स्कोर, जोखिम स्तर, विश्वास संकेतक और सरल-भाषा कार्यकारी सारांश।',
  'Re-verify Submission': 'सबमिशन पुनः सत्यापित करें',
  'Saved Submission Evidence': 'सहेजा गया सबमिशन साक्ष्य',
  'Static inspection only': 'केवल स्थैतिक जांच',
  'Sender / Contact': 'प्रेषक / संपर्क',
  'Submitted Text Excerpt': 'प्रस्तुत टेक्स्ट अंश',
  'Practical precautions tailored to this verification type and risk assessment.':
    'इस सत्यापन प्रकार और जोखिम आकलन के अनुरूप व्यावहारिक सावधानियाँ।',
  'National Cyber Crime Portal (Helpline 1930)': 'राष्ट्रीय साइबर अपराध पोर्टल (हेल्पलाइन 1930)',
  'Report Scam to Community': 'समुदाय को घोटाले की रिपोर्ट करें',
  'Download Report as PDF': 'रिपोर्ट PDF के रूप में डाउनलोड करें',
  'Advisory disclaimer': 'सलाहकारी अस्वीकरण',
  'Advisory Disclaimer': 'सलाहकारी अस्वीकरण',

  // WorkspaceModulePage.tsx
  Score: 'स्कोर',
  Date: 'तिथि',
  'Search past verifications...': 'पिछले सत्यापन खोजें...',
  'No verification history yet': 'अभी कोई सत्यापन इतिहास नहीं',
  'Your completed and pending verification reports will appear here.':
    'आपकी पूर्ण और लंबित सत्यापन रिपोर्टें यहाँ दिखाई देंगी।',
  Light: 'लाइट',
  'Clean off-white canvas with deep navy contrast.': 'गहरे नेवी कंट्रास्ट के साथ स्वच्छ ऑफ-व्हाइट कैनवास।',
  Dark: 'डार्क',
  'Low-glare dark slate surfaces for night sessions.': 'रात्रि सत्रों के लिए कम-चमक वाली गहरी स्लेट सतहें।',
  System: 'सिस्टम',
  'Automatically matches your device appearance.': 'स्वचालित रूप से आपके डिवाइस की दिखावट से मेल खाता है।',
  'Account Preferences': 'खाता प्राथमिकताएँ',
  'Manage display preferences for your {role} workspace.': 'अपने {role} कार्यक्षेत्र के लिए प्रदर्शन प्राथमिकताएँ प्रबंधित करें।',
  'Interface & Report Language': 'इंटरफ़ेस और रिपोर्ट भाषा',
  'English and Hindi are supported across all interfaces (NFR-USA-05).':
    'सभी इंटरफ़ेस पर अंग्रेज़ी और हिंदी समर्थित हैं (NFR-USA-05)।',
  'Preferences saved': 'प्राथमिकताएँ सहेजी गईं',
  'Save Changes': 'परिवर्तन सहेजें',
  'Appearance & Theme': 'दिखावट और थीम',
  'Choose how InternShield looks on this device. Changes apply immediately.':
    'चुनें कि InternShield इस डिवाइस पर कैसा दिखे। परिवर्तन तुरंत लागू होते हैं।',
  'Theme preference': 'थीम प्राथमिकता',
  'Following your device appearance (currently {mode} mode).':
    'आपके डिवाइस की दिखावट का अनुसरण कर रहा है (वर्तमान में {mode} मोड)।',
  'Currently using {mode} mode. Preference is saved on this browser.':
    'वर्तमान में {mode} मोड उपयोग में है। प्राथमिकता इस ब्राउज़र पर सहेजी गई है।',
  'Prototype Data Storage & Limitations': 'प्रोटोटाइप डेटा संग्रहण और सीमाएँ',
  'Transparent summary of how this demonstration stores data.':
    'यह प्रदर्शन डेटा कैसे संग्रहीत करता है, इसका पारदर्शी सारांश।',
  "InternShield is running with a centralized client-side demonstration data service. No production database or backend server is connected. Changes you make across Student, Recruiter, Placement Cell, and Administrator portals persist across navigation and refreshes in your browser's local storage only.":
    'InternShield एक केंद्रीकृत क्लाइंट-साइड प्रदर्शन डेटा सेवा के साथ चल रहा है। कोई उत्पादन डेटाबेस या बैकएंड सर्वर कनेक्ट नहीं है। छात्र, भर्तीकर्ता, प्लेसमेंट सेल और प्रशासक पोर्टल में आपके द्वारा किए गए परिवर्तन केवल आपके ब्राउज़र के स्थानीय स्टोरेज में सुरक्षित रहते हैं।',
  'Security boundary:': 'सुरक्षा सीमा:',
  'Passwords, API keys, and sensitive uploaded document files are never written to browser storage.':
    'पासवर्ड, API कुंजियाँ और संवेदनशील अपलोड की गई दस्तावेज़ फ़ाइलें कभी भी ब्राउज़र स्टोरेज में नहीं लिखी जातीं।',
  'Demonstration records restored to initial seed state.':
    'प्रदर्शन रिकॉर्ड प्रारंभिक स्थिति में पुनर्स्थापित कर दिए गए।',
  'Restore all demo records across every role to their initial state.':
    'प्रत्येक भूमिका में सभी डेमो रिकॉर्ड को उनकी प्रारंभिक स्थिति में पुनर्स्थापित करें।',
  'Reset Demo Data': 'डेमो डेटा रीसेट करें',
  'Reset demonstration dataset?': 'प्रदर्शन डेटासेट रीसेट करें?',
  'This restores all local prototype records (verifications, community reports, recruiter approvals, advisories, shared cases, and audit logs) back to their initial seeded state.':
    'यह सभी स्थानीय प्रोटोटाइप रिकॉर्ड (सत्यापन, सामुदायिक रिपोर्ट, भर्तीकर्ता स्वीकृतियाँ, परामर्श, साझा मामले और ऑडिट लॉग) को उनकी प्रारंभिक स्थिति में पुनर्स्थापित करता है।',
  'Reset Local Demo Data': 'स्थानीय डेमो डेटा रीसेट करें',
  'Search {section}...': '{section} खोजें...',
  '{section} Workspace Ready': '{section} कार्यक्षेत्र तैयार',
  'This route is connected to the {role} navigation shell and scoped for {srs}.':
    'यह मार्ग {role} नेविगेशन शेल से जुड़ा है और {srs} के लिए निर्धारित है।',
  'Back to Overview': 'अवलोकन पर वापस जाएं',

  // CampusAlertsPage.tsx
  'Paid an upfront fee / UPI transfer': 'अग्रिम शुल्क / UPI ट्रांसफर का भुगतान किया',
  'Financial Fraud → UPI / Online Banking Fraud': 'वित्तीय धोखाधड़ी → UPI / ऑनलाइन बैंकिंग धोखाधड़ी',
  'Call National Cyber Crime Helpline 1930 immediately (within the Golden Hour) to improve the chance of freezing transferred funds.':
    'स्थानांतरित धनराशि को फ्रीज़ करने की संभावना बढ़ाने के लिए तुरंत (गोल्डन आवर के भीतर) राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें।',
  'Save the 12-digit UPI UTR / transaction reference number and exact transfer timestamp.':
    '12-अंकीय UPI UTR / लेनदेन संदर्भ संख्या और सटीक ट्रांसफर समय सहेजें।',
  'Capture screenshots of the UPI payment receipt, beneficiary handle, and chat/offer letter.':
    'UPI भुगतान रसीद, लाभार्थी हैंडल और चैट/ऑफर लेटर के स्क्रीनशॉट सुरक्षित करें।',
  'Note the fraudster’s phone number, sender email address, and bank/wallet account details.':
    'धोखेबाज का फ़ोन नंबर, प्रेषक ईमेल पता और बैंक/वॉलेट खाता विवरण नोट करें।',
  'File your complaint manually at cybercrime.gov.in using the category above and keep your acknowledgement number.':
    'ऊपर दी गई श्रेणी का उपयोग करके cybercrime.gov.in पर अपनी शिकायत मैन्युअल रूप से दर्ज करें और अपनी पावती संख्या संभालकर रखें।',
  'Predatory loan app harassment': 'शोषक लोन ऐप द्वारा उत्पीड़न',
  'Other Cyber Crime → Unlawful Digital Lending / Extortion':
    'अन्य साइबर अपराध → अवैध डिजिटल ऋण / जबरन वसूली',
  'Do not pay extortion demands or install additional apps. Alert trusted contacts if the app accessed your phonebook.':
    'जबरन वसूली की मांग न मानें और अतिरिक्त ऐप इंस्टॉल न करें। यदि ऐप ने आपकी फ़ोनबुक तक पहुंच बनाई है तो विश्वसनीय संपर्कों को सूचित करें।',
  'Record the app name, Android package ID, download link/source, and developer details.':
    'ऐप का नाम, Android पैकेज ID, डाउनलोड लिंक/स्रोत और डेवलपर विवरण दर्ज करें।',
  'Save screenshots of threatening messages, call logs, and abusive WhatsApp numbers.':
    'धमकी भरे संदेशों, कॉल लॉग और अपमानजनक WhatsApp नंबरों के स्क्रीनशॉट सहेजें।',
  'Revoke contacts, SMS, storage, and call-log permissions and uninstall the app after preserving evidence.':
    'साक्ष्य सुरक्षित करने के बाद संपर्क, SMS, स्टोरेज और कॉल-लॉग अनुमतियाँ रद्द करें और ऐप को अनइंस्टॉल करें।',
  'Submit your complaint manually on cybercrime.gov.in and preserve your acknowledgement receipt.':
    'cybercrime.gov.in पर अपनी शिकायत मैन्युअल रूप से सबमिट करें और अपनी पावती रसीद सुरक्षित रखें।',
  'Shared Aadhaar, PAN, or OTP on fake offer': 'फर्जी ऑफर पर Aadhaar, PAN या OTP साझा किया',
  'Online Job Fraud / Identity Theft': 'ऑनलाइन जॉब धोखाधड़ी / पहचान की चोरी',
  'If a bank OTP was shared, contact your bank’s fraud desk immediately to block cards or net-banking access.':
    'यदि बैंक OTP साझा किया गया था, तो कार्ड या नेट-बैंकिंग पहुंच ब्लॉक करने के लिए तुरंत अपने बैंक के फ्रॉड डेस्क से संपर्क करें।',
  'Lock Aadhaar biometrics via the official UIDAI mAadhaar portal if Aadhaar details were shared.':
    'यदि Aadhaar विवरण साझा किए गए थे, तो आधिकारिक UIDAI mAadhaar पोर्टल के माध्यम से Aadhaar बायोमेट्रिक्स लॉक करें।',
  'Preserve the full offer letter PDF, recruiter email headers, and chat transcripts.':
    'पूरा ऑफर लेटर PDF, भर्तीकर्ता ईमेल हेडर और चैट प्रतिलिपियाँ सुरक्षित रखें।',
  'Monitor your bank statements and credit report for unauthorized accounts or inquiries.':
    'अनधिकृत खातों या पूछताछ के लिए अपने बैंक स्टेटमेंट और क्रेडिट रिपोर्ट की निगरानी करें।',
  'Report the impersonation manually on cybercrime.gov.in under Online Job Fraud.':
    'Online Job Fraud श्रेणी के अंतर्गत cybercrime.gov.in पर प्रतिरूपण की मैन्युअल रिपोर्ट करें।',
  'Campus Safety Alerts': 'कैंपस सुरक्षा अलर्ट',
  'Monitor active campus and national scam advisories with recommended precautions and guided cybercrime reporting.':
    'अनुशंसित सावधानियों और निर्देशित साइबर अपराध रिपोर्टिंग के साथ सक्रिय कैंपस और राष्ट्रीय घोटाला परामर्शों की निगरानी करें।',
  'Demonstration Campus Safety Feed:': 'प्रदर्शन कैंपस सुरक्षा फ़ीड:',
  'Advisories below use clearly labeled demonstration data illustrating common internship, recruitment, and lending-app scam patterns.':
    'नीचे दिए गए परामर्श सामान्य इंटर्नशिप, भर्ती और लोन-ऐप घोटाला पैटर्न को दर्शाने वाले स्पष्ट रूप से लेबल किए गए प्रदर्शन डेटा का उपयोग करते हैं।',
  'Search campus alerts...': 'कैंपस अलर्ट खोजें...',
  'Search campus alerts': 'कैंपस अलर्ट खोजें',
  'Filter alerts by category': 'श्रेणी के अनुसार अलर्ट फ़िल्टर करें',
  'All categories': 'सभी श्रेणियाँ',
  'Other employment scams': 'अन्य रोजगार घोटाले',
  'Filter alerts by severity': 'गंभीरता के अनुसार अलर्ट फ़िल्टर करें',
  'All severities': 'सभी गंभीरताएँ',
  'No matching campus alerts': 'कोई मेल खाता कैंपस अलर्ट नहीं',
  'Try clearing your search or severity filter to view all demonstration advisories.':
    'सभी प्रदर्शन परामर्श देखने के लिए अपनी खोज या गंभीरता फ़िल्टर साफ़ करें।',
  '{scope} Advisory': '{scope} परामर्श',
  'Recommended Precautions': 'अनुशंसित सावधानियाँ',
  'Guided Hand-Off: National Cyber Crime Reporting Portal':
    'निर्देशित मार्गदर्शन: राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
  'Prepare your evidence before filing an official complaint at cybercrime.gov.in or calling Helpline 1930 (FR-COM-05).':
    'cybercrime.gov.in पर आधिकारिक शिकायत दर्ज करने या हेल्पलाइन 1930 पर कॉल करने से पहले अपने साक्ष्य तैयार करें (FR-COM-05)।',
  'Helpline 1930': 'हेल्पलाइन 1930',
  'Manual Official Filing Only:': 'केवल मैन्युअल आधिकारिक शिकायत दर्ज:',
  'InternShield does not automatically file police reports or submit complaints to law enforcement on your behalf. Use the checklist below to prepare your evidence and submit directly on the official Government of India portal.':
    'InternShield आपकी ओर से स्वचालित रूप से पुलिस रिपोर्ट दर्ज नहीं करता या कानून प्रवर्तन को शिकायत सबमिट नहीं करता। अपने साक्ष्य तैयार करने और सीधे आधिकारिक भारत सरकार पोर्टल पर सबमिट करने के लिए नीचे दी गई चेकलिस्ट का उपयोग करें।',
  '1. Select what happened to see tailored filing guidance':
    '1. अनुरूप शिकायत मार्गदर्शन देखने के लिए चुनें कि क्या हुआ',
  'Incident scenario': 'घटना परिदृश्य',
  'Recommended Portal Category': 'अनुशंसित पोर्टल श्रेणी',
  'Opens the official Government of India portal in a new tab.':
    'नए टैब में भारत सरकार का आधिकारिक पोर्टल खोलता है।',
  'Proceed to cybercrime.gov.in': 'cybercrime.gov.in पर जाएं',

  // RecruiterDirectoryPage.tsx
  'Recruiter Verification Directory': 'भर्तीकर्ता सत्यापन निर्देशिका',
  'Verified Recruiter Directory': 'सत्यापित भर्तीकर्ता निर्देशिका',
  'Inspect recruiter verification status, domain evidence, and watchlist flags before approving campus drives.':
    'कैंपस ड्राइव स्वीकृत करने से पहले भर्तीकर्ता सत्यापन स्थिति, डोमेन साक्ष्य और वॉचलिस्ट चेतावनियों की जांच करें।',
  'Search demonstration employers to check verification status, domain records, and available verification evidence.':
    'सत्यापन स्थिति, डोमेन रिकॉर्ड और उपलब्ध सत्यापन साक्ष्य जांचने के लिए प्रदर्शन नियोक्ताओं को खोजें।',
  'Recruiter Verification': 'भर्तीकर्ता सत्यापन',
  'Verified Recruiters': 'सत्यापित भर्तीकर्ता',
  'Verify an Offer': 'ऑफर सत्यापित करें',
  'Demonstration Recruiter Registry:': 'प्रदर्शन भर्तीकर्ता रजिस्ट्री:',
  'All organizations listed below are fictional demonstration records. InternShield never displays a real company as officially verified without completed documentary verification.':
    'नीचे सूचीबद्ध सभी संगठन काल्पनिक प्रदर्शन रिकॉर्ड हैं। InternShield पूर्ण दस्तावेज़ी सत्यापन के बिना किसी वास्तविक कंपनी को कभी भी आधिकारिक रूप से सत्यापित नहीं दिखाता है।',
  'Filter by verified': 'सत्यापित के अनुसार फ़िल्टर करें',
  'Filter by pending review': 'समीक्षा लंबित के अनुसार फ़िल्टर करें',
  'Filter by unverified': 'असत्यापित के अनुसार फ़िल्टर करें',
  'Filter by flagged': 'चिह्नित के अनुसार फ़िल्टर करें',
  'Showing filtered status': 'फ़िल्टर की गई स्थिति दिखाई जा रही है',
  'Search company name, domain, CIN, or industry...': 'कंपनी नाम, डोमेन, CIN या उद्योग खोजें...',
  'Search recruiter directory': 'भर्तीकर्ता निर्देशिका खोजें',
  'Filter by verification status': 'सत्यापन स्थिति के अनुसार फ़िल्टर करें',
  'All statuses': 'सभी स्थितियाँ',
  Verified: 'सत्यापित',
  Pending: 'लंबित',
  Unverified: 'असत्यापित',
  Flagged: 'चिह्नित',
  'Filter by industry': 'उद्योग के अनुसार फ़िल्टर करें',
  'All industries': 'सभी उद्योग',
  'No matching organizations': 'कोई मेल खाता संगठन नहीं',
  'Try adjusting your search keywords, verification status, or industry filter.':
    'अपने खोज शब्द, सत्यापन स्थिति या उद्योग फ़िल्टर को समायोजित करने का प्रयास करें।',
  '{verified} of {total} checks verified': '{total} में से {verified} जांचें सत्यापित',
  'Campus Drive Vetting': 'कैंपस ड्राइव जांच',
  'Campus vetting status for {name}': '{name} के लिए कैंपस जांच स्थिति',
  'Demo Record · Updated {date}': 'डेमो रिकॉर्ड · अद्यतन {date}',
  'Company Profile': 'कंपनी प्रोफ़ाइल',

  // CompanyProfilePage.tsx
  'Verified (Demo)': 'सत्यापित (डेमो)',
  'Risk Signal': 'जोखिम संकेत',
  'Not Provided': 'प्रदान नहीं किया गया',
  'Company Profile Not Found': 'कंपनी प्रोफ़ाइल नहीं मिली',
  'The requested organization record was not found in the demonstration directory.':
    'अनुरोधित संगठन रिकॉर्ड प्रदर्शन निर्देशिका में नहीं मिला।',
  'Organization not found': 'संगठन नहीं मिला',
  'Return to the directory to browse demonstration organizations and verification records.':
    'प्रदर्शन संगठनों और सत्यापन रिकॉर्ड को ब्राउज़ करने के लिए निर्देशिका पर लौटें।',
  'Back to Directory': 'निर्देशिका पर वापस जाएं',
  '{industry} · Demonstration Recruiter Profile': '{industry} · प्रदर्शन भर्तीकर्ता प्रोफ़ाइल',
  'Submit Appeal': 'अपील सबमिट करें',
  'Demonstration Company Profile:': 'प्रदर्शन कंपनी प्रोफ़ाइल:',
  'This profile displays fictional demonstration verification evidence for prototype evaluation. Real companies are never marked as officially verified without audited corporate proof.':
    'यह प्रोफ़ाइल प्रोटोटाइप मूल्यांकन के लिए काल्पनिक प्रदर्शन सत्यापन साक्ष्य प्रदर्शित करती है। ऑडिट किए गए कॉर्पोरेट प्रमाण के बिना वास्तविक कंपनियों को कभी भी आधिकारिक रूप से सत्यापित चिह्नित नहीं किया जाता है।',
  'Demo Badge Valid Until': 'डेमो बैज वैधता अवधि',
  'Official Domain': 'आधिकारिक डोमेन',
  'Corporate Registration (CIN)': 'कॉर्पोरेट पंजीकरण (CIN)',
  'Last Reviewed': 'अंतिम समीक्षा',
  'Available Verification Evidence': 'उपलब्ध सत्यापन साक्ष्य',
  'Checkable indicators supporting this organization’s current registry status.':
    'इस संगठन की वर्तमान रजिस्ट्री स्थिति का समर्थन करने वाले जांच योग्य संकेतक।',
  'Published Demonstration Openings': 'प्रकाशित प्रदर्शन रिक्तियाँ',
  'Sample internships and entry-level roles linked to this verified demo profile.':
    'इस सत्यापित डेमो प्रोफ़ाइल से जुड़ी नमूना इंटर्नशिप और प्रवेश-स्तरीय भूमिकाएँ।',
  'Flagged Entity Notice & Appeal Process': 'चिह्नित संस्था सूचना और अपील प्रक्रिया',
  'Received an offer or message claiming to be from this company?':
    'क्या आपको इस कंपनी की ओर से होने का दावा करने वाला कोई ऑफर या संदेश मिला है?',
  'Students should avoid sharing fees or personal documents. Authorized representatives disputing a watchlist entry may submit an appeal with supporting documentation.':
    'छात्रों को शुल्क या व्यक्तिगत दस्तावेज़ साझा करने से बचना चाहिए। वॉचलिस्ट प्रविष्टि पर आपत्ति दर्ज करने वाले अधिकृत प्रतिनिधि सहायक दस्तावेज़ों के साथ अपील सबमिट कर सकते हैं।',
  'Even for verified organizations, impersonators can spoof company names. Always verify the exact sender domain and offer document.':
    'सत्यापित संगठनों के लिए भी, धोखेबाज कंपनी के नाम की नकल कर सकते हैं। हमेशा सटीक प्रेषक डोमेन और ऑफर दस्तावेज़ की जांच करें।',
  'Report Scam': 'घोटाले की रिपोर्ट करें',
  'Verify Offer': 'ऑफर सत्यापित करें',
  'Open Appeals Flow': 'अपील प्रक्रिया खोलें',

  // CommunityReportsPage.tsx & CommunityReportDetailPage.tsx
  'Moderated · Confirmed': 'मॉडरेटेड · पुष्टिकृत',
  'Not Published': 'प्रकाशित नहीं',
  'Community Scam Reports': 'सामुदायिक घोटाला रिपोर्टें',
  'Browse moderated scam warnings and privately submit suspected internship, job, recruiter, or lending-app scams.':
    'समीक्षित घोटाला चेतावनियाँ देखें और संदिग्ध इंटर्नशिप, नौकरी, भर्तीकर्ता या लोन-ऐप घोटालों की निजी रिपोर्ट सबमिट करें।',
  'Community Reports': 'सामुदायिक रिपोर्टें',
  'Report a Scam': 'घोटाले की रिपोर्ट करें',
  'Moderation & Privacy Policy:': 'मॉडरेशन और गोपनीयता नीति:',
  'Unmoderated accusations are never published publicly. All new reports enter a private':
    'बिना समीक्षा के आरोप कभी सार्वजनिक रूप से प्रकाशित नहीं किए जाते। सभी नई रिपोर्टें निजी',
  'queue for administrator review. Feed items below are clearly labeled demonstration patterns.':
    'कतार में प्रशासक समीक्षा के लिए जाती हैं। नीचे दिए गए फ़ीड आइटम स्पष्ट रूप से लेबल किए गए प्रदर्शन पैटर्न हैं।',
  'Community reports sections': 'सामुदायिक रिपोर्ट अनुभाग',
  'Community Feed': 'सामुदायिक फ़ीड',
  'Submit a Scam Report': 'घोटाला रिपोर्ट सबमिट करें',
  'My Submitted Reports': 'मेरी सबमिट की गई रिपोर्टें',
  'Enter a clear title summarizing the scam incident.':
    'घोटाले की घटना का सारांश बताने वाला स्पष्ट शीर्षक दर्ज करें।',
  'Enter the suspected organization, domain, handle, or app name.':
    'संदिग्ध संगठन, डोमेन, हैंडल या ऐप का नाम दर्ज करें।',
  'Provide factual details (at least 20 characters) describing what happened.':
    'क्या हुआ, इसका वर्णन करते हुए तथ्यात्मक विवरण (कम से कम 20 अक्षर) प्रदान करें।',
  'Report {id} submitted.': 'रिपोर्ट {id} सबमिट की गई।',
  'It is now shown at the top of your Community Feed with a':
    'यह अब आपके सामुदायिक फ़ीड में सबसे ऊपर दिखाई दे रही है, जिस पर',
  'badge and queued for Administrator review before becoming visible to other students.':
    'बैज लगा है और अन्य छात्रों को दिखने से पहले प्रशासक समीक्षा के लिए कतारबद्ध है।',
  'Search scam reports, domains, or IDs...': 'घोटाला रिपोर्टें, डोमेन या ID खोजें...',
  'Search community scam feed': 'सामुदायिक घोटाला फ़ीड खोजें',
  'Filter by scam category': 'घोटाला श्रेणी के अनुसार फ़िल्टर करें',
  'Filter by alert scope': 'अलर्ट दायरे के अनुसार फ़िल्टर करें',
  'All scopes': 'सभी दायरे',
  'No matching moderated reports': 'कोई मेल खाती समीक्षित रिपोर्ट नहीं',
  'No confirmed demonstration reports match your current search or category filter.':
    'कोई भी पुष्टिकृत प्रदर्शन रिपोर्ट आपकी वर्तमान खोज या श्रेणी फ़िल्टर से मेल नहीं खाती।',
  'Anonymous Reporter': 'अनाम रिपोर्टर',
  'Entity:': 'संस्था:',
  'View Details': 'विवरण देखें',
  'Report a Suspected Scam': 'संदिग्ध घोटाले की रिपोर्ट करें',
  'Submit factual details for administrator moderation. Unmoderated reports are kept private and are never auto-published.':
    'प्रशासक समीक्षा के लिए तथ्यात्मक विवरण सबमिट करें। असमीक्षित रिपोर्टें निजी रखी जाती हैं और कभी स्वतः प्रकाशित नहीं होतीं।',
  'Report Title': 'रिपोर्ट शीर्षक',
  'e.g. Fake onboarding deposit requested via WhatsApp':
    'उदा. WhatsApp पर फर्जी ऑनबोर्डिंग जमा राशि की मांग',
  'Scam Category': 'घोटाला श्रेणी',
  'Suspected Entity, Domain, Handle, or App': 'संदिग्ध संस्था, डोमेन, हैंडल या ऐप',
  'Incident Description': 'घटना विवरण',
  'Describe what happened, what payment or documents were requested, and how contact began.':
    'बताएं कि क्या हुआ, कौन से भुगतान या दस्तावेज़ मांगे गए और संपर्क कैसे शुरू हुआ।',
  'Provide objective, factual details...': 'वस्तुनिष्ठ, तथ्यात्मक विवरण प्रदान करें...',
  'Supporting Evidence Notes (Optional)': 'सहायक साक्ष्य नोट्स (वैकल्पिक)',
  'Include sender email address, UPI handle pattern, app package name, or job posting link.':
    'प्रेषक ईमेल पता, UPI हैंडल पैटर्न, ऐप पैकेज नाम या जॉब पोस्टिंग लिंक शामिल करें।',
  'e.g. Sent from free Gmail account requesting ₹2,500 deposit':
    'उदा. फ्री Gmail खाते से ₹2,500 जमा राशि की मांग करते हुए भेजा गया',
  'Supporting Evidence Upload (Optional)': 'सहायक साक्ष्य अपलोड (वैकल्पिक)',
  'Attach a redacted offer PDF or chat screenshot (max 10 MB, inspected statically).':
    'संपादित ऑफर PDF या चैट स्क्रीनशॉट संलग्न करें (अधिकतम 10 MB, स्थैतिक जांच)।',
  'Submit anonymously (recommended)': 'गुमनाम रूप से सबमिट करें (अनुशंसित)',
  'Your name, email, and student ID will never be exposed to other users, recruiters, or your institution (NFR-SEC-06).':
    'आपका नाम, ईमेल और छात्र ID कभी भी अन्य उपयोगकर्ताओं, भर्तीकर्ताओं या आपके संस्थान को नहीं दिखाए जाएंगे (NFR-SEC-06)।',
  'Submit for Moderation': 'मॉडरेशन के लिए सबमिट करें',
  'Anonymous Reporting Protection': 'अनाम रिपोर्टिंग सुरक्षा',
  'When anonymous reporting is enabled, reporter metadata is separated from the report content. Recruiters never have access to student reports, and Placement Cell Officers see only anonymized campus aggregates unless you explicitly share a risk report.':
    'जब अनाम रिपोर्टिंग सक्षम होती है, तो रिपोर्टर मेटाडेटा को रिपोर्ट सामग्री से अलग कर दिया जाता है। भर्तीकर्ताओं को छात्र रिपोर्टों की पहुंच कभी नहीं मिलती, और जब तक आप स्पष्ट रूप से जोखिम रिपोर्ट साझा न करें, प्लेसमेंट सेल अधिकारी केवल अनाम कैंपस आंकड़े देखते हैं।',
  'Before Publication': 'प्रकाशन से पहले',
  'Administrators review supporting evidence before confirming a report. Unmoderated accusations are never displayed publicly against organizations or individuals.':
    'रिपोर्ट की पुष्टि करने से पहले प्रशासक सहायक साक्ष्यों की समीक्षा करते हैं। संगठनों या व्यक्तियों के विरुद्ध असमीक्षित आरोप कभी सार्वजनिक नहीं किए जाते।',
  'Private tracker for reports you submitted, including items awaiting moderation.':
    'आपके द्वारा सबमिट की गई रिपोर्टों के लिए निजी ट्रैकर, जिसमें मॉडरेशन की प्रतीक्षा कर रहे आइटम शामिल हैं।',
  'Report {id} received and queued for moderation':
    'रिपोर्ट {id} प्राप्त हुई और मॉडरेशन के लिए कतारबद्ध की गई',
  'It will remain private in your list until an administrator reviews the evidence. Your Student Dashboard report counter has also updated.':
    'यह तब तक आपकी सूची में निजी रहेगी जब तक प्रशासक साक्ष्यों की समीक्षा नहीं कर लेता। आपके छात्र डैशबोर्ड का रिपोर्ट काउंटर भी अपडेट हो गया है।',
  'No reports submitted yet': 'अभी कोई रिपोर्ट सबमिट नहीं की गई',
  'When you report a suspected scam, you can track its moderation status privately here.':
    'जब आप किसी संदिग्ध घोटाले की रिपोर्ट करते हैं, तो आप उसकी मॉडरेशन स्थिति यहाँ निजी रूप से ट्रैक कर सकते हैं।',
  Anonymous: 'अनाम',
  'Target: {target} · Submitted {date}': 'लक्ष्य: {target} · प्रस्तुत {date}',
  'Private to you until administrator moderation completes.':
    'प्रशासक मॉडरेशन पूरा होने तक आपके लिए निजी।',
  'View Report': 'रिपोर्ट देखें',
  'Community Report Unavailable': 'सामुदायिक रिपोर्ट अनुपलब्ध',
  'This report does not exist, is pending moderation for another user, or is restricted for your role.':
    'यह रिपोर्ट मौजूद नहीं है, किसी अन्य उपयोगकर्ता के लिए मॉडरेशन लंबित है, या आपकी भूमिका के लिए प्रतिबंधित है।',
  'Report Details': 'रिपोर्ट विवरण',
  'Report not accessible': 'रिपोर्ट पहुंच योग्य नहीं',
  'Only moderated community warnings and your own pending reports can be viewed.':
    'केवल समीक्षित सामुदायिक चेतावनियाँ और आपकी अपनी लंबित रिपोर्टें ही देखी जा सकती हैं।',
  'Back to Community Reports': 'सामुदायिक रिपोर्टों पर वापस जाएं',
  'Community Scam Report Details': 'सामुदायिक घोटाला रिपोर्ट विवरण',
  'Moderated Demonstration Warning:': 'समीक्षित प्रदर्शन चेतावनी:',
  'This summary represents a moderated demonstration scam pattern published to educate students. Always verify independently before acting.':
    'यह सारांश छात्रों को जागरूक करने के लिए प्रकाशित एक समीक्षित प्रदर्शन घोटाला पैटर्न दर्शाता है। कार्रवाई करने से पहले हमेशा स्वतंत्र पुष्टि करें।',
  'Private Unmoderated Submission:': 'निजी असमीक्षित सबमिशन:',
  'This report is currently': 'यह रिपोर्ट वर्तमान में',
  'and is visible only to you and platform moderators. It is not published to the public community feed.':
    'है और केवल आपको तथा प्लेटफ़ॉर्म मॉडरेटरों को दिखाई देती है। यह सार्वजनिक सामुदायिक फ़ीड में प्रकाशित नहीं है।',
  'Reported entity / pattern:': 'रिपोर्ट की गई संस्था / पैटर्न:',
  'Scope: {scope}': 'दायरा: {scope}',
  'Reporter: Anonymous Student Reporter': 'रिपोर्टर: अनाम छात्र रिपोर्टर',
  'Reporter: Verified Campus Student (Identity Protected)':
    'रिपोर्टर: सत्यापित कैंपस छात्र (पहचान सुरक्षित)',
  'Personal reporter details are never disclosed to users, recruiters, or institutions.':
    'व्यक्तिगत रिपोर्टर विवरण कभी भी उपयोगकर्ताओं, भर्तीकर्ताओं या संस्थानों को प्रकट नहीं किए जाते।',
  'Supporting Evidence': 'सहायक साक्ष्य',
  'Observed Warning Indicators': 'देखे गए चेतावनी संकेतक',
  'Red flags highlighted in this report to help students spot similar patterns.':
    'छात्रों को समान पैटर्न पहचानने में मदद करने के लिए इस रिपोर्ट में चिह्नित खतरे के संकेत।',
  'Practical steps to protect yourself if you encounter a similar approach.':
    'यदि आपको इसी तरह का संपर्क मिले तो स्वयं को सुरक्षित रखने के व्यावहारिक कदम।',
  'Open Guided Cybercrime Hand-off': 'निर्देशित साइबर अपराध सहायता खोलें',

  // Seeded Recruiter Directory / Company Profile strings (mockDataService.ts)
  'Ahmedabad, Gujarat (Demo)': 'अहमदाबाद, गुजरात (डेमो)',
  'Mumbai, Maharashtra (Demo)': 'मुंबई, महाराष्ट्र (डेमो)',
  'Hyderabad, Telangana (Demo)': 'हैदराबाद, तेलंगाना (डेमो)',
  'Bengaluru, Karnataka (Demo)': 'बेंगलुरु, कर्नाटक (डेमो)',
  'Noida, Uttar Pradesh (Demo)': 'नोएडा, उत्तर प्रदेश (डेमो)',
  'Jaipur, Rajasthan (Demo)': 'जयपुर, राजस्थान (डेमो)',
  'Dec 2026': 'दिसंबर 2026',
  'Mar 2027': 'मार्च 2027',
  'Jan 2027': 'जनवरी 2027',
  'Nov 2027': 'नवंबर 2027',
  'Nov 26, 2026': '26 नव॰ 2026',
  'Nov 25, 2026': '25 नव॰ 2026',
  'Nov 24, 2026': '24 नव॰ 2026',
  'Nov 23, 2026': '23 नव॰ 2026',
  'Nov 22, 2026': '22 नव॰ 2026',
  'Nov 21, 2026': '21 नव॰ 2026',
  'Nov 20, 2026': '20 नव॰ 2026',
  'Nov 19, 2026': '19 नव॰ 2026',
  'Nov 18, 2026': '18 नव॰ 2026',
  'Nov 16, 2026': '16 नव॰ 2026',
  'Nov 15, 2026': '15 नव॰ 2026',
  'Nov 14, 2026': '14 नव॰ 2026',
  'Nov 27, 2026': '27 नव॰ 2026',
  'Demonstration verified technology employer participating in structured campus engineering internship drives with authenticated corporate email domains.':
    'प्रमाणीकृत कॉर्पोरेट ईमेल डोमेन के साथ संरचित कैंपस इंजीनियरिंग इंटर्नशिप ड्राइव में भाग लेने वाला प्रदर्शन सत्यापित प्रौद्योगिकी नियोक्ता।',
  'Corporate Registration Proof (Demo CIN)': 'कॉर्पोरेट पंजीकरण प्रमाण (डेमो CIN)',
  'Demo CIN U72900GJ2019PTC108421 matched active corporate registry record.':
    'डेमो CIN U72900GJ2019PTC108421 सक्रिय कॉर्पोरेट रजिस्ट्री रिकॉर्ड से मेल खाता है।',
  'Official Domain Ownership & DNS Auth': 'आधिकारिक डोमेन स्वामित्व और DNS प्रमाणीकरण',
  'kinetixlabs.in · SPF/DKIM authentication verified in demo review.':
    'kinetixlabs.in · डेमो समीक्षा में SPF/DKIM प्रमाणीकरण सत्यापित।',
  'Authorized Campus Hiring Signatory': 'अधिकृत कैंपस भर्ती हस्ताक्षरकर्ता',
  'Official work email confirmed by organization HR representative.':
    'संगठन के HR प्रतिनिधि द्वारा आधिकारिक कार्य ईमेल की पुष्टि की गई।',
  'Zero-Fee Hiring Policy Attestation': 'शून्य-शुल्क भर्ती नीति सत्यापन',
  'Signed commitment not to charge onboarding, training, or deposit fees.':
    'ऑनबोर्डिंग, प्रशिक्षण या जमा शुल्क न लेने की हस्ताक्षरित प्रतिबद्धता।',
  'Summer Backend Engineering Intern': 'समर बैकएंड इंजीनियरिंग इंटर्न',
  'Ahmedabad / Hybrid': 'अहमदाबाद / हाइब्रिड',
  '₹28,000 / month': '₹28,000 / माह',
  'Associate Cloud Security Analyst': 'एसोसिएट क्लाउड सिक्योरिटी एनालिस्ट',
  'Bengaluru / On-site': 'बेंगलुरु / ऑन-साइट',
  '₹7.5 LPA': '₹7.5 LPA',
  'Demonstration verified fintech employer offering paid product, risk analytics, and software internships through campus placement partnerships.':
    'कैंपस प्लेसमेंट साझेदारी के माध्यम से सवैतनिक उत्पाद, जोखिम विश्लेषण और सॉफ्टवेयर इंटर्नशिप प्रदान करने वाला प्रदर्शन सत्यापित फिनटेक नियोक्ता।',
  'Demo CIN U67190MH2018PTC314902 verified in demo registry.':
    'डेमो रजिस्ट्री में डेमो CIN U67190MH2018PTC314902 सत्यापित।',
  'veridianfin.in · Established domain with active SPF/DKIM records (demo).':
    'veridianfin.in · सक्रिय SPF/DKIM रिकॉर्ड के साथ स्थापित डोमेन (डेमो)।',
  'Verified institutional liaison on file.': 'फ़ाइल पर सत्यापित संस्थागत संपर्क अधिकारी।',
  'FinTech Product Management Intern': 'FinTech उत्पाद प्रबंधन इंटर्न',
  'Mumbai / Hybrid': 'मुंबई / हाइब्रिड',
  '₹30,000 / month': '₹30,000 / माह',
  'Junior Fraud Analytics Engineer': 'जूनियर फ्रॉड एनालिटिक्स इंजीनियर',
  'Pune / Hybrid': 'पुणे / हाइब्रिड',
  '₹8.2 LPA': '₹8.2 LPA',
  'Demonstration verified clinical data and biomedical engineering research group hosting semester-long student research internships.':
    'सेमेस्टर-व्यापी छात्र अनुसंधान इंटर्नशिप की मेजबानी करने वाला प्रदर्शन सत्यापित क्लिनिकल डेटा और बायोमेडिकल इंजीनियरिंग अनुसंधान समूह।',
  'Demo CIN U73100TG2020PTC140882 reviewed.': 'डेमो CIN U73100TG2020PTC140882 की समीक्षा की गई।',
  'Official Domain Ownership': 'आधिकारिक डोमेन स्वामित्व',
  'solsticebiolabs.in confirmed via work email challenge (demo).':
    'कार्य ईमेल सत्यापन (डेमो) के माध्यम से solsticebiolabs.in की पुष्टि।',
  'Bioinformatics Data Intern': 'बायोइन्फॉर्मेटिक्स डेटा इंटर्न',
  'Hyderabad / On-site': 'हैदराबाद / ऑन-साइट',
  '₹22,000 / month': '₹22,000 / माह',
  'Demonstration organization currently in the verification queue. Supporting corporate incorporation documents have been uploaded and await administrator review.':
    'प्रदर्शन संगठन वर्तमान में सत्यापन कतार में है। सहायक कॉर्पोरेट निगमन दस्तावेज़ अपलोड कर दिए गए हैं और प्रशासक समीक्षा की प्रतीक्षा में हैं।',
  'Incorporation PDF uploaded — awaiting administrator validation.':
    'निगमन PDF अपलोड किया गया — प्रशासक सत्यापन की प्रतीक्षा में।',
  'Work email challenge completed on novagrid.co.in (demo).':
    'novagrid.co.in पर कार्य ईमेल सत्यापन पूरा (डेमो)।',
  'Watchlist & Adverse Report Check': 'वॉचलिस्ट और प्रतिकूल रिपोर्ट जांच',
  'No confirmed scam reports found in demo watchlist.':
    'डेमो वॉचलिस्ट में कोई पुष्टिकृत घोटाला रिपोर्ट नहीं मिली।',
  'Demonstration organization that has not applied for InternShield verification. Unverified status is not proof of fraud, but students should confirm role legitimacy independently.':
    'प्रदर्शन संगठन जिसने InternShield सत्यापन के लिए आवेदन नहीं किया है। असत्यापित स्थिति धोखाधड़ी का प्रमाण नहीं है, लेकिन छात्रों को भूमिका की वैधता की स्वतंत्र पुष्टि करनी चाहिए।',
  'Corporate Registration Proof': 'कॉर्पोरेट पंजीकरण प्रमाण',
  'No CIN or incorporation documents have been submitted.':
    'कोई CIN या निगमन दस्तावेज़ सबमिट नहीं किया गया है।',
  'Recruiter Email Domain Consistency': 'भर्तीकर्ता ईमेल डोमेन संगति',
  'Sample job postings referenced a free Gmail address instead of a corporate domain.':
    'नमूना जॉब पोस्टिंग में कॉर्पोरेट डोमेन के बजाय फ्री Gmail पते का संदर्भ दिया गया।',
  'No confirmed watchlist violations on file.': 'फ़ाइल पर कोई पुष्टिकृत वॉचलिस्ट उल्लंघन नहीं।',
  'Demonstration training provider offering paid certification bundles marketed alongside placement assistance. Not verified as a direct employer.':
    'प्लेसमेंट सहायता के साथ सशुल्क प्रमाणपत्र बंडल पेश करने वाला प्रदर्शन प्रशिक्षण प्रदाता। प्रत्यक्ष नियोक्ता के रूप में सत्यापित नहीं।',
  'No verification application submitted.': 'कोई सत्यापन आवेदन सबमिट नहीं किया गया।',
  'Paid Training vs. Paid Internship Clarity': 'सशुल्क प्रशिक्षण बनाम सवैतनिक इंटर्नशिप स्पष्टता',
  'Demo postings bundled paid certification fees with placement-guarantee claims.':
    'डेमो पोस्टिंग में सशुल्क प्रमाणपत्र शुल्क को प्लेसमेंट-गारंटी दावों के साथ जोड़ा गया था।',
  'Demonstration watchlisted entity flagged following moderated reports of look-alike internship offer letters requesting upfront ₹2,500 UPI security deposits.':
    'अग्रिम ₹2,500 UPI सुरक्षा जमा की मांग करने वाले मिलते-जुलते इंटर्नशिप ऑफर लेटर की समीक्षित रिपोर्टों के बाद चिह्नित प्रदर्शन वॉचलिस्टेड संस्था।',
  'No active CIN matched the name shown on sample offer documents.':
    'नमूना ऑफर दस्तावेज़ों पर दिखाए गए नाम से कोई सक्रिय CIN मेल नहीं खाया।',
  'Domain Age & Email Authentication': 'डोमेन आयु और ईमेल प्रमाणीकरण',
  'Look-alike domain flagged in demo watchlist; SPF/DKIM checks failed.':
    'डेमो वॉचलिस्ट में मिलता-जुलता डोमेन चिह्नित; SPF/DKIM जांच विफल।',
  'Moderated Community Reports': 'समीक्षित सामुदायिक रिपोर्टें',
  'Multiple confirmed demonstration reports citing upfront UPI fee demands.':
    'अग्रिम UPI शुल्क मांगों का हवाला देने वाली कई पुष्टिकृत प्रदर्शन रिपोर्टें।',
  'Demonstration watchlisted lending app publisher flagged for side-loaded APK distribution, invasive device permission requests, and missing RBI NBFC partner disclosure.':
    'साइड-लोडेड APK वितरण, अनावश्यक डिवाइस अनुमति मांगों और RBI NBFC भागीदार खुलासे के अभाव के लिए चिह्नित प्रदर्शन वॉचलिस्टेड लोन ऐप प्रकाशक।',
  'RBI Digital Lending NBFC Disclosure': 'RBI डिजिटल ऋण NBFC खुलासा',
  'No regulated banking or NBFC partner disclosed in public metadata.':
    'सार्वजनिक मेटाडेटा में कोई विनियमित बैंकिंग या NBFC भागीदार घोषित नहीं।',
  'Static Permission Screening': 'स्थैतिक अनुमति जांच',
  'Requests contacts, call logs, and gallery access contrary to RBI guidelines.':
    'RBI दिशानिर्देशों के विपरीत संपर्क, कॉल लॉग और गैलरी पहुंच मांगता है।',

  // Seeded Community Reports & Campus Alerts (mockDataService.ts)
  'Students received a PDF software engineering internship offer from hr@apexglobal-careers-india.com claiming a refundable ₹2,500 laptop and seat verification fee must be paid via UPI within 24 hours.':
    'छात्रों को hr@apexglobal-careers-india.com से एक PDF सॉफ्टवेयर इंजीनियरिंग इंटर्नशिप ऑफर प्राप्त हुआ जिसमें दावा किया गया कि 24 घंटे के भीतर UPI के माध्यम से ₹2,500 वापसी योग्य लैपटॉप और सीट सत्यापन शुल्क देना होगा।',
  'Offer PDF requested UPI payment to a personal handle and lacked a valid Corporate Identification Number (CIN).':
    'ऑफर PDF में व्यक्तिगत हैंडल पर UPI भुगतान मांगा गया और मान्य कॉर्पोरेट पहचान संख्या (CIN) नहीं थी।',
  'Upfront refundable deposit demanded via personal UPI ID':
    'व्यक्तिगत UPI ID के माध्यम से अग्रिम वापसी योग्य जमा राशि की मांग',
  'Look-alike "-careers-india.com" sender domain': 'मिलता-जुलता "-careers-india.com" प्रेषक डोमेन',
  'Artificial 24-hour acceptance deadline': 'कृत्रिम 24-घंटे की स्वीकृति समयसीमा',
  'Never transfer money for laptop dispatch, registration, or security deposits.':
    'लैपटॉप भेजने, पंजीकरण या सुरक्षा जमा के लिए कभी पैसे ट्रांसफर न करें।',
  'Verify internship offers on the employer’s official careers portal or with your Placement Cell.':
    'नियोक्ता के आधिकारिक करियर पोर्टल पर या अपने प्लेसमेंट सेल से इंटर्नशिप ऑफर की पुष्टि करें।',
  'Preserve payment receipts and headers if any money was transferred and report via Helpline 1930.':
    'यदि कोई पैसा ट्रांसफर किया गया है, तो भुगतान रसीद और हेडर सुरक्षित रखें तथा हेल्पलाइन 1930 के माध्यम से रिपोर्ट करें।',
  'A message circulated in student hostel groups sharing a direct download link for an instant credit app. The app requests full access to contacts, call logs, and photo gallery without naming an RBI-regulated NBFC.':
    'छात्र छात्रावास समूहों में इंस्टेंट क्रेडिट ऐप के सीधे डाउनलोड लिंक वाला एक संदेश फैलाया गया। ऐप बिना किसी RBI-विनियमित NBFC का नाम बताए संपर्क, कॉल लॉग और फोटो गैलरी की पूर्ण पहुंच मांगता है।',
  'Package metadata com.quickrupee.fastcash.in; no RBI-registered lending partner listed.':
    'पैकेज मेटाडेटा com.quickrupee.fastcash.in; कोई RBI-पंजीकृत ऋण भागीदार सूचीबद्ध नहीं।',
  'Distributed via direct APK link outside official app stores':
    'आधिकारिक ऐप स्टोर के बाहर सीधे APK लिंक के माध्यम से वितरित',
  'Requests READ_CONTACTS, READ_CALL_LOG, and gallery permissions':
    'READ_CONTACTS, READ_CALL_LOG और गैलरी अनुमतियां मांगता है',
  'No RBI-regulated NBFC or bank partner disclosed': 'कोई RBI-विनियमित NBFC या बैंक भागीदार घोषित नहीं',
  'Never install side-loaded APK files from WhatsApp or Telegram groups.':
    'WhatsApp या Telegram समूहों से साइड-लोडेड APK फ़ाइलें कभी इंस्टॉल न करें।',
  'Revoke permissions and uninstall immediately if installed; do not pay extortion demands.':
    'यदि इंस्टॉल हो गया हो तो अनुमतियां रद्द करें और तुरंत अनइंस्टॉल करें; जबरन वसूली की मांगें न मानें।',
  'Report digital lending harassment through cybercrime.gov.in or Helpline 1930.':
    'डिजिटल ऋण उत्पीड़न की रिपोर्ट cybercrime.gov.in या हेल्पलाइन 1930 के माध्यम से करें।',
  'Job board listing advertised a paid cloud operations internship with ₹30,000 stipend, but shortlisted applicants were redirected to purchase a mandatory ₹4,999 training certificate before receiving any internship assignment.':
    'जॉब बोर्ड सूची में ₹30,000 स्टाइपेंड वाली सवैतनिक क्लाउड ऑप्स इंटर्नशिप का विज्ञापन था, लेकिन शॉर्टलिस्ट आवेदकों को कोई इंटर्नशिप कार्य मिलने से पहले अनिवार्य ₹4,999 प्रशिक्षण प्रमाणपत्र खरीदने के लिए कहा गया।',
  'WhatsApp onboarding message shifted role from paid internship to paid training package.':
    'WhatsApp ऑनबोर्डिंग संदेश ने भूमिका को सवैतनिक इंटर्नशिप से सशुल्क प्रशिक्षण पैकेज में बदल दिया।',
  'Bait-and-switch from paid internship to mandatory paid course':
    'सवैतनिक इंटर्नशिप से अनिवार्य सशुल्क पाठ्यक्रम में हेरफेर',
  'Unverifiable "100% placement guarantee" promise':
    'असत्यापित "100% प्लेसमेंट गारंटी" का वादा',
  'Recruiter communication shifted immediately to private Telegram channel':
    'भर्तीकर्ता संवाद तुरंत निजी Telegram चैनल पर स्थानांतरित हो गया',
  'Distinguish paid training courses from genuine salaried internships.':
    'सशुल्क प्रशिक्षण पाठ्यक्रमों और वास्तविक वेतनभोगी इंटर्नशिप में अंतर समझें।',
  'Verify alumni placement outcomes independently before paying course fees.':
    'पाठ्यक्रम शुल्क देने से पहले पूर्व छात्रों के प्लेसमेंट परिणामों की स्वतंत्र पुष्टि करें।',
  'An individual claiming to represent a major IT firm messaged final-year students on Telegram requesting scanned Aadhaar/PAN copies and a "bank verification OTP" prior to scheduling any interview.':
    'एक प्रमुख IT कंपनी का प्रतिनिधि होने का दावा करने वाले व्यक्ति ने अंतिम वर्ष के छात्रों को Telegram पर संदेश भेजकर साक्षात्कार तय करने से पहले स्कैन किए गए Aadhaar/PAN और "बैंक सत्यापन OTP" मांगे।',
  'Free-mail Gmail address paired with Telegram voice calls pressuring immediate KYC upload.':
    'तत्काल KYC अपलोड का दबाव डालने वाले Telegram वॉयस कॉल के साथ फ्री-मेल Gmail पता।',
  'Requested bank OTP and sensitive identity documents before any interview':
    'किसी भी साक्षात्कार से पहले बैंक OTP और संवेदनशील पहचान दस्तावेज़ मांगे',
  'Refused to email from an official corporate domain':
    'आधिकारिक कॉर्पोरेट डोमेन से ईमेल करने से इनकार किया',
  'Never share bank OTPs, UPI PINs, or CVV numbers under any recruitment pretext.':
    'किसी भी भर्ती बहाने से कभी भी बैंक OTP, UPI PIN या CVV नंबर साझा न करें।',
  'Only upload masked identity documents after confirming an offer through official HR portals.':
    'आधिकारिक HR पोर्टल के माध्यम से ऑफर की पुष्टि करने के बाद ही मास्क्ड पहचान दस्तावेज़ अपलोड करें।',
  'SMS and WhatsApp messages promised ₹1,800/day for rating products online, paid a small initial ₹150 trial amount, and then demanded escalating "prepaid merchant deposits" to unlock trapped earnings.':
    'SMS और WhatsApp संदेशों में ऑनलाइन उत्पादों को रेट करने के लिए ₹1,800/दिन का वादा किया गया, शुरू में ₹150 का छोटा परीक्षण भुगतान दिया गया, और फिर फंसी हुई कमाई निकालने के लिए बढ़ते "प्रीपेड मर्चेंट जमा" की मांग की गई।',
  'Classic prepaid task-scam escalation pattern confirmed across multiple student campuses.':
    'कई छात्र कैंपस में प्रीपेड टास्क-घोटाले का पारंपरिक बढ़ता पैटर्न पुष्ट हुआ।',
  'Small initial payout used to build trust before demanding larger deposits':
    'बड़ी जमा राशि मांगने से पहले भरोसा बनाने के लिए छोटा शुरुआती भुगतान',
  'No registered employer entity or written employment contract':
    'कोई पंजीकृत नियोक्ता संस्था या लिखित रोजगार अनुबंध नहीं',
  'Stop engaging immediately if a part-time task job asks you to deposit funds to unlock earnings.':
    'यदि कोई अंशकालिक टास्क जॉब कमाई निकालने के लिए धनराशि जमा करने को कहे तो तुरंत संपर्क बंद करें।',
  'Report UPI fraud immediately on Helpline 1930 to maximize fund-freeze chances.':
    'धनराशि फ्रीज़ होने की संभावना बढ़ाने के लिए हेल्पलाइन 1930 पर तुरंत UPI धोखाधड़ी की रिपोर्ट करें।',
  'Received an unsolicited WhatsApp message claiming shortlisting for a remote design internship with a ₹25,000 stipend, followed by a QR code requesting ₹1,200 for "digital ID badge activation".':
    '₹25,000 स्टाइपेंड वाली रिमोट डिज़ाइन इंटर्नशिप में शॉर्टलिस्ट होने का दावा करने वाला अनचाहा WhatsApp संदेश मिला, जिसके बाद "डिजिटल ID बैज सक्रियण" के लिए ₹1,200 का QR कोड भेजा गया।',
  'No corporate email provided; personal UPI QR screenshot attached in demo submission.':
    'कोई कॉर्पोरेट ईमेल प्रदान नहीं किया गया; डेमो सबमिशन में व्यक्तिगत UPI QR स्क्रीनशॉट संलग्न।',
  'Upfront ID badge activation fee via personal UPI QR':
    'व्यक्तिगत UPI QR के माध्यम से अग्रिम ID बैज सक्रियण शुल्क',
  'No corporate website or verifiable HR email address':
    'कोई कॉर्पोरेट वेबसाइट या सत्यापन योग्य HR ईमेल पता नहीं',
  'Do not scan unknown QR codes or pay upfront onboarding fees.':
    'अज्ञात QR कोड स्कैन न करें या अग्रिम ऑनबोर्डिंग शुल्क न दें।',
  'Confirm shortlisting directly through your campus placement portal.':
    'अपने कैंपस प्लेसमेंट पोर्टल के माध्यम से सीधे शॉर्टलिस्टिंग की पुष्टि करें।',
  'A link shared in a campus housing group led to a third-party download page for a ₹5,000 instant student loan app requiring contact list and storage permissions before showing interest terms.':
    'कैंपस आवास समूह में साझा किए गए लिंक से ₹5,000 इंस्टेंट छात्र लोन ऐप के तृतीय-पक्ष डाउनलोड पृष्ठ पर पहुंचा गया, जिसमें ब्याज शर्तें दिखाने से पहले संपर्क सूची और स्टोरेज अनुमतियां मांगी गईं।',
  'No RBI-regulated NBFC or bank lending partner disclosed on landing page.':
    'लैंडिंग पृष्ठ पर कोई RBI-विनियमित NBFC या बैंक ऋण भागीदार घोषित नहीं किया गया।',
  'Side-loaded app distribution outside official Play Store':
    'आधिकारिक Play Store के बाहर साइड-लोडेड ऐप वितरण',
  'Mandatory contact-list permission prompt before loan disclosure':
    'ऋण विवरण से पहले अनिवार्य संपर्क-सूची अनुमति संकेत',
  'Never install side-loaded lending APKs or grant contact permissions.':
    'कभी भी साइड-लोडेड लोन APK इंस्टॉल न करें या संपर्क अनुमतियां न दें।',
  'Check RBI NBFC disclosures using InternShield Loan App Check.':
    'InternShield लोन ऐप जांच का उपयोग करके RBI NBFC खुलासों की जांच करें।',
  'Placement Cell Advisory (Demo)': 'प्लेसमेंट सेल परामर्श (डेमो)',
  'Multiple final-year engineering students received PDF offer letters from newly registered "-careers-india.com" look-alike domains demanding ₹2,500 UPI deposits within 24 hours.':
    'अंतिम वर्ष के कई इंजीनियरिंग छात्रों को नव-पंजीकृत "-careers-india.com" जैसे मिलते-जुलते डोमेन से PDF ऑफर लेटर मिले जिनमें 24 घंटे के भीतर ₹2,500 UPI जमा की मांग की गई।',
  'Do not pay any registration, laptop dispatch, or refundable verification fee.':
    'कोई भी पंजीकरण, लैपटॉप भेजने या वापसी योग्य सत्यापन शुल्क न दें।',
  'Check the sender email domain against the InternShield Verified Recruiter Directory.':
    'InternShield सत्यापित भर्तीकर्ता निर्देशिका से प्रेषक ईमेल डोमेन की जांच करें।',
  'Forward suspicious campus drive emails to your Placement Cell Officer before replying.':
    'उत्तर देने से पहले संदिग्ध कैंपस ड्राइव ईमेल अपने प्लेसमेंट सेल अधिकारी को अग्रेषित करें।',
  'InternShield National Safety Feed (Demo)': 'InternShield राष्ट्रीय सुरक्षा फ़ीड (डेमो)',
  'Side-loaded Android APK files promising 5-minute student credit request phone contacts, call logs, and photo gallery permissions without disclosing an RBI-regulated NBFC lending partner.':
    '5 मिनट में छात्र ऋण का वादा करने वाली साइड-लोडेड Android APK फ़ाइलें बिना किसी RBI-विनियमित NBFC ऋण भागीदार का खुलासा किए फ़ोन संपर्क, कॉल लॉग और फोटो गैलरी अनुमतियां मांगती हैं।',
  'Never install .apk files shared through WhatsApp, Telegram, or SMS links.':
    'WhatsApp, Telegram या SMS लिंक के माध्यम से साझा की गई .apk फ़ाइलें कभी इंस्टॉल न करें।',
  'Use InternShield Loan App Check to verify an app’s package ID before downloading.':
    'डाउनलोड करने से पहले किसी ऐप की पैकेज ID सत्यापित करने के लिए InternShield लोन ऐप जांच का उपयोग करें।',
  'If targeted by recovery harassment, preserve screenshots and report via cybercrime.gov.in or 1930.':
    'यदि वसूली उत्पीड़न का शिकार हों, तो स्क्रीनशॉट सुरक्षित रखें और cybercrime.gov.in या 1930 के माध्यम से रिपोर्ट करें।',
  'Off-campus recruiters communicating exclusively via free Gmail accounts or Telegram handles have requested unmasked identity documents before conducting technical interviews.':
    'केवल फ्री Gmail खातों या Telegram हैंडल से संवाद करने वाले ऑफ-कैंपस भर्तीकर्ताओं ने तकनीकी साक्षात्कार से पहले बिना मास्क किए पहचान दस्तावेज़ मांगे हैं।',
  'Insist on written communication from an official corporate email domain.':
    'आधिकारिक कॉर्पोरेट ईमेल डोमेन से लिखित संवाद पर जोर दें।',
  'Never share bank OTPs, UPI PINs, or unmasked ID proofs during initial screening.':
    'प्रारंभिक जांच के दौरान कभी भी बैंक OTP, UPI PIN या बिना मास्क किए पहचान प्रमाण साझा न करें।',
  'Use InternShield Verify Opportunity to screen suspicious recruiter messages.':
    'संदिग्ध भर्तीकर्ता संदेशों की जांच के लिए InternShield अवसर सत्यापित करें का उपयोग करें।',
  'Surge in listings advertising high-stipend remote internships that immediately require students to pay ₹3,000–₹7,500 for mandatory certification modules or prepaid task wallets.':
    'उच्च स्टाइपेंड वाली रिमोट इंटर्नशिप का विज्ञापन करने वाली सूचियों में वृद्धि हुई है, जो छात्रों से तुरंत अनिवार्य प्रमाणपत्र मॉड्यूल या प्रीपेड टास्क वॉलेट के लिए ₹3,000–₹7,500 का भुगतान करने को कहती हैं।',
  'Verify whether an opportunity is an employer-paid internship or a paid training course.':
    'पुष्टि करें कि कोई अवसर नियोक्ता-प्रदत्त इंटर्नशिप है या सशुल्क प्रशिक्षण पाठ्यक्रम।',
  'Avoid "100% placement guarantee" promises that pressure same-day UPI transfers.':
    'उसी दिन UPI ट्रांसफर का दबाव डालने वाले "100% प्लेसमेंट गारंटी" वादों से बचें।',
};
