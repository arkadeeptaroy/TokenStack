'use strict';
(function(root){const data={
  "evaluation": [
    {
      "id": "C",
      "name": "Gemini 3",
      "variant": "Fast / bilingual",
      "score": 96,
      "chars": 107,
      "observation": "Strong bilingual scaffolding and concise translation.",
      "use": "Bilingual educational scaffolding.",
      "dimensions": [
        98,
        92,
        95,
        90,
        100
      ],
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein humne dekha ki jungle mein kachre jaisi ek saadhaaran chinta bhi kaise kaarvaai ka kaaran ban sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki khula patra (open letter) aapke vichaaron ko spasht roop se vyakt karne mein kaise madad karta hai aur yaachikaen (petition) sarvajanik samarthan kaise dikhati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nMilkar, yeh aapki awaaz ko sune jaane ke liye shaktishaali saadhan ban jaate hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch mukhya tatvon ko bhi samjha jo ek khule patra ko prabhaavshaali banaate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nSammanpoorn bhaasha, spasht sandesh, apne vichaar ke samarthan mein pramaan, seedha kaarvaai ka aahvaan aur vinamrata ka sparsh."
    },
    {
      "id": "B",
      "name": "GPT 5.5+",
      "variant": "Pure Hindi",
      "score": 88,
      "chars": 125,
      "observation": "High syntactic fluency and academic register.",
      "use": "Formal pure Hindi environments.",
      "dimensions": [
        40,
        98,
        90,
        98,
        85
      ],
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki jungle mein kachre jaisi ek saadhaaran chinta bhi kaarvaai ki aur le ja sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki khule patr kaise aapke vichaaron ko spasht roop se vyakt karne mein madad karte hain aur yaachikaayen kaise jan samarthan dikhaati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath milkar, ye aapki awaaz ko sunaane ke liye shaktishaali saadhan hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch pramukh tatvon ka bhi adhyyan kiya jo ek khule patr ko majboot banaate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammanjanak swar, ek spasht sandesh, apne tark ke samarthan mein pramaan, kaarvaai ke liye seedha aahvaan aur shishtata ka sparsh."
    },
    {
      "id": "G",
      "name": "Sarvam AI",
      "variant": "Indic native",
      "score": 85,
      "chars": 118,
      "observation": "Strong grammar and idiom handling; register can vary.",
      "use": "High-volume translation with linguistic QC.",
      "dimensions": [
        80,
        95,
        80,
        95,
        95
      ],
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki kaise jangal mein kachre jaisi ek saadharan chinta kaaryavaahi ko janm de sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki kaise khule patra aapko apne vichaaron ko spasht roop se vyakt karne mein madad kar sakte hain aur kaise yaachikaen saarvajanik samarthan dikhaati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath milkar, ve aapki aawaaz ko buland karne ke shaktishaali upkaran hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch pramukh tatvon ka bhi pata lagaya jo ek khule patra ko majboot banaate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammaanjanak lahja, ek spasht sandesh, aapke tark ka samarthan karne ke liye pramaan, kaaryavaahi ke liye ek seedha aahvaan aur vinamrata ka sparsh."
    },
    {
      "id": "F",
      "name": "GPT-4o",
      "variant": "Omni model",
      "score": 82,
      "chars": 119,
      "observation": "Fluent Hindi; occasional literal rendering of idioms.",
      "use": "Translation with idiom review.",
      "dimensions": [
        40,
        85,
        93,
        80,
        85
      ],
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki kaise jungle mein kachre jaisi ek saadharan chinta kaarvaai ka kaaran ban sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki khule patra aapki baat ko spasht roop se vyakt karne mein kaise madad kar sakte hain aur yaachikaayen janta ke samarthan ko kaise darshaati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath mein, ye aapki awaaz sunaane ke liye shaktishaali upkaran hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch pramukh tatvon ka bhi pata lagaaya jo ek khule patra ko majboot banaate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammaanajanak lehja, ek spasht sandesh, apne bindu ka samarthan karne ke liye pramaan, kaarvaai ka ek seedha aahvaan aur ek sparshbhari vinamrata."
    },
    {
      "id": "D",
      "name": "Gemma-4",
      "variant": "Offline",
      "score": 75,
      "chars": 152,
      "observation": "Mechanically sound; colloquial lexical choices.",
      "use": "Usable baseline; needs correction.",
      "dimensions": null,
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki kaise jungle mein koode-karkat jaisi ek saadharan chinta karvaai ki or le ja sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki kaise khule patra aapko apne vichaaron ko spasht roop se vyakt karne mein madad kar sakte hain aur kaise yaachikaen jan-samarthan dikhaati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath milkar, ye aapki awaaz pahunchane ke shaktishaali upakaran hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch mukhya tatvon par bhi charcha ki jo ek khule patra ko prabhaavshaali banaate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammaanajanak lehja, ek spasht sandesh, aapki baat ke samarthan mein pramaan, karvaai ke liye ek seedha aahvaan aur thodi vinamrata."
    },
    {
      "id": "E",
      "name": "Minimax",
      "variant": "Offline",
      "score": 58,
      "chars": 120,
      "observation": "Highly formal vocabulary can increase reading difficulty.",
      "use": "Advanced literary or legal contexts.",
      "dimensions": null,
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki jungle mein kooda jaisi ek chhoti si chinta karvaai ki or le ja sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki khule patr aapko apne vicharon ko spasht roop se vyakt karne mein kaise madad karte hain aur yaachikayen janata ke samarthan ko kaise darshati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath milkar, ve aapki awaaz sunvaai karane ke shaktishaali upkaran hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne paanch mahatvapurn tatvon ka bhi anveshan kiya jo ek khule patr ko mazboot banate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammaanajanak svar, ek spasht sandesh, aapke tark ka samarthan karne ke liye saakshya, karvaai ke liye seedha aahvaan aur thodi vinamrata."
    },
    {
      "id": "A",
      "name": "GPT 5.5",
      "variant": "English + Hindi mix",
      "score": 45,
      "chars": 133,
      "observation": "Heavy transliteration limits Hindi vocabulary learning.",
      "use": "Casual conversational media.",
      "dimensions": null,
      "excerpt": "1\n00:00:00,000 --> 00:00:15,000\nIs ILM mein, humne dekha ki kaise jungle mein kachre jaisi ek sadharan chinta karvai ka karan ban sakti hai.\n\n2\n00:00:15,000 --> 00:00:24,000\nHumne seekha ki kaise open letters aapko apne vicharon ko spasht roop se vyakt karne mein madad kar sakte hain aur kaise petitions sarvajanik samarthan dikhati hain.\n\n3\n00:00:24,000 --> 00:00:28,000\nSaath milkar, ve aapki awaaz buland karne ke liye shaktishali upkaran hain.\n\n4\n00:00:28,000 --> 00:00:34,000\nHumne un paanch pramukh tatvon ki bhi khoj ki jo ek open letter ko mazboot banate hain.\n\n5\n00:00:34,000 --> 00:00:44,000\nEk sammanjanak lahja, ek spasht sandesh, aapki baat ka samarthan karne ke liye saboot, karvai ka seedha aahvan aur shishtachar ka bhav."
    }
  ],
  "evidence": [
    {
      "title": "Domain Terminology & Scaffolding",
      "source": "'We learned how open letters help express your ideas clearly and how petitions show public support.'",
      "rows": [
        [
          "Set C (Gemini 3)",
          "Winner",
          "'Humne seekha ki khula patra (open letter) aapke vichaaron ko spasht roop se vyakt karne mein kaise madad karta hai...'",
          "Retains English terminology in parentheses to support concept recognition."
        ],
        [
          "Set F (GPT-4o)",
          "Pure Hindi",
          "'Humne seekha ki khule patra aapki baat ko spasht roop se vyakt karne mein kaise madad kar sakte hain...'",
          "Fluent Hindi rendering without bilingual terminology scaffolding."
        ],
        [
          "Set G (Sarvam)",
          "Pure Hindi",
          "'Humne seekha ki kaise khule patra aapko apne vichaaron ko spasht roop se vyakt karne mein madad kar sakte hain...'",
          "Clear terminology; grammatical consistency requires review."
        ],
        [
          "Set A (GPT 5.5)",
          "Rejected",
          "'Humne seekha ki kaise open letters aapko apne vicharon ko...'",
          "Relies heavily on transliteration. Assumes the student already comprehends the English vocabulary."
        ]
      ]
    },
    {
      "title": "Academic Register & Tone Appropriateness",
      "source": "'A respectful tone, a clear message, evidence to support your argument, a direct call to action, and a touch of politeness.'",
      "rows": [
        [
          "Set B (GPT 5.5+)",
          "Winner",
          "'Ek sammanjanak swar, ek spasht sandesh, apne tark ke samarthan mein pramaan...'",
          "Uses 'pramaan', balancing formal register and accessibility."
        ],
        [
          "Set G (Sarvam)",
          "Runner-Up",
          "'Ek sammaanjanak lahja, ek spasht sandesh, aapke tark ka samarthan karne ke liye pramaan...'",
          "Uses 'pramaan' with natural sentence structure in this excerpt."
        ],
        [
          "Set E (Minimax)",
          "Hyper-Formal",
          "'Ek sammaanajanak svar, ek spasht sandesh, aapke tark ka samarthan karne ke liye saakshya...'",
          "Uses the more formal term 'saakshya', which may increase reading difficulty."
        ],
        [
          "Set D (Gemma)",
          "Colloquial Flaw",
          "'...jungle mein koode-karkat jaisi ek saadharan chinta...'",
          "Uses 'koode-karkat', a more colloquial vocabulary choice."
        ]
      ]
    },
    {
      "title": "Idiomatic Accuracy",
      "source": "'A respectful tone, a clear message, evidence to support your argument, a direct call to action, and a touch of politeness.'",
      "rows": [
        [
          "Set B (GPT 5.5+)",
          "Winner",
          "'...kaarvaai ke liye seedha aahvaan aur shishtata ka sparsh.'",
          "Renders 'touch of politeness' as 'shishtata ka sparsh'."
        ],
        [
          "Set G (Sarvam)",
          "Winner",
          "'...kaaryavaahi ke liye ek seedha aahvaan aur vinamrata ka sparsh.'",
          "Renders 'touch of politeness' as 'vinamrata ka sparsh'."
        ],
        [
          "Set C (Gemini 3)",
          "Capable",
          "'...seedha kaarvaai ka aahvaan aur vinamrata ka sparsh.'",
          "Uses 'vinamrata ka sparsh', consistent with the source phrase."
        ],
        [
          "Set F (GPT-4o)",
          "Literal Flaw",
          "'...kaarvaai ka ek seedha aahvaan aur ek sparshbhari vinamrata.'",
          "Literal phrasing: 'Sparshbhari' introduces an awkward literal construction."
        ]
      ]
    }
  ],
  "originalCosts": [
    {
      "model": "Gemini 3 Flash Preview",
      "input": 0.32,
      "output": 1.1,
      "total": 1.43,
      "note": "Preferred"
    },
    {
      "model": "Gemini 3.1 Flash Lite Preview",
      "input": 0.27,
      "output": 0.33,
      "total": 0.59,
      "note": "Runner-up; manual QC required"
    },
    {
      "model": "Gemini 3.1 Pro Preview",
      "input": 1.06,
      "output": 8.97,
      "total": 10.03,
      "note": "Premium pricing; lower suitability"
    }
  ],
  "baseline": {
    "minutes": 30,
    "input": 13000,
    "output": 15500,
    "fx": 94.88,
    "date": "April 2026"
  }
};const estimateSrt=function estimateSrt(model,{units,input,output,minutes,fx}){
 if(![units,input,output].every(n=>Number.isSafeInteger(n)&&n>=0)||!Number.isFinite(minutes)||minutes<=0||!Number.isFinite(fx)||fx<=0)return null;
 if(model.mode!=="Cloud API"||!Number.isFinite(model.input)||!Number.isFinite(model.output))return null;
 const i=input*model.input*fx/1e6,o=output*model.output*fx/1e6,unit=i+o,total=unit*units,perMinute=unit/minutes;
 return [i,o,unit,total,perMinute].every(Number.isFinite)?{input:i,output:o,unit,total,perMinute}:null;
};const api={...data,estimateSrt};if(typeof module==='object'&&module.exports)module.exports=api;else root.TRANSLATION_DATA=api;})(globalThis);
