/* JanSeva AI — scheme database + eligibility rules
   ------------------------------------------------------------------
   Har scheme ek object hai:
     name      : scheme ka naam
     benefit   : kitna fayda milega (bade aksharon me dikhta hai)
     documents : kaun se kagaz lagenge
     applyAt   : kahan apply karna hai
     hindiLine : app ye line Hindi me bol ke sunayegi
     check(p)  : eligibility rule — profile p dekh ke true/false

   Profile (p) ke fields:
     age       : 'below18' | '18-40' | '41-59' | '60plus'
     gender    : 'female' | 'male'
     work      : 'farmer' | 'student' | 'worker' | 'business' | 'homemaker' | 'unemployed'
     income    : 'below1' | '1to2.5' | '2.5to5' | 'above5'   (saal ki income, lakh me)
     land      : true/false  (kheti ki zameen hai?)
     house     : true/false  (pakka ghar hai?)
     bank      : true/false  (bank account hai?)
     ration    : true/false  (BPL / Antyodaya ration card hai?)
*/

const lowIncome = p => p.income === 'below1' || p.income === '1to2.5';

const SCHEMES = [
  {
    name: 'PM-KISAN Samman Nidhi',
    benefit: '₹6,000 har saal, seedha bank account me',
    documents: 'Aadhaar card, zameen ke kagaz (khatauni), bank passbook',
    applyAt: 'pmkisan.gov.in website, ya nazdeeki CSC (Common Service Centre)',
    hindiLine: 'PM Kisan yojna me aapko har saal chhe hazaar rupaye milenge.',
    check: p => p.work === 'farmer' && p.land
  },
  {
    name: 'Ayushman Bharat (PM-JAY)',
    benefit: '₹5 lakh tak ka muft ilaaj, har saal, pure parivaar ke liye',
    documents: 'Aadhaar card, ration card',
    applyAt: 'Nazdeeki sarkari hospital ya CSC me Ayushman card banwayein',
    hindiLine: 'Ayushman Bharat me aapke parivaar ko paanch lakh tak ka muft ilaaj milega.',
    check: p => p.ration || p.income === 'below1'
  },
  {
    name: 'PM Awas Yojana (PMAY)',
    benefit: 'Pakka ghar banane ke liye sarkari madad (₹1.2 lakh se zyada tak)',
    documents: 'Aadhaar card, ration card, income certificate, bank passbook',
    applyAt: 'Gram Panchayat / Nagar Palika, ya pmaymis.gov.in',
    hindiLine: 'PM Awas Yojna me pakka ghar banane ke liye sarkar madad degi.',
    check: p => !p.house && lowIncome(p)
  },
  {
    name: 'National Scholarship (NSP)',
    benefit: 'Padhai ke liye scholarship — fees aur kharcha dono me madad',
    documents: 'Aadhaar card, marksheet, income certificate, bank passbook',
    applyAt: 'scholarships.gov.in par online apply karein',
    hindiLine: 'Aapko padhai ke liye sarkari scholarship mil sakti hai.',
    check: p => p.work === 'student' && lowIncome(p)
  },
  {
    name: 'PM Ujjwala Yojana',
    benefit: 'Muft LPG gas connection mahilaon ke liye',
    documents: 'Aadhaar card, ration card, bank passbook, photo',
    applyAt: 'Nazdeeki gas agency (Indane / HP / Bharat Gas)',
    hindiLine: 'Ujjwala Yojna me aapko muft gas connection milega.',
    check: p => p.gender === 'female' && p.ration
  },
  {
    name: 'Atal Pension Yojana',
    benefit: '60 saal ke baad har mahine ₹1,000–₹5,000 pension',
    documents: 'Aadhaar card, bank account',
    applyAt: 'Apne bank ya post office me form bharein',
    hindiLine: 'Atal Pension Yojna se budhape me har mahine pension milegi.',
    check: p => p.age === '18-40' && p.bank
  },
  {
    name: 'PM Jan Dhan Yojana',
    benefit: 'Zero balance bank account + RuPay card + ₹2 lakh accident insurance',
    documents: 'Sirf Aadhaar card',
    applyAt: 'Kisi bhi sarkari bank ki branch me',
    hindiLine: 'Jan Dhan Yojna me aapka muft bank account khul jayega.',
    check: p => !p.bank
  },
  {
    name: 'Vridha Pension (NSAP)',
    benefit: '60 saal se upar ke buzurgon ko har mahine pension',
    documents: 'Aadhaar card, umar ka saboot, ration card, bank passbook',
    applyAt: 'Gram Panchayat / Block office, ya nsap.nic.in',
    hindiLine: 'Aapko har mahine buzurg pension mil sakti hai.',
    check: p => p.age === '60plus' && (p.ration || p.income === 'below1')
  },
  {
    name: 'PM Mudra Loan',
    benefit: 'Apna kaam-dhanda shuru karne ke liye ₹10 lakh tak ka loan, bina guarantee',
    documents: 'Aadhaar card, PAN card, dukaan/kaam ka saboot',
    applyAt: 'Bank branch, ya udyamimitra.in par online',
    hindiLine: 'Mudra Yojna me aapko apne kaam ke liye loan mil sakta hai.',
    check: p => p.work === 'business'
  },
  {
    name: 'PM Vishwakarma Yojana',
    benefit: 'Karigaron ke liye training, ₹15,000 tool kit aur sasta loan',
    documents: 'Aadhaar card, ration card, bank passbook, mobile number',
    applyAt: 'pmvishwakarma.gov.in, ya nazdeeki CSC',
    hindiLine: 'Vishwakarma Yojna me karigaron ko training aur madad milti hai.',
    check: p => p.work === 'worker'
  }
];

/* Profile dekh ke eligible schemes ki list deta hai */
function findEligibleSchemes(profile) {
  return SCHEMES.filter(scheme => {
    try { return scheme.check(profile); }
    catch (e) { return false; }
  });
}
