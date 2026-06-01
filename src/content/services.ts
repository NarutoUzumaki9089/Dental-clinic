import type { Service } from '@/types'

export const SERVICES: Service[] = [
  {
    id: 'implants',
    slug: 'dental-implants',
    title: 'Dental Implants',
    icon: '⬡',
    shortDesc:
      'Permanent, natural-feeling tooth replacements using titanium implants. Restore full chewing function and confidence.',
    fullDesc:
      'Dental implants are the gold standard for replacing missing teeth. A titanium post is surgically placed into your jawbone, where it fuses over time (osseointegration) to create a stable, permanent root. A custom-crafted crown is then placed on top, matching your natural teeth in shape, size, and colour. Implants protect the jawbone from resorption, maintain your facial structure, and function exactly like natural teeth — with no adhesives, no removable parts.',
    duration: '3–6 months (full treatment)',
    price: '₹25,000 – ₹65,000 per implant',
    benefits: [
      'Feels and functions like a natural tooth',
      'Prevents jawbone loss and facial collapse',
      'No impact on adjacent healthy teeth',
      'Lifetime durability with proper care',
      'Restores full chewing and speaking ability',
    ],
    faqs: [
      { q: 'Am I a candidate for dental implants?', a: 'Most adults with good general health, adequate bone density, and healthy gums are candidates. A CBCT scan during your consultation will confirm suitability.' },
      { q: 'Is implant surgery painful?', a: 'The procedure is performed under local anaesthesia. Most patients report far less discomfort than they anticipated. Post-operative soreness is managed with standard medication.' },
      { q: 'How long do implants last?', a: 'The titanium root is considered permanent. With good oral hygiene and regular check-ups, implants typically last a lifetime.' },
    ],
    metaTitle: 'Dental Implants in Pune | Dr. Meera Sharma Dental Care, Koregaon Park',
    metaDesc: 'Permanent tooth replacement with titanium dental implants in Pune. Painless procedure, natural results. Book a consultation with Dr. Meera Sharma, Koregaon Park.',
  },
  {
    id: 'rct',
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    icon: '◈',
    shortDesc:
      'Pain-free RCT using rotary endodontics and apex locators. Save your natural tooth with same-day relief.',
    fullDesc:
      'Root canal treatment removes infected or damaged pulp from inside a tooth, eliminating pain and saving the natural tooth from extraction. Using modern rotary NiTi files and apex locators, the procedure is significantly faster, more precise, and more comfortable than traditional methods. A same-day temporary crown or filling is placed immediately after, and a permanent crown is fitted at a follow-up visit.',
    duration: '60–90 minutes (1–2 visits)',
    price: '₹4,500 – ₹12,000',
    benefits: [
      'Eliminates toothache and infection',
      'Saves your natural tooth',
      'Prevents spread of infection',
      'Restored with a crown for full function',
      'High success rate — over 95%',
    ],
    faqs: [
      { q: 'Is root canal treatment painful?', a: 'With modern anaesthesia and rotary instruments, RCT is no more uncomfortable than a routine filling. Most patients are surprised by how gentle the experience is.' },
      { q: 'How many visits does it take?', a: 'Most cases can be completed in 1–2 visits. Complex multi-rooted cases may require 2–3 appointments.' },
      { q: 'What happens after RCT?', a: 'A dental crown is placed over the treated tooth to restore its strength and appearance. We schedule this within 1–2 weeks.' },
    ],
    metaTitle: 'Root Canal Treatment in Pune | Painless RCT | Dr. Meera Sharma, Koregaon Park',
    metaDesc: 'Painless root canal treatment in Pune using rotary endodontics. Same-day pain relief. Expert RCT by Dr. Meera Sharma at Koregaon Park.',
  },
  {
    id: 'orthodontics',
    slug: 'orthodontics-braces',
    title: 'Orthodontics & Braces',
    icon: '◎',
    shortDesc:
      'Metal, ceramic, and clear aligner options for children and adults. Precision alignment over time.',
    fullDesc:
      'Orthodontic treatment corrects misaligned teeth and jaws, improving both aesthetics and oral health. We offer traditional metal braces, tooth-coloured ceramic braces, and clear aligner systems for discreet treatment. Our orthodontic plans are designed for children from age 7, teenagers, and adults — each tailored to lifestyle and treatment goals.',
    duration: '12–30 months',
    price: '₹30,000 – ₹1,20,000',
    benefits: [
      'Corrects crowding, spacing, and bite issues',
      'Discreet clear aligner option available',
      'Improves long-term oral health',
      'Suitable for all ages',
      'Custom-paced treatment plans',
    ],
    faqs: [
      { q: 'What is the best age to start orthodontic treatment?', a: 'The ideal window is 10–14 for children, but adult orthodontics is equally effective. An early check at age 7 helps us plan ahead.' },
      { q: 'Are clear aligners as effective as braces?', a: 'For most mild to moderate cases, yes. Complex bite corrections may still require traditional braces for optimal results.' },
      { q: 'Does orthodontic treatment hurt?', a: 'Mild soreness for 2–3 days after each adjustment is normal and manageable. This eases significantly after the first month.' },
    ],
    metaTitle: 'Braces & Clear Aligners in Pune | Orthodontics | Dr. Meera Sharma, Koregaon Park',
    metaDesc: 'Orthodontic treatment in Pune — metal braces, ceramic braces, and clear aligners for children and adults. Expert care by Dr. Meera Sharma.',
  },
  {
    id: 'whitening',
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    icon: '◇',
    shortDesc:
      'In-clinic Zoom whitening and take-home kits. Visibly brighter teeth in a single visit.',
    fullDesc:
      'Professional teeth whitening delivers results that over-the-counter products simply cannot match. Our in-clinic Zoom LED whitening system can lighten teeth by up to 8 shades in a single 60-minute session. For gradual results and maintenance, custom take-home whitening trays are also available. All treatments are safe, supervised, and designed to minimise sensitivity.',
    duration: '60 minutes (in-clinic)',
    price: '₹6,000 – ₹15,000',
    benefits: [
      'Up to 8 shades lighter in one visit',
      'Safe, dentist-supervised process',
      'Custom take-home kits available',
      'Minimal sensitivity protocol',
      'Long-lasting results with maintenance',
    ],
    faqs: [
      { q: 'Is teeth whitening safe?', a: 'Yes, when performed or supervised by a dentist. We use clinically approved concentrations and follow strict protocols to protect gums and enamel.' },
      { q: 'How long do results last?', a: 'With good oral hygiene and periodic touch-ups, results typically last 12–24 months. Avoiding staining foods extends longevity.' },
      { q: 'Will whitening work on crowns or veneers?', a: 'Whitening agents only affect natural tooth enamel, not restorations. We will assess your dental work and advise accordingly.' },
    ],
    metaTitle: 'Teeth Whitening in Pune | Zoom Whitening | Dr. Meera Sharma, Koregaon Park',
    metaDesc: 'Professional teeth whitening in Pune. In-clinic Zoom LED whitening — up to 8 shades brighter in one visit. Book at Dr. Meera Sharma Dental Care.',
  },
  {
    id: 'pediatric',
    slug: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    icon: '○',
    shortDesc:
      'A calm, child-friendly environment with gentle care designed to build healthy dental habits early.',
    fullDesc:
      'Children deserve a dental experience that is warm, unhurried, and completely free of fear. Our clinic is designed to make young patients feel safe and welcome — from the waiting area to the dental chair. We offer preventive fluoride treatments, dental sealants, painless fillings, space maintainers, and early orthodontic assessments. We also educate children and parents on brushing, diet, and long-term dental health.',
    duration: 'As per treatment',
    price: '₹500 onwards',
    benefits: [
      'Child-friendly, anxiety-free environment',
      'Preventive fluoride and sealant treatments',
      'Painless procedures with gentle technique',
      'Early orthodontic monitoring',
      'Parent education on children\'s dental health',
    ],
    faqs: [
      { q: 'When should my child first visit a dentist?', a: 'The first visit is recommended within 6 months of the first tooth appearing, or by age 1 — whichever comes first.' },
      { q: 'Are dental X-rays safe for children?', a: 'Yes. We use digital RVG X-rays, which emit up to 80% less radiation than traditional X-rays, and are taken only when clinically necessary.' },
      { q: 'My child is very anxious. How do you manage this?', a: 'We are experienced in gentle behaviour management techniques. We never rush or force — the first visit is often just a friendly introduction to the clinic.' },
    ],
    metaTitle: 'Pediatric Dentist in Pune | Children\'s Dentistry | Dr. Meera Sharma, Koregaon Park',
    metaDesc: 'Child-friendly dental care in Pune. Preventive treatments, painless fillings, and gentle care for children by Dr. Meera Sharma, Koregaon Park.',
  },
  {
    id: 'general',
    slug: 'general-dentistry',
    title: 'General Dentistry',
    icon: '□',
    shortDesc:
      'Comprehensive check-ups, scaling, fillings, and preventive care to keep your smile healthy year after year.',
    fullDesc:
      'General dentistry forms the backbone of good oral health. Regular examinations allow us to detect problems early, before they become expensive or complex. Our general services include comprehensive oral health checks, professional scaling and polishing, tooth-coloured composite fillings, extractions, night guards for bruxism, and full preventive counselling. We recommend a check-up every 6 months.',
    duration: '30–60 minutes',
    price: '₹400 – ₹5,000',
    benefits: [
      'Early detection of cavities and gum disease',
      'Professional cleaning removes tartar build-up',
      'Tooth-coloured fillings for a natural look',
      'Prevents costly complex treatments',
      'Personalised oral hygiene guidance',
    ],
    faqs: [
      { q: 'How often should I get a dental check-up?', a: 'Every 6 months for most people. If you have gum disease or high cavity risk, we may recommend quarterly visits.' },
      { q: 'Does scaling damage my teeth?', a: 'No. Professional scaling performed by a dentist removes calculus without harming enamel. It is one of the most important preventive procedures.' },
      { q: 'What is the difference between a filling and a crown?', a: 'Fillings restore a small portion of a tooth. Crowns cover the entire tooth and are used when more than 50% of the tooth structure is damaged or after RCT.' },
    ],
    metaTitle: 'General Dentistry in Pune | Dental Check-up, Scaling | Dr. Meera Sharma',
    metaDesc: 'General dental care in Pune — check-ups, scaling, fillings, extractions. Preventive dentistry by Dr. Meera Sharma at Koregaon Park.',
  },
]
