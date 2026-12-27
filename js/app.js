/* JanSeva AI — main app logic
   ------------------------------------------------------------------
   Flow:
     1. Start screen  -> "Shuru Karein" ya "Demo"
     2. 8 sawal       -> har sawal Hindi me bola jata hai,
                         jawab mic se ya button se
     3. Result screen -> eligible schemes, fayda, kagaz, kahan apply
   Jawab profile object me jama hote hain (schemes.js dekho).
*/

const $ = id => document.getElementById(id);

/* ---------------- Sawalon ki list ----------------
   har option ke keywords: user bol ke ye shabd kahe toh
   wahi option select ho jayega (Hindi + Hinglish dono).      */
const QUESTIONS = [
  {
    key: 'age',
    hindi: 'Aapki umar kitni hai?',
    english: 'What is your age?',
    options: [
      { value: 'below18', label: '18 saal se kam', en: 'Below 18', words: ['kam', 'bachcha', 'student', 'solah', 'satrah', '16', '17', '15'] },
      { value: '18-40', label: '18 se 40 saal', en: '18 to 40 years', words: ['bees', 'tees', 'pachis', '20', '25', '30', '35', '40', 'atharah'] },
      { value: '41-59', label: '41 se 59 saal', en: '41 to 59 years', words: ['pachas', 'paintalis', '50', '45', '55', '59'] },
      { value: '60plus', label: '60 saal se zyada', en: 'Above 60 years', words: ['sath', 'sattar', 'assi', '60', '70', '80', 'buzurg'] }
    ]
  },
  {
    key: 'gender',
    hindi: 'Aap mahila hain ya purush?',
    english: 'Are you a woman or a man?',
    options: [
      { value: 'female', label: 'Mahila', en: 'Woman', words: ['mahila', 'aurat', 'ladki', 'महिला', 'औरत'] },
      { value: 'male', label: 'Purush', en: 'Man', words: ['purush', 'aadmi', 'ladka', 'पुरुष', 'आदमी'] }
    ]
  },
  {
    key: 'work',
    hindi: 'Aap kya kaam karte hain?',
    english: 'What work do you do?',
    options: [
      { value: 'farmer', label: 'Kisan / Kheti', en: 'Farmer', words: ['kisan', 'kheti', 'किसान', 'खेती'] },
      { value: 'student', label: 'Student / Padhai', en: 'Student', words: ['student', 'padhai', 'padhta', 'padhti', 'छात्र', 'पढ़ाई'] },
      { value: 'worker', label: 'Mazdoor / Karigar', en: 'Worker / Artisan', words: ['mazdoor', 'karigar', 'kaamgaar', 'मजदूर', 'कारीगर'] },
      { value: 'business', label: 'Dukaan / Apna kaam', en: 'Shop / Business', words: ['dukaan', 'business', 'vyapar', 'दुकान', 'व्यापार'] },
      { value: 'homemaker', label: 'Ghar sambhalti hu', en: 'Homemaker', words: ['ghar', 'gharelu', 'घर'] },
      { value: 'unemployed', label: 'Abhi kaam nahi hai', en: 'Unemployed', words: ['berozgaar', 'nahi hai', 'koi kaam nahi', 'बेरोजगार'] }
    ]
  },
  {
    key: 'income',
    hindi: 'Aapke parivaar ki saal bhar ki kamai lagbhag kitni hai?',
    english: 'What is your family\'s yearly income?',
    options: [
      { value: 'below1', label: '1 lakh se kam', en: 'Below ₹1 lakh', words: ['kam', 'ek lakh se kam', 'hazaar'] },
      { value: '1to2.5', label: '1 se 2.5 lakh', en: '₹1 to 2.5 lakh', words: ['do lakh', 'dedh', '2 lakh', 'एक लाख'] },
      { value: '2.5to5', label: '2.5 se 5 lakh', en: '₹2.5 to 5 lakh', words: ['teen lakh', 'char lakh', '3 lakh', '4 lakh', '5 lakh'] },
      { value: 'above5', label: '5 lakh se zyada', en: 'Above ₹5 lakh', words: ['zyada', 'das lakh', '10 lakh', 'zyada hai'] }
    ]
  },
  {
    key: 'land',
    hindi: 'Kya aapke paas kheti ki zameen hai?',
    english: 'Do you own farm land?',
    options: yesNo(['zameen hai', 'khet hai'])
  },
  {
    key: 'house',
    hindi: 'Kya aapke paas apna pakka ghar hai?',
    english: 'Do you own a pucca house?',
    options: yesNo(['ghar hai', 'pakka ghar'])
  },
  {
    key: 'bank',
    hindi: 'Kya aapka bank account hai?',
    english: 'Do you have a bank account?',
    options: yesNo(['account hai', 'bank hai'])
  },
  {
    key: 'ration',
    hindi: 'Kya aapke paas BPL ya Antyodaya ration card hai?',
    english: 'Do you have a BPL / Antyodaya ration card?',
    options: yesNo(['ration card hai', 'bpl hai'])
  }
];

function yesNo(extraYesWords) {
  return [
    { value: true, label: 'Haan, hai', en: 'Yes', words: ['haan', 'hai', 'yes', 'हाँ', 'है'].concat(extraYesWords) },
    { value: false, label: 'Nahi hai', en: 'No', words: ['nahi', 'na', 'no', 'नहीं'] }
  ];
}

/* ---------------- State ---------------- */
let profile = {};
let currentQ = 0;
let recognizer = null;

/* ---------------- Screens ---------------- */
function show(screenId) {
  ['startScreen', 'questionScreen', 'resultScreen'].forEach(id => {
    $(id).hidden = id !== screenId;
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('startBtn').addEventListener('click', () => {
  profile = {};
  currentQ = 0;
  show('questionScreen');
  askQuestion();
});

/* Demo mode: bina mic ke ek sample kisan profile ka result —
   hackathon me mic fail ho jaye toh ye kaam aayega. */
$('demoBtn').addEventListener('click', () => {
  profile = {
    age: '41-59', gender: 'male', work: 'farmer', income: 'below1',
    land: true, house: false, bank: true, ration: true
  };
  showResults();
});

$('restartBtn').addEventListener('click', () => {
  Voice.stopSpeaking();
  show('startScreen');
});

/* ---------------- Sawal puchna ---------------- */
function askQuestion() {
  const q = QUESTIONS[currentQ];
  $('qCount').textContent = 'Sawal ' + (currentQ + 1) + ' / ' + QUESTIONS.length;
  $('progressBar').style.width = (currentQ / QUESTIONS.length * 100) + '%';
  $('questionText').textContent = q.hindi;
  $('questionEn').textContent = q.english;
  $('heardText').textContent = '';

  const box = $('optionsBox');
  box.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = opt.label + '<span class="en">' + opt.en + '</span>';
    btn.addEventListener('click', () => answer(opt.value));
    box.appendChild(btn);
  });

  Voice.speak(q.hindi);
}

function answer(value) {
  const q = QUESTIONS[currentQ];
  profile[q.key] = value;
  currentQ++;
  if (currentQ < QUESTIONS.length) askQuestion();
  else showResults();
}

/* ---------------- Mic se jawab ---------------- */
$('micBtn').addEventListener('click', () => {
  if (!Voice.canListen) {
    $('heardText').textContent = 'Is browser me mic nahi chalega — neeche button dabaiye 👇';
    return;
  }
  Voice.stopSpeaking();
  const btn = $('micBtn');
  btn.classList.add('listening');
  btn.textContent = '🔴 Sun raha hu... boliye';
  $('heardText').textContent = '';

  recognizer = Voice.listen(
    texts => { // jo suna, uske options (3 tak)
      btn.classList.remove('listening');
      btn.textContent = '🎙️ Bol ke jawab dein';
      $('heardText').textContent = 'Aapne kaha: "' + texts[0] + '"';
      const matched = matchOption(texts);
      if (matched) {
        setTimeout(() => answer(matched.value), 600);
      } else {
        $('heardText').textContent += ' — samajh nahi aaya, button dabaiye ya dobara boliye.';
        Voice.speak('Maaf kijiye, samajh nahi aaya. Dobara boliye ya button dabaiye.');
      }
    },
    () => { // mic error / kuch suna nahi
      btn.classList.remove('listening');
      btn.textContent = '🎙️ Bol ke jawab dein';
      $('heardText').textContent = 'Awaaz sunai nahi di — dobara try karein ya button dabaiye 👇';
    }
  );
});

/* Sune hue shabdon ko current sawal ke option se match karo.
   'Nahi' pehle check hota hai kyunki "nahi hai" me "hai" bhi hai. */
function matchOption(texts) {
  const q = QUESTIONS[currentQ];
  const heard = texts.join(' ').toLowerCase();
  const sorted = [...q.options].sort((a, b) =>
    (b.value === false) - (a.value === false));
  for (const opt of sorted) {
    if (opt.words.some(w => heard.includes(w.toLowerCase()))) return opt;
  }
  return null;
}

/* ---------------- Result ---------------- */
function showResults() {
  show('resultScreen');
  const eligible = findEligibleSchemes(profile);

  if (eligible.length === 0) {
    $('resultTitle').textContent = 'Koi scheme match nahi hui';
    $('resultSub').textContent =
      'Aapki jaankari ke hisaab se abhi koi badi kendriya yojna match nahi hui. ' +
      'Apne rajya ki schemes ke liye nazdeeki CSC ya Panchayat me pata karein.';
    $('schemeList').innerHTML = '';
    Voice.speak('Maaf kijiye, abhi koi scheme match nahi hui.');
    return;
  }

  $('resultTitle').textContent = '🎉 Aap ' + eligible.length + ' schemes ke hakdaar hain!';
  $('resultSub').textContent =
    'Neeche har scheme ka fayda, zaroori kagaz aur apply karne ki jagah di hai. ' +
    'Ye list ka screenshot le lein ya ghar walon ko dikhayein.';

  $('schemeList').innerHTML = eligible.map(s => `
    <article class="scheme-card">
      <h3>${s.name}</h3>
      <p class="benefit">💰 ${s.benefit}</p>
      <p><b>📄 Kagaz:</b> ${s.documents}</p>
      <p><b>📍 Kahan apply karein:</b> ${s.applyAt}</p>
    </article>`).join('');

  Voice.speak(
    'Badhaai ho! Aap ' + eligible.length + ' schemes ke hakdaar hain. ' +
    eligible.map(s => s.hindiLine).join(' ')
  );
}
