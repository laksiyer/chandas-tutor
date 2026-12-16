// Chapter 5 working transcription; all rules pending full collation.
const ch5Rows = [
  {
    "i": 0,
    "s": "वृत्तम्",
    "desc": "अधुना वर्णानां लघुगुरुविन्यासेन वृत्तानां विचारः।",
    "visual": "वर्णविन्यासः → वृत्तम्",
    "patterns": [
      "GLGLLGGL"
    ],
    "page": 83,
    "review": true,
    "examples": []
  },
  {
    "i": 1,
    "s": "सममर्धसमं विषमं च",
    "desc": "सर्वे पादाः समानाः चेत् समम्। प्रथमः तृतीयेन, द्वितीयः चतुर्थेन समानः चेत् अर्धसमम्। अन्यथा विषमम्।",
    "visual": "समम् · अर्धसमम् · विषमम्",
    "patterns": [],
    "page": 83,
    "review": true,
    "examples": []
  },
  {
    "i": 2,
    "s": "समं तावत्कृत्वः कृतमर्धसमम्",
    "desc": "यदि एकपादस्य सम्भाव्यविन्यासाः N सन्ति, तर्हि पादयुग्मस्य N × N विन्यासाः। समवृत्तानाम् अपवर्जनं ५.५ इत्यत्र।",
    "visual": "N × N",
    "patterns": [],
    "page": 83,
    "review": true,
    "examples": []
  },
  {
    "i": 3,
    "s": "विषमं च",
    "desc": "चतुर्णां पादानां पृथक् चयनात् N⁴ सम्भावनाः। एषा समग्रगणना; समार्धसमयोः अपवर्जनम् अनन्तरम्।",
    "visual": "N × N × N × N",
    "patterns": [],
    "page": 84,
    "review": true,
    "examples": []
  },
  {
    "i": 4,
    "s": "राश्यूनम्",
    "desc": "पूर्वोक्तराशिं वर्जयित्वा पृथक् सङ्ख्या लभ्यते। नियताक्षरपादानां गणनायाम् अर्धसमविशेषाः N²−N, विषमविशेषाः N⁴−N²।",
    "visual": "N² − N · N⁴ − N²",
    "patterns": [],
    "page": 84,
    "review": true,
    "examples": []
  },
  {
    "i": 5,
    "s": "ग्लिति समानी",
    "desc": "गुरुलघुयुगलं चतुर्वारं भवति। अष्टाक्षरः पादः।",
    "visual": "ग् ल् · ग् ल् · ग् ल् · ग् ल्",
    "patterns": [
      "GLGLGLGL",
      "GLGLGLGL",
      "GLGLGLGL",
      "GLGLGLGL"
    ],
    "page": 84,
    "review": true,
    "examples": []
  },
  {
    "i": 6,
    "s": "ल्गिति प्रमाणी",
    "desc": "लघुगुरुयुगलं चतुर्वारं भवति।",
    "visual": "ल् ग् · ल् ग् · ल् ग् · ल् ग्",
    "patterns": [
      "LGLGLGLG",
      "LGLGLGLG",
      "LGLGLGLG",
      "LGLGLGLG"
    ],
    "page": 85,
    "review": true,
    "examples": []
  },
  {
    "i": 7,
    "s": "वितानमन्यत्",
    "desc": "समानीप्रमाणीभ्याम् अन्येषाम् अष्टाक्षरविन्यासानां वितानसंज्ञा अत्र। विशिष्टलक्षणं ग्रन्थान्तरे भिन्नम्।",
    "visual": "वितानम् — उदाहरणविन्यासाः",
    "patterns": [
      "GGLLGGLL",
      "LLGGLLGG",
      "GLLGLLGG"
    ],
    "page": 86,
    "review": true,
    "examples": []
  },
  {
    "i": 8,
    "s": "पादस्यानुष्टुब्वक्त्रम्",
    "desc": "वक्त्रस्य प्रत्येकः पादः अष्टाक्षरः। अनन्तरैः सूत्रैः विशेषनियमाः।",
    "visual": "८ + ८ + ८ + ८",
    "patterns": [
      "XXXXXXXX",
      "XXXXXXXX",
      "XXXXXXXX",
      "XXXXXXXX"
    ],
    "page": 87,
    "review": true,
    "examples": []
  },
  {
    "i": 9,
    "s": "न प्रथमात्स्नौ",
    "desc": "प्रथमाक्षरादनन्तरं द्वितीयतृतीयचतुर्थाक्षराणां सगणः नगणश्च निषिद्धौ।",
    "visual": "२–४ : स / न निषिद्धौ",
    "patterns": [
      "XLLGXXXX",
      "XLLLXXXX"
    ],
    "page": 88,
    "review": true,
    "examples": [],
    "note": "कोष्ठके × इति अनियताक्षरम्। निषिद्धविन्यासौ दर्शितौ, न ग्राह्यौ।"
  },
  {
    "i": 10,
    "s": "द्वितीयचतुर्थयो रश्च",
    "desc": "द्वितीये चतुर्थे च पादे २–४ स्थाने रगणोऽपि निषिद्धः।",
    "visual": "२, ४ पादयोः र निषिद्धः",
    "patterns": [
      "XGLGXXXX"
    ],
    "page": 88,
    "review": true,
    "examples": [],
    "note": "निषिद्धविन्यासः दर्शितः।"
  },
  {
    "i": 11,
    "s": "वान्यत्",
    "desc": "पूर्वोक्तनिषेधं विना अन्यगणाः सम्भवन्ति।",
    "visual": "२–४ : अन्ये गणाः",
    "patterns": [
      "XGGGXXXX",
      "XLGGXXXX",
      "XGGLXXXX",
      "XLGLXXXX",
      "XGLLXXXX"
    ],
    "page": 88,
    "review": true,
    "examples": []
  },
  {
    "i": 12,
    "s": "यश्चतुर्थात्",
    "desc": "चतुर्थाक्षरादनन्तरं यगणः (५–७)।",
    "visual": "५–७ : यगणः",
    "patterns": [
      "XXXXLGGX",
      "XXXXLGGX",
      "XXXXLGGX",
      "XXXXLGGX"
    ],
    "page": 88,
    "review": true,
    "examples": []
  },
  {
    "i": 13,
    "s": "पथ्या युजो ज्",
    "desc": "समपादयोः पञ्चमषष्ठसप्तमेषु जगणः। विषमपादयोः यगणः।",
    "visual": "अयुजि य · युजि ज",
    "patterns": [
      "XXXXLGGX",
      "XXXXLGLX",
      "XXXXLGGX",
      "XXXXLGLX"
    ],
    "page": 89,
    "review": true,
    "examples": []
  },
  {
    "i": 14,
    "s": "विपरीतैकीयम्",
    "desc": "केषाञ्चिन्मते पथ्यायाः विपरीतः विन्यासः।",
    "visual": "अयुजि ज · युजि य",
    "patterns": [
      "XXXXLGLX",
      "XXXXLGGX",
      "XXXXLGLX",
      "XXXXLGGX"
    ],
    "page": 89,
    "review": true,
    "examples": []
  },
  {
    "i": 15,
    "s": "चपला युजो न्",
    "desc": "विषमपादे नगणः, समपादे यगणः इति वृत्त्यर्थः; अन्यपाठे पदविभागः स्पष्टः।",
    "visual": "अयुजि न · युजि य",
    "patterns": [
      "XXXXLLLX",
      "XXXXLGGX",
      "XXXXLLLX",
      "XXXXLGGX"
    ],
    "page": 90,
    "review": true,
    "examples": []
  },
  {
    "i": 16,
    "s": "विपुला युग्लः सप्तमः",
    "desc": "समपादस्य सप्तमाक्षरं लघु। विषमपादस्य विशेषभेदाः ५.१९ इत्यत्र।",
    "visual": "युजि ७ = लघु",
    "patterns": [
      "XXXXXXXX",
      "XXXXLGLX",
      "XXXXXXXX",
      "XXXXLGLX"
    ],
    "page": 90,
    "review": true,
    "examples": [],
    "note": "अयं प्राचीनवक्त्रविचारः; आधुनिकश्लोकस्य सम्पूर्णं लक्षणम् इति न ग्राह्यम्।"
  },
  {
    "i": 17,
    "s": "सर्वतः सैतवस्य",
    "desc": "सैतवस्य मते विपुलाविन्यासः सर्वेषु पादेषु सम्भवति।",
    "visual": "सैतवमतम्",
    "patterns": [
      "XXXXXXLX",
      "XXXXXXLX",
      "XXXXXXLX",
      "XXXXXXLX"
    ],
    "page": 91,
    "review": true,
    "examples": []
  },
  {
    "i": 18,
    "s": "भ्रौ न्तौ च",
    "desc": "भ-र-न-तगणैः विषमपादस्य उत्तरभागे विपुलाभेदाः। समपादे सामान्यजगणः। अन्ये पूर्वभागनियमाः पृथक् परीक्ष्याः।",
    "visual": "भविपुला · रविपुला · नविपुला · तविपुला",
    "patterns": [
      "XXXXGLLX",
      "XXXXGLGX",
      "XXXXLLLX",
      "XXXXGGLX"
    ],
    "page": 91,
    "review": true,
    "examples": [],
    "note": "केवलम् उत्तरभागविन्यासः। यतिः पूर्वगणनियमाश्च सर्वे अत्र न परीक्षिताः।"
  },
  {
    "i": 19,
    "s": "प्रतिपादं चतुर्वृद्ध्या पदचतुरूर्ध्वम्",
    "desc": "प्रथमपादे अष्टाक्षराणि; अनन्तरं चत्वारि चत्वारि अक्षराणि वर्धन्ते।",
    "visual": "८ · १२ · १६ · २०",
    "patterns": [
      "XXXXXXXX",
      "XXXXXXXXXXXX",
      "XXXXXXXXXXXXXXXX",
      "XXXXXXXXXXXXXXXXXXXX"
    ],
    "page": 99,
    "review": true,
    "examples": []
  },
  {
    "i": 20,
    "s": "गावन्त आपीडः",
    "desc": "पदचतुरूर्ध्वस्य प्रत्येकपादे अन्ते गुरुद्वयम्, शेषाणि लघूनि।",
    "visual": "अन्ते ग् ग्",
    "patterns": [
      "LLLLLLGG",
      "LLLLLLLLLLGG",
      "LLLLLLLLLLLLLLGG",
      "LLLLLLLLLLLLLLLLLLGG"
    ],
    "page": 99,
    "review": true,
    "examples": []
  },
  {
    "i": 21,
    "s": "गावादौ चेत्प्रत्यापीडः",
    "desc": "प्रत्येकपादस्य आदौ गुरुद्वयम्, शेषाणि लघूनि।",
    "visual": "आदौ ग् ग्",
    "patterns": [
      "GGLLLLLL",
      "GGLLLLLLLLLL",
      "GGLLLLLLLLLLLLLL",
      "GGLLLLLLLLLLLLLLLLLL"
    ],
    "page": 100,
    "review": true,
    "examples": []
  },
  {
    "i": 22,
    "s": "प्रत्यापीडो गावादौ च",
    "desc": "आदौ अन्ते च गुरुद्वयं; मध्ये लघूनि।",
    "visual": "ग् ग् … ग् ग्",
    "patterns": [
      "GGLLLLGG",
      "GGLLLLLLLLGG",
      "GGLLLLLLLLLLLLGG",
      "GGLLLLLLLLLLLLLLLLGG"
    ],
    "page": 101,
    "review": true,
    "examples": []
  },
  {
    "i": 23,
    "s": "प्रथमस्य विपर्यासे मञ्जरीलवल्यमृतधाराः",
    "desc": "आपीडस्य प्रथमपादः क्रमशः द्वितीयतृतीयचतुर्थपादाभ्यां सह विपर्यस्यते।",
    "visual": "मञ्जरी १२–८–१६–२० · लवली १६–१२–८–२० · अमृतधारा २०–१२–१६–८",
    "patterns": [],
    "page": 101,
    "review": true,
    "examples": []
  },
  {
    "i": 24,
    "s": "उद्गतामेकतः सजौ स्लौ, न्सौ ज्गौ, भ्नौ ज्लौ ग्, सजौ सजौ ग्",
    "desc": "चतुर्षु पादेषु पृथक् गणविन्यासः।",
    "visual": "उद्गता",
    "patterns": [
      "LLGLGLLLGL",
      "LLLLLGLGLG",
      "GLLLLLLGLLG",
      "LLGLGLLLGLGLG"
    ],
    "page": 103,
    "review": true,
    "examples": []
  },
  {
    "i": 25,
    "s": "तृतीयस्य सौरभकं र्नौ भ्गौ",
    "desc": "उद्गतायाः तृतीयपादे र-न-भ-ग्। अन्ये पादाः पूर्ववत्।",
    "visual": "सौरभकम्",
    "patterns": [
      "LLGLGLLLGL",
      "LLLLLGLGLG",
      "GLGLLLGLLG",
      "LLGLGLLLGLGLG"
    ],
    "page": 106,
    "review": true,
    "examples": []
  },
  {
    "i": 26,
    "s": "ललितं नौ सौ",
    "desc": "तृतीयपादे द्वौ नगणौ द्वौ सगणौ। अन्ये पादाः उद्गतावत्।",
    "visual": "ललितम्",
    "patterns": [
      "LLGLGLLLGL",
      "LLLLLGLGLG",
      "LLLLLLLLGLLG",
      "LLGLGLLLGLGLG"
    ],
    "page": 107,
    "review": true,
    "examples": [],
    "note": "तृतीयस्य इत्यनुवृत्तिः। प्रथमपादः उद्गतावत्; डिजिटलचित्रे भिन्नः विन्यासः दृश्यते।"
  },
  {
    "i": 27,
    "s": "उपस्थितप्रचुपितं पृथगाद्यं मसौ जभौ गौ, स्नौ जरौ ग्, नौ स्, नौ न् ज्यौ",
    "desc": "चतुर्षु पादेषु पृथक् विन्यासः।",
    "visual": "उपस्थितप्रचुपितम्",
    "patterns": [
      "GGGLLGLGLGLLGG",
      "LLGLLLLGLGLGG",
      "LLLLLLLLG",
      "LLLLLLLLLLGLLGG"
    ],
    "page": 109,
    "review": true,
    "examples": []
  },
  {
    "i": 28,
    "s": "वर्धमानं नौ स्नौ न्सौ",
    "desc": "उपस्थितप्रचुपितस्य तृतीयपादे न-न-स-न-न-स।",
    "visual": "वर्धमानम्",
    "patterns": [
      "GGGLLGLGLGLLGG",
      "LLGLLLLGLGLGG",
      "LLLLLLLLGLLLLLLLLG",
      "LLLLLLLLLLGLLGG"
    ],
    "page": 110,
    "review": true,
    "examples": []
  },
  {
    "i": 29,
    "s": "शुद्धविराडृषभं तज्राः",
    "desc": "तृतीयपादे त-ज-र; अन्ये पादाः उपस्थितप्रचुपितवत्।",
    "visual": "शुद्धविराडृषभम्",
    "patterns": [
      "GGGLLGLGLGLLGG",
      "LLGLLLLGLGLGG",
      "GGLLGLGLG",
      "LLLLLLLLLLGLLGG"
    ],
    "page": 111,
    "review": true,
    "examples": []
  },
  {
    "i": 30,
    "s": "अर्धे",
    "desc": "अधुना अर्धसमवृत्तानाम् अधिकारः। प्रथमस्तृतीयश्च समानौ; द्वितीयश्चतुर्थश्च समानौ।",
    "visual": "१ = ३ · २ = ४",
    "patterns": [],
    "page": 112,
    "review": true,
    "examples": []
  },
  {
    "i": 31,
    "s": "उपचित्रकं सौ स्लौ ग्, भौ भ्गौ ग्",
    "desc": "विषमपादे स-स-स-ल्-ग्; समपादे भ-भ-भ-ग्-ग्।",
    "visual": "उपचित्रकम्",
    "patterns": [
      "LLGLLGLLGLG",
      "GLLGLLGLLGG",
      "LLGLLGLLGLG",
      "GLLGLLGLLGG"
    ],
    "page": 112,
    "review": true,
    "examples": []
  },
  {
    "i": 32,
    "s": "द्रुतमध्या भौ भ्गौ ग्, न्जौ ज्यौ",
    "desc": "विषमपादे भ-भ-भ-ग्-ग्; समपादे न-ज-ज-य।",
    "visual": "द्रुतमध्या",
    "patterns": [
      "GLLGLLGLLGG",
      "LLLLGLLGLLGG",
      "GLLGLLGLLGG",
      "LLLLGLLGLLGG"
    ],
    "page": 113,
    "review": true,
    "examples": [],
    "note": "व्रतिमङ्गलायां ११ + १२ अक्षराणि; १९३८ संस्करणस्य विन्यासः भिन्नः।"
  },
  {
    "i": 33,
    "s": "वेगवती सौ स्गौ, भौ भ्गौ ग्",
    "desc": "विषमपादे स-स-स-ग्; समपादे भ-भ-भ-ग्-ग्।",
    "visual": "वेगवती",
    "patterns": [
      "LLGLLGLLGG",
      "GLLGLLGLLGG",
      "LLGLLGLLGG",
      "GLLGLLGLLGG"
    ],
    "page": 114,
    "review": true,
    "examples": []
  },
  {
    "i": 34,
    "s": "भद्रविराट् त्जौ र्गौ, मसौ ज्गौ ग्",
    "desc": "विषमपादे त-ज-र-ग्; समपादे म-स-ज-ग्-ग्।",
    "visual": "भद्रविराट्",
    "patterns": [
      "GGLLGLGLGG",
      "GGGLLGLGLGG",
      "GGLLGLGLGG",
      "GGGLLGLGLGG"
    ],
    "page": 115,
    "review": true,
    "examples": []
  },
  {
    "i": 35,
    "s": "केतुमती सजौ स्गौ, भ्रौ न्गौ ग्",
    "desc": "विषमपादे स-ज-स-ग्; समपादे भ-र-न-ग्-ग्।",
    "visual": "केतुमती",
    "patterns": [
      "LLGLGLLLGG",
      "GLLGLGLLLGG",
      "LLGLGLLLGG",
      "GLLGLGLLLGG"
    ],
    "page": 116,
    "review": true,
    "examples": []
  },
  {
    "i": 36,
    "s": "आख्यानकी तौ ज्गौ ग्, ज्तौ ज्गौ ग्",
    "desc": "विषमे त-त-ज-ग्-ग्; समे ज-त-ज-ग्-ग्।",
    "visual": "आख्यानकी",
    "patterns": [
      "GGLGGLLGLGG",
      "LGLGGLLGLGG",
      "GGLGGLLGLGG",
      "LGLGGLLGLGG"
    ],
    "page": 118,
    "review": true,
    "examples": [
      {
        "ref": "अथ नवमोपाख्यानम् · १३२",
        "anchor": "v-132",
        "label": "Upajāti",
        "p": [
          "येषां न विद्या न तपो न दानं",
          "न चापि शीलं न गुणा न धर्मः",
          "ते मर्त्यलोके भुवि भारभूता",
          "मनुष्यरूपाः पशवश्चरन्ति"
        ],
        "weights": [
          "GGLGGLLGLGG",
          "LGLGGLLGLGG",
          "GGLGGLLGLGG",
          "LGLGGLLGLGL"
        ],
        "matches": true
      }
    ]
  },
  {
    "i": 37,
    "s": "विपरीताख्यानकी ज्तौ ज्गौ ग्, तौ ज्गौ ग्",
    "desc": "आख्यानकीविन्यासस्य पादयुग्मविपर्यासः।",
    "visual": "विपरीताख्यानकी",
    "patterns": [
      "LGLGGLLGLGG",
      "GGLGGLLGLGG",
      "LGLGGLLGLGG",
      "GGLGGLLGLGG"
    ],
    "page": 119,
    "review": true,
    "examples": []
  },
  {
    "i": 38,
    "s": "हरिणप्लुता सौ स्लौ ग्, न्भौ भ्रौ",
    "desc": "विषमे स-स-स-ल्-ग्; समे न-भ-भ-र।",
    "visual": "हरिणप्लुता",
    "patterns": [
      "LLGLLGLLGLG",
      "LLLGLLGLLGLG",
      "LLGLLGLLGLG",
      "LLLGLLGLLGLG"
    ],
    "page": 121,
    "review": true,
    "examples": []
  },
  {
    "i": 39,
    "s": "अपरवक्त्रं नौ र्लौ ग्, न्जौ ज्रौ",
    "desc": "विषमे न-न-र-ल्-ग्; समे न-ज-ज-र।",
    "visual": "अपरवक्त्रम्",
    "patterns": [
      "LLLLLLGLGLG",
      "LLLLGLLGLGLG",
      "LLLLLLGLGLG",
      "LLLLGLLGLGLG"
    ],
    "page": 122,
    "review": true,
    "examples": []
  },
  {
    "i": 40,
    "s": "पुष्पिताग्रा नौ र्यौ, न्जौ ज्रौ ग्",
    "desc": "विषमे न-न-र-य; समे न-ज-ज-र-ग्।",
    "visual": "पुष्पिताग्रा",
    "patterns": [
      "LLLLLLGLGLGG",
      "LLLLGLLGLGLGG",
      "LLLLLLGLGLGG",
      "LLLLGLLGLGLGG"
    ],
    "page": 123,
    "review": true,
    "examples": [
      {
        "ref": "अथ सप्तविंशोपाख्यानम् · २९०",
        "anchor": "v-291",
        "label": "Puṣpitāgrā",
        "p": [
          "विकसितसहकारपुष्पवाटी",
          "परिमळकेळिपरायणो हि भृङ्गः",
          "विलसति मधुतुन्दिलः पुरा यः",
          "स विधिबलादधुनैति चाल्पवृक्षान्"
        ],
        "weights": [
          "LLLLLLGLGLGG",
          "LLLLGLLGLGLGG",
          "LLLLLLGLGLGG",
          "LLLLGLLGLGLGG"
        ],
        "matches": true
      }
    ]
  },
  {
    "i": 41,
    "s": "यवमती र्जौ र्जौ, ज्रौ ज्रौ ग्",
    "desc": "विषमे र-ज-र-ज; समे ज-र-ज-र-ग्।",
    "visual": "यवमती",
    "patterns": [
      "GLGLGLGLGLGL",
      "LGLGLGLGLGLGG",
      "GLGLGLGLGLGL",
      "LGLGLGLGLGLGG"
    ],
    "page": 124,
    "review": true,
    "examples": []
  },
  {
    "i": 42,
    "s": "शिखैकोनत्रिंशदेकत्रिंशदन्ते ग्",
    "desc": "विषमपादे २९ अक्षराणि, समपादे ३१ अक्षराणि। अन्ते गुरुः, शेषाणि लघूनि।",
    "visual": "शिखा",
    "patterns": [
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLG"
    ],
    "page": 125,
    "review": true,
    "examples": []
  },
  {
    "i": 43,
    "s": "खञ्जा महत्ययुजीति",
    "desc": "शिखायाः विपर्यासः। विषमपादः ३१, समपादः २९ अक्षराणि।",
    "visual": "खञ्जा",
    "patterns": [
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLG",
      "LLLLLLLLLLLLLLLLLLLLLLLLLLLLG"
    ],
    "page": 126,
    "review": true,
    "examples": []
  }
];
