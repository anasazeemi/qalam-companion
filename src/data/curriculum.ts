// Data abstractions drawn from courses.pdf for the 2025-2026 curriculum
export type PrepItem = {
  title: string;
  detail: string;
};

export type ScheduleBlock = {
  period: string;
  time: string;
  course: string;
  instructor: string;
  cadence: string;
  text: string;
  prep: PrepItem[];
};

export type CurriculumYear = {
  id: 'year3' | 'year4' | 'year5';
  label: string;
  theme: string;
  summary: string;
  schedule: ScheduleBlock[];
  milestones: string[];
};

export const curriculum: CurriculumYear[] = [
  {
    id: 'year3',
    label: 'Year 3',
    theme: 'Foundations in Motion',
    summary:
      'Daily immersion in intermediate fiqh, logic, tafsir, and tazkiyah sets the baseline for every later specialization. The workload pivots around tight prep rhythms: two pages of Sharh al-Wiqayah every morning, Mirqat commentary for hadith, and steady Tajwid and Qasidah memorization.',
    schedule: [
      {
        period: 'Period 1',
        time: '9:00-9:40 am CT',
        course: 'FIQH-302 Sharh al-Wiqayah',
        instructor: 'Mufti Muntasir Zaman',
        cadence: 'Sunday-Thursday, daily recitation-led seminar',
        text: 'Sharh al-Wiqayah',
        prep: [
          { title: 'Pre-read translation', detail: 'Vowelize and translate two pages ahead of class each night.' },
          { title: 'Argument tracker', detail: 'Note every rational proof and compare to Maliki and Shafi positions flagged in class.' },
        ],
      },
      {
        period: 'Period 2',
        time: '9:45-10:25 am CT',
        course: 'THEO-311 Mantiq / THEO-321 Kalam I',
        instructor: 'Dr. Omar Qureshi',
        cadence: 'Sunday-Thursday split block (logic in fall, kalam in spring)',
        text: 'al-Mirqat + al-Bidayah min al-Kifayah',
        prep: [
          { title: 'Outline definitions', detail: 'Keep a gloss of terms for syllogisms, fallacies, and creed proofs.' },
          { title: 'Weekly quiz loop', detail: 'Post every quiz result here to watch gaps across transitions.' },
        ],
      },
      {
        period: 'Period 3',
        time: '10:30-11:10 am CT',
        course: 'TAZK-311 Working in the Community I',
        instructor: 'Shaykh Mubeen Kamani',
        cadence: 'Sunday workshop with weekday practicum check-ins',
        text: 'Guest instructor packets',
        prep: [
          { title: 'Serve log', detail: 'Track weekly service reflections and the prophetic leadership principle applied.' },
          { title: 'Proposal drafts', detail: 'Upload event outlines before the coaching circle each week.' },
        ],
      },
      {
        period: 'Period 3.2',
        time: '10:30-11:10 am CT',
        course: 'HDTH-301 Mishkat al-Masabih I',
        instructor: 'Mufti Hussain Kamani',
        cadence: 'Monday-Thursday text reading',
        text: 'Mishkat al-Masabih + Mirqat al-Mafateeh',
        prep: [
          { title: 'Commentary review', detail: 'Read Mirqat notes before class so chain parsing stays quick.' },
          { title: 'Hadith memorization', detail: 'Log progress toward the 200 assigned narrations.' },
        ],
      },
      {
        period: 'Period 4',
        time: '11:15-11:55 am CT',
        course: 'FIQH-301 Fiqh al-Muamalat / FIQH-321 Intro to Usul',
        instructor: 'Ustadha Samrina Qureshi & Ust. Hamza Baig',
        cadence: 'Daily text lab with usul intensives in the final month',
        text: 'al-Mukhtar lil-Fatwa + Mabadi al-Usul',
        prep: [
          { title: 'Civil case briefs', detail: 'Summarize each muamalat ruling with modern analogs.' },
          { title: 'Usul drill', detail: 'Flash-card key usul terms during the condensed final block.' },
        ],
      },
      {
        period: 'Period 5',
        time: '12:35-1:15 pm CT',
        course: 'QUR-311 Tafsir al-Jalalayn III',
        instructor: 'Ustadha Fatima Lette',
        cadence: 'Sunday-Thursday tafsir circle',
        text: 'Tafsir al-Jalalayn',
        prep: [
          { title: 'Daily tafsir pre-read', detail: 'Translate one page and note theological or legal flags.' },
          { title: 'Exam tracker', detail: 'Ten unit exams - track score trends and review focus.' },
        ],
      },
      {
        period: 'Period 6',
        time: '1:20-2:00 pm CT',
        course: 'ARAB-301 Intermediate Arabic II',
        instructor: 'Ustadh Syed Omair',
        cadence: 'Daily grammar and balaghah studio',
        text: 'Ithar al-Asrar + Durus al-Balaghah + Qasidah al-Burdah',
        prep: [
          { title: 'Syntax journal', detail: 'Diagram problematic sentences encountered in primary texts.' },
          { title: 'Burdah memorization', detail: 'Log verses completed toward the year-end recitation.' },
        ],
      },
    ],
    milestones: [
      '200 hadith memorized with isnad notes stored here.',
      '10 Tafsir al-Jalalayn exams with reflections after each sitting.',
      'Complete Qasidah al-Burdah memorization tracker before Ramadan.',
      'First community proposal approved through the TAZK coaching loop.',
    ],
  },
  {
    id: 'year4',
    label: 'Year 4',
    theme: 'Dialectical Synthesis',
    summary:
      'Reading pace accelerates through al-Hidayah, multi-text tafsir, and hadith research labs. The year hinges on sharpening analytical writing, takhrij, and legal reasoning.',
    schedule: [
      {
        period: 'Core Text',
        time: '11:15-11:55 am CT',
        course: 'FIQH-401 al-Hidayah Readings',
        instructor: 'Shaykh Uwais Namazi',
        cadence: 'Daily argument clinic',
        text: 'al-Hidayah Sharh Bidayat al-Mubtadi',
        prep: [
          { title: 'Argument map', detail: 'Deconstruct each ruling into claim, proof, counter-proof, and precedent.' },
          { title: 'Weekly response', detail: 'Upload written replies to the question set posted every Thursday.' },
        ],
      },
      {
        period: 'Hadith Lab',
        time: '10:30-11:10 am CT',
        course: 'HDTH-401 Mishkat al-Masabih II',
        instructor: 'Shaykh Mikaeel Smith',
        cadence: 'Daily hadith practicum',
        text: 'Mishkat al-Masabih + Mirqat al-Mafateeh',
        prep: [
          { title: 'Mirqat digest', detail: 'Capture vocabulary and legal takeaways after each kitab exam.' },
          { title: 'Chain fluency', detail: 'Record sanad recitations to prep for oral checks.' },
        ],
      },
      {
        period: 'Research Studio',
        time: 'Afternoon intensives',
        course: 'HDTH-421 Hadith Research',
        instructor: 'Mufti Muntasir Zaman',
        cadence: 'Weekly takhrij workshops',
        text: 'Tuhfat al-Ashraf + Tahdhib al-Kamal + reference set',
        prep: [
          { title: 'Takhrij tracker', detail: 'Log sources consulted for each narration in the capstone project.' },
          { title: 'Rijal flashcards', detail: 'Maintain quick bios for narrators encountered across the year.' },
        ],
      },
      {
        period: 'Legal Theory',
        time: 'Morning block',
        course: 'FIQH-421 Manar al-Anwar Usul',
        instructor: 'Mufti Muntasir Zaman',
        cadence: 'Daily text with annotations',
        text: 'Manar al-Anwar fi Usul al-Fiqh',
        prep: [
          { title: 'Pre-class markup', detail: 'Annotate the next page with grammar notes and cross-refs before class.' },
          { title: 'Case synthesis', detail: 'Translate maxims into sample fatwa scenarios once a week.' },
        ],
      },
      {
        period: 'Maxims Studio',
        time: 'Weekly double block',
        course: 'FIQH-422 Qawaid Fiqhiyyah',
        instructor: 'Mufti Muntasir Zaman',
        cadence: 'Biweekly assessment rotations',
        text: 'Al-Qawaid al-Fiqhiyyah min al-Majallah',
        prep: [
          { title: 'Maxim worksheets', detail: 'Upload examples for each maxim before Friday review.' },
          { title: 'Exam cadence', detail: 'Biweekly quiz scores logged for trend analysis.' },
        ],
      },
      {
        period: 'Community Lab',
        time: 'Tuesday practicum',
        course: 'TAZK-411 Working in the Community III',
        instructor: 'Shaykh Mubeen Kamani',
        cadence: 'Hands-on event leadership',
        text: 'Custom readings via Classroom',
        prep: [
          { title: 'Leadership hours', detail: 'Track progress toward the 20 required hours with reflection notes.' },
          { title: 'Speaking reps', detail: 'Log the five mandatory public speaking sessions with feedback.' },
        ],
      },
      {
        period: 'Writing Backbone',
        time: 'Weekly seminar',
        course: 'WRTG-401 Academic Writing & Research Methods',
        instructor: 'Dr. Sam Ross',
        cadence: 'Writing lab with peer review',
        text: 'Curated articles and excerpts',
        prep: [
          { title: 'Source vault', detail: 'Upload bib entries and annotations for each research assignment.' },
          { title: 'Draft loops', detail: 'Schedule two revision passes before submitting any major piece.' },
        ],
      },
    ],
    milestones: [
      'Takhrij capstone with annotated bibliography delivered by end of spring.',
      'Biweekly qawaid exams logged with remediation notes.',
      'Multi-text tafsir anthology reflections updated every module.',
      '20 verified leadership hours plus five speaking artifacts.',
    ],
  },
  {
    id: 'year5',
    label: 'Year 5',
    theme: 'Capstone and Ijazah Readiness',
    summary:
      'The final year blends advanced hadith, comparative fiqh, and theology with output-heavy deliverables: legal opinions, inheritance drills, and tajwid isnad readings.',
    schedule: [
      {
        period: 'Hadith Core',
        time: 'Morning seminarium',
        course: "HDTH-531 Sharh Ma'ani al-Athar",
        instructor: 'Shaykh AbdulNasir Jangda',
        cadence: 'Daily reading with reconciliation workshops',
        text: "Sharh Ma'ani al-Athar",
        prep: [
          { title: 'Comparative grids', detail: 'Log how Imam Tahawi reconciles apparently conflicting narrations.' },
          { title: 'Periodic oral checks', detail: 'Record takeaways after each instructor check-in.' },
        ],
      },
      {
        period: 'Sahih Intensive',
        time: 'Midday rotation',
        course: 'HDTH-542 Sahih al-Bukhari',
        instructor: 'Shaykh AbdulNasir Jangda',
        cadence: 'Reading circle launched post-Tahawi units',
        text: 'Sahih al-Bukhari',
        prep: [
          { title: 'Vocabulary scout', detail: 'Capture uncommon terms and legal cues before class.' },
          { title: 'Isnad fluency', detail: 'Upload rehearsal audio for chains with instructor feedback.' },
        ],
      },
      {
        period: 'Comparative Law',
        time: 'Afternoon',
        course: 'FIQH-531 Bidayat al-Mujtahid',
        instructor: 'Shaykh AbdulNasir Jangda',
        cadence: 'Weekly comparative fiqh lab',
        text: 'Bidayat al-Mujtahid wa-Nihayat al-Muqtasid',
        prep: [
          { title: 'Madhhab matrix', detail: 'Build charts summarizing the four madhhab positions per chapter.' },
          { title: 'Application briefs', detail: 'Draft short position papers tying rulings to pastoral cases.' },
        ],
      },
      {
        period: 'Ifta Workshop',
        time: 'Sunday intensives',
        course: 'FIQH-541 Fiqh Questions & Research',
        instructor: 'Dr. Salman Younas',
        cadence: 'Research studio targeting 100 question responses',
        text: 'Sharh Uqud Rasm al-Mufti + classical fiqh canon',
        prep: [
          { title: 'Question tracker', detail: 'Log sources, drafts, and instructor notes for each of the 100 briefs.' },
          { title: 'Book immersion', detail: 'Record takeaways from the new fiqh text introduced every other week.' },
        ],
      },
      {
        period: 'Inheritance Lab',
        time: 'Weekly practicum',
        course: 'FIQH-532 Inheritance Law',
        instructor: 'Shaykh AbdulNasir Jangda',
        cadence: 'Hands-on problem sets',
        text: 'Instructor packet',
        prep: [
          { title: 'Worked examples', detail: 'Upload solutions for each inheritance scenario assigned.' },
          { title: 'Formula drill', detail: 'Maintain table of faraid fractions and heir conditions.' },
        ],
      },
      {
        period: 'Advanced Tajwid',
        time: 'Qiraah seat',
        course: 'THEO-521 Tajwid Ijazah Reading III',
        instructor: 'Qari Noman Hussain',
        cadence: 'Daily recitation with isnad check-ins',
        text: 'Maintaining the Meaning + Waqf & Ibtida texts',
        prep: [
          { title: 'Recitation log', detail: 'Track daily portions and instructor feedback in one place.' },
          { title: 'Theory review', detail: 'Document Waqf/Ibtida outcomes before assessments.' },
        ],
      },
      {
        period: 'Tazkiyah Capstone',
        time: 'Late afternoon',
        course: 'TAZK-501 Mukhtasar al-Ihya',
        instructor: 'Mufti Hussain Kamani',
        cadence: 'Kitab-by-kitab reflections',
        text: 'Mukhtasar Minhaj al-Qasidin',
        prep: [
          { title: 'Reflection entries', detail: 'Summarize Muhlikat and Munjiyat insights with action steps.' },
          { title: 'Exam prep', detail: 'Capture revision notes for post-kitab assessments.' },
        ],
      },
    ],
    milestones: [
      '100 researched fiqh responses submitted for instructor review.',
      'Ijazah recitation checkpoints cleared with tajwid logs attached.',
      'Comparative fiqh matrix complete for every Bidayat al-Mujtahid chapter.',
      'Inheritance problem set portfolio ready for end-of-year viva.',
    ],
  },
];

export type AssessmentHighlight = {
  name: string;
  cadence: string;
  notes: string;
};

export const assessmentHighlights: AssessmentHighlight[] = [
  {
    name: 'Biweekly Qawaid Exams',
    cadence: 'Every other Friday (Year 4 FIQH-422)',
    notes: 'Auto-add remediation prompts when a maxim slips below 80% mastery.',
  },
  {
    name: 'Tafsir Al-Jalalayn Unit Exams',
    cadence: '10 sittings across Year 3',
    notes: 'Sync prep decks to whichever juz is scheduled that week.',
  },
  {
    name: 'Mishkat Kitab Finals',
    cadence: 'After each major book in Years 3 and 4',
    notes: 'Attach oral chain checks and Mirqat highlights for quick revision.',
  },
  {
    name: 'Takhrij Capstone Submission',
    cadence: 'Due Week 10 of Spring (Year 4)',
    notes: 'Bundle bibliography, source scans, and peer feedback before advisor sign-off.',
  },
  {
    name: 'Fiqh Question Bank',
    cadence: '100 questions over Year 5',
    notes: 'Generate workload pacing so five briefs are drafted every two weeks.',
  },
];

export type PracticeDeck = {
  title: string;
  focus: string;
  tools: string[];
};

export const practiceDecks: PracticeDeck[] = [
  {
    title: 'Chain Fluency',
    focus: 'Sharpen sanad reading and narrator recall for HDTH-431/432/531.',
    tools: ['Audio loop recorder', 'Isnad flashcards', 'Peer recitation scheduler'],
  },
  {
    title: 'Argument Mapping',
    focus: 'Break down al-Hidayah rulings into structured proofs and counterproofs.',
    tools: ['Canvas for claims/evidence', 'Case bank cross-references', 'Weekly write-up templates'],
  },
  {
    title: 'Logic Proof Drills',
    focus: 'Mirqat logic problem sets to keep fallacies and syllogisms sharp.',
    tools: ['Interactive truth tables', 'Fallacy spotter quizzes', 'Glossary builder'],
  },
  {
    title: 'Tajwid Recitation Logs',
    focus: 'Keep tajwid corrections visible for QUR-441 and THEO-521.',
    tools: ['Daily recitation goals', 'Feedback vault', 'Checkpoint tracker toward ijazah'],
  },
  {
    title: 'Public Speaking Run Sheets',
    focus: 'Plan khutbahs, halaqat, and community talks for TAZK-311/411/511.',
    tools: ['Outline templates', 'Audio rehearsal uploads', 'Feedback request workflow'],
  },
];

export type LeadershipChecklist = {
  title: string;
  items: string[];
};

export const leadershipChecklists: LeadershipChecklist[] = [
  {
    title: 'Leadership Hour Log',
    items: [
      '20 verified service hours with supervisor sign-off',
      'Mix of youth, education, and pastoral support experiences',
      'Reflection after every engagement tying back to prophetic servant-leadership',
    ],
  },
  {
    title: 'Speaking Benchmarks',
    items: [
      '5 public speaking sessions recorded and critiqued',
      'Khutbah outline, halaqah plan, and community workshop deck stored in portfolio',
      'Peer feedback loop completed within 48 hours of delivery',
    ],
  },
  {
    title: 'Event Ops Toolkit',
    items: [
      'Volunteer roster with roles and escalation paths',
      'Budget and procurement checklist uploaded before launch',
      'Post-program reflection capturing wins, risks, and sunnah alignment',
    ],
  },
];

export type Pathway = {
  name: string;
  description: string;
  triggers: string[];
  highlights: string[];
};

export const pathways: Pathway[] = [
  {
    name: 'Hadith Specialist Track',
    description: 'Focus your practicum around sanad fluency, takhrij mastery, and ijazah preparation.',
    triggers: ['HDTH-421 takhrij capstone submitted', 'Sanad readings passing with instructor signatures', 'TAZK reflections linked to teaching moments'],
    highlights: ['Advanced isnad visualization from ScholarMap', 'Access to manuscript comparison sets', 'Peer circle for daily chain rehearsal'],
  },
  {
    name: 'Fiqh & Ifta Track',
    description: 'Channel research energy into issuing structured responses and navigating contemporary masail.',
    triggers: ['50 fiqh briefs reviewed with passing marks', 'Usul competencies cleared in Manar al-Anwar deck', 'Inheritance portfolio hitting 90% accuracy'],
    highlights: ['Question pacing dashboard', 'Library of exemplar fatwa responses', 'Consultation booking with ifta mentors'],
  },
  {
    name: 'Community Leadership Track',
    description: 'Use the TAZK sequence to build a portfolio of programs, talks, and mentorship pathways.',
    triggers: ['Leadership hours on pace (>= 10 by mid-year)', 'Three speaking artifacts uploaded', 'Positive peer feedback averages four stars or higher'],
    highlights: ['Event design templates', 'Volunteer management playbooks', 'Progress heatmap across campuses served'],
  },
];