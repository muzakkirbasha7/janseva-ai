# JanSeva AI — Explanation Guide (Hinglish)

Ye file tere liye hai — hackathon me judge ko project samjhane aur viva ke
sawalon ke jawab dene ke liye. Sab kuch simple Hinglish me hai.

---

## 1. Project ek line me

**JanSeva AI ek voice-based web app hai jo Hindi me 8 sawal puch ke batati
hai ki user kin sarkari schemes ke liye eligible hai — bina padhe, bina
English jaane, bina form bhare.**

## 2. Problem kya hai?

- India me PM-KISAN, Ayushman Bharat, scholarship jaisi schemes me
  **croreon log eligible hain lekin fayda nahi utha paate.**
- Teen wajahen: (1) form English me hota hai, (2) bahut logo ko padhna
  nahi aata ya smartphone chalana mushkil hai, (3) logo ko pata hi nahi
  ki unke liye koi scheme hai bhi.
- Matlab paisa sarkar ke paas hai, hakdaar tak pahunch nahi raha —
  sirf jaankari ki kami ki wajah se.

## 3. Solution kya hai?

- App **Hindi me bolti hai**, user **bol ke jawab deta hai.**
- Sirf 8 aasan sawal: umar, mahila/purush, kaam, income, zameen, ghar,
  bank account, ration card.
- Jawabon se ek **profile** banta hai, fir har scheme ke **eligibility
  rules** check hote hain.
- Result me milta hai: scheme ka naam, **kitna fayda**, **kaun se kagaz**
  lagenge, **kahan apply** karna hai — aur ye sab app **bol ke bhi sunati hai.**

## 4. Kaise kaam karta hai? (step by step)

1. User "Shuru Karein" dabata hai.
2. `app.js` pehla sawal screen pe dikhata hai aur `voice.js` use Hindi me
   bolta hai (SpeechSynthesis).
3. User mic dabake bolta hai — `voice.js` SpeechRecognition (hi-IN) se
   awaaz ko text me badalta hai. Mic na chale toh bade button hain.
4. `matchOption()` sune hue shabdon ko option se match karta hai.
   Example: user bola "mai kisan hu" → work = farmer.
   Ek khaas baat: "nahi hai" me "hai" bhi hai, isliye 'Nahi' wala option
   pehle check hota hai — warna galat jawab select ho jata.
5. 8 sawal ke baad profile taiyaar. `schemes.js` ka
   `findEligibleSchemes()` har scheme ka `check(profile)` rule chalata hai.
6. Jo schemes match hoti hain woh cards me dikhti hain aur Hindi me
   bol ke sunayi jaati hain.

## 5. Tech stack aur kyun?

| Cheez | Kyun chuni |
|---|---|
| HTML/CSS/vanilla JS | Halka, tez, saste phone pe bhi chalega. Koi framework nahi = koi loading nahi. |
| Web Speech API | Browser me free built-in hai. **Koi API key nahi, koi server nahi, koi kharcha nahi.** |
| Rule-based eligibility | Scheme ke rules fixed hote hain (umar, income, zameen). Iske liye AI model ki zaroorat nahi — rules zyada sahi aur tez hain. |
| GitHub Pages | Free hosting, link share karke koi bhi khol sakta hai. |

**Judge puche "AI kahan hai?"** toh jawab: "Voice recognition aur Hindi
speech synthesis AI-based hai — browser ke speech models use hote hain.
Eligibility ke liye jaan-bujh ke rule-based engine rakha hai kyunki sarkari
rules fixed hote hain; AI model galti kar sakta hai, rule nahi. Sahi jagah
AI, sahi jagah rules — yahi engineering hai."

## 6. File structure samjha

```
index.html      → page ka dhacha, 3 screens (start / sawal / result)
css/style.css   → design: bade button, bada text, animated background
js/schemes.js   → 10 schemes ka data + har scheme ka eligibility rule
js/voice.js     → Hindi bolna (synthesis) aur sunna (recognition)
js/app.js       → pura flow: sawal, jawab match, result dikhana
```

Nayi scheme add karni ho toh sirf `schemes.js` me ek object add karo —
baaki code chhune ki zaroorat nahi. Ise kehte hain **separation of concerns**.

## 7. Schemes konsi hain? (10)

PM-KISAN (₹6,000/saal kisan ko), Ayushman Bharat (₹5 lakh ilaaj),
PM Awas Yojana (ghar), National Scholarship (student), Ujjwala (muft gas),
Atal Pension, Jan Dhan (zero balance account), Vridha Pension,
Mudra Loan (business), PM Vishwakarma (karigar).

## 8. Viva ke expected sawal-jawab

**Q: Internet chahiye kya?**
A: Page khulne ke liye haan. Voice recognition Chrome me server se hoti
hai. Button mode me jawab dene ke liye bhi page load hona chahiye.
Future me PWA bana ke offline kar sakte hain.

**Q: Data kahan jata hai? Privacy?**
A: Kahin nahi. Koi server nahi hai, jawab sirf browser ki memory me
rehte hain, page band = data khatm. Aadhaar jaisi koi jaankari maangi
hi nahi jaati.

**Q: Galat eligibility bata di toh?**
A: App me saaf likha hai ye margdarshan hai, final confirmation sarkari
daftar me hoga. Rules official criteria par based hain.

**Q: Dusri bhashaon me kaise chalega?**
A: Speech API me Tamil/Telugu/Marathi bhi hai. Sawalon ka text aur
keywords badal do, bhasha badal jayegi. Structure waisa hi rahega.

**Q: Scale kaise karega?**
A: Static site hai — GitHub Pages/CDN par lakhon users bina server cost
ke. Schemes badhani hain toh sirf data file badhegi.

**Q: Asli apply bhi karwayega kya?**
A: Abhi app sahi jagah tak pahunchati hai (CSC, bank, website). Agla step
official portal ke deep-link aur form pre-fill hai.

## 9. Limitations (khud bolna, judge impress hoga)

- Voice recognition Chrome me best hai; dusre browser me button mode.
- Abhi 10 kendriya schemes hain; rajya ki schemes add karni hain.
- Income/umar user ke bataye par hai — document verification daftar me hoga.

## 10. Future scope

State schemes, 5+ bhashayein, WhatsApp bot version, PWA offline mode,
CSC ke liye dashboard, apply-status tracking.
