// Edit this file on GitHub to publish shared updates. Times are India Standard Time.
const CAMPUS = {
  mealTimes: [
    ['Breakfast','08:00','09:00'], ['Lunch','12:00','13:00'],
    ['Snacks','17:00','18:00'], ['Dinner','19:30','20:15'],
  ],
  // Add dated menus, for example '2026-12-07': {Breakfast: ['Poha', 'Tea']}.
  menus: {
    '2026-11-30': {
      Breakfast: ["Vegetable vermicelli","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Fried shimla aloo","Amritsari rajma","Steamed rice","Tawa roti"],
      Snacks: ["Chinese idli fry (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Besan gatta curry","Dhaba dal fry","Rice","Tawa roti"],
    },
    '2026-12-01': {
      Breakfast: ["Stuffed aloo pyaz paratha","Fruit","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Cucumber raita","Tangy sitaphal","Pindi chole","Peas pulao","Tawa roti"],
      Snacks: ["Bhelpuri (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Aloo jeera","Chana dal fry","Jeera rice","Tawa roti","Rice kheer (1 serving)"],
    },
    '2026-12-02': {
      Breakfast: ["Pav bhaji","Milk and cornflakes","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Tawa paneer","Malka dal fry","Rice","Tawa roti"],
      Snacks: ["Mexican pasta (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Matar baingan bharta","Lobia dal tadka","Rice","Tawa roti"],
    },
    '2026-12-03': {
      Breakfast: ["Vegetable oats","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Aloo mixture","Punjabi kadhi pakoda","Rice","Tawa roti"],
      Snacks: ["Dahi bhalla (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Patta gobhi matar","Jaipuri dal fry","Rice","Tawa roti","Jalebi (1 serving)"],
    },
    '2026-12-04': {
      Breakfast: ["Gobhi mooli mix paratha","Fruit","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Boondi raita","Kadhai chaap gravy","Masoor dal tadka","Rice","Tawa roti"],
      Snacks: ["Veg burger (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Sarson saag","Green moong dal fry","Steamed rice","Tawa roti"],
    },
    '2026-12-05': {
      Breakfast: ["Stuffed besan cheela with chutney","Milk and cornflakes","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Achari karela mixture","Punjabi dal makhani","Steamed rice","Tawa roti"],
      Snacks: ["Boiled chana chaat (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Chilli paneer","Veg fried rice","Schezwan noodles","Choco muffins (1 serving)"],
    },
    '2026-12-06': {
      Breakfast: ["Coleslaw toast","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Jeera chaach","Aloo bhaji","Khasta poori","Pulao","Chutney"],
      Snacks: ["Puchka (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Soyabean aloo","Moong dal fry","Rice","Tawa roti"],
    },
    '2026-12-07': {
      Breakfast: ["Stuffed gobhi mix paratha","Pickle","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Gajar beans matar","Punjabi chole","Rice","Tawa roti"],
      Snacks: ["Corn and mayo sandwich (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Aloo jeera","Arhar dal fry","Jeera rice","Tawa roti"],
    },
    '2026-12-08': {
      Breakfast: ["Indori poha","Milk and cornflakes","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Boondi raita","Aloo shimla","Amritsari rajma","Jeera rice","Tawa roti"],
      Snacks: ["Hakka noodles (1 serving)","Sauce","Hot tea"],
      Dinner: ["Green salad","Sarson saag","Dhaba dal fry","Steamed rice","Methi poori","Jaggery (1 serving)"],
    },
    '2026-12-09': {
      Breakfast: ["Plain paratha with bhaji","Fruit","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Kadhai paneer","Malka dal fry","Steamed rice","Tawa roti"],
      Snacks: ["Sprouts chaat (1 serving)","Sauce","Hot tea"],
      Dinner: ["Green salad","Lauki chana","Chana dal fry","Jeera rice","Tawa roti"],
    },
    '2026-12-10': {
      Breakfast: ["Vegetable vermicelli","Milk and cornflakes","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Gobhi aloo","Kadhi pakoda","Peas pulao","Tawa roti"],
      Snacks: ["Papdi bhaji (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Tangy sitaphal","Black chana gravy","Steamed rice","Tawa roti","Rice kheer (1 serving)"],
    },
    '2026-12-11': {
      Breakfast: ["Stuffed aloo paratha","Pickle","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Cucumber raita","Fried karela mix","Sambar","Carrot pulao","Tawa roti"],
      Snacks: ["Stuffed Chinese kulcha (1 serving)","Sauce","Hot tea"],
      Dinner: ["Green salad","Veg kofta curry","Yellow moong dal fry","Peas pulao","Tawa roti"],
    },
    '2026-12-12': {
      Breakfast: ["Vada sambar","Fruit","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Mixed vegetables","Jaipuri dal fry","Steamed rice","Tawa roti"],
      Snacks: ["Aloo tikki dahi (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Creamy palak paneer","Masoor dal tadka","Pulao","Tawa roti","Crispy jalebi (1 serving)"],
    },
    '2026-12-13': {
      Breakfast: ["Vegetable mayo toast","Sauce","Hot tea","Bread, butter and jam"],
      Lunch: ["Green salad","Jeera chaas","Bhature","Pindi chole","Veg pulao","Pickle"],
      Snacks: ["Bun maska (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Patta gobhi matar","Green moong dal fry","Rice","Tawa roti"],
    },
    '2026-12-14': {
      Breakfast: ["Stuffed mix paratha","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Creamy palak corn","Dhaba dal fry","Steamed rice","Tawa roti"],
      Snacks: ["Chinese idli fry (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Fried shimla aloo","Chana dal fry","Rice","Tawa roti"],
    },
    '2026-12-15': {
      Breakfast: ["Vegetable vermicelli","Fruit","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Cucumber raita","Tangy sitaphal","Pindi chole","Peas pulao","Plain paratha"],
      Snacks: ["Bhelpuri (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Aloo jeera","Arhar dal fry","Jeera rice","Tawa roti","Rice kheer (1 serving)"],
    },
    '2026-12-16': {
      Breakfast: ["Pav bhaji","Milk and cornflakes","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Tawa paneer","Malka dal fry","Rice","Tawa roti"],
      Snacks: ["Mexican pasta (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Matar baingan bharta","Amritsari rajma","Rice","Tawa roti"],
    },
    '2026-12-17': {
      Breakfast: ["Indori poha","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Aloo mixture","Punjabi kadhi pakoda","Rice","Tawa roti"],
      Snacks: ["Papdi chaat (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Patta gobhi matar","Jaipuri dal fry","Rice","Tawa roti","Jalebi (1 serving)"],
    },
    '2026-12-18': {
      Breakfast: ["Dry bhaji with plain paratha","Fruit","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Boondi raita","Kadhai chaap gravy","Masoor dal tadka","Rice","Tawa roti"],
      Snacks: ["Masala pav (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Sarson saag","Green moong dal fry","Steamed rice","Tawa roti"],
    },
    '2026-12-19': {
      Breakfast: ["Stuffed dal cheela with chutney","Milk and cornflakes","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Achari karela mixture","Punjabi dal makhani","Steamed rice","Tawa roti"],
      Snacks: ["Boiled chana chaat (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Chilli paneer","Veg fried rice","Schezwan noodles","Choco muffins (1 serving)"],
    },
    '2026-12-20': {
      Breakfast: ["Coleslaw toast","Sauce","Tea","Bread, butter and jam"],
      Lunch: ["Green salad","Jeera chaach","Aloo bhaji","Khasta poori","Pulao","Chutney"],
      Snacks: ["Puchka (1 plate)","Sauce","Hot tea"],
      Dinner: ["Green salad","Soyabean aloo","Yellow moong dal fry","Rice","Tawa roti"],
    },
  },
  effectiveFrom: '2026-10-19',
  // Rows: start, end, subject, format, optional audience, optional detail.
  timetable: {
    Monday: [
      ['09:00','10:00','Physiology','Lecture'], ['10:00','12:00','Anatomy','Dissection Hall'],
      ['13:00','14:00','Anatomy','Lecture'], ['14:00','16:00','Physiology / Biochemistry','Practical / SGD / DOAP'],
      ['16:00','17:00','Biochemistry','Interactive session / SDL / Seminar'],
    ],
    Tuesday: [
      ['09:00','10:00','Anatomy','Lecture'], ['10:00','12:00','Anatomy','Dissection Hall'],
      ['13:00','14:00','Biochemistry','Lecture'], ['14:00','16:00','Physiology / Biochemistry','Practical / SGD / DOAP'],
      ['16:00','17:00','Anatomy','Lecture'],
    ],
    Wednesday: [
      ['09:00','10:00','Biochemistry','Lecture'], ['10:00','12:00','Physiology / Biochemistry','Practical / SGD / DOAP'],
      ['13:00','14:00','Anatomy','Interactive session / SDL / Seminar'], ['14:00','16:00','Anatomy','Dissection Hall'],
      ['16:00','17:00','Physiology','Lecture'],
    ],
    Thursday: [
      ['09:00','12:00','FAP','Family Adoption Programme','FAP participants'],
      ['09:00','10:00','Physiology','SDL / SGT','Remaining students'],
      ['10:00','11:00','Anatomy','SDL / SGT','Remaining students'],
      ['11:00','12:00','Biochemistry','SDL / SGT','Remaining students'],
      ['13:00','15:00','Anatomy','Dissection Hall'],
      ['15:00','16:00','Biochemistry','Tutorial / SGD / DOAP'], ['16:00','17:00','Biochemistry','Tutorial / SGD / DOAP'],
    ],
    Friday: [
      ['09:00','10:00','Anatomy','Lecture'], ['10:00','12:00','Anatomy','Dissection Hall'],
      ['13:00','14:00','Physiology','Tutorial / SGD / DOAP'], ['14:00','15:00','Physiology','Tutorial / SGD / DOAP'],
      ['15:00','17:00','Anatomy / Physiology / Biochemistry','AETCOM / ECE','','Timetable specifies Physiology lecture after 27 weeks.'],
    ],
    Saturday: [
      ['09:00','10:00','Physiology','Lecture'], ['10:00','11:00','Anatomy / Physiology','Lecture','','Anatomy on 1st, 3rd and 5th Saturdays. Physiology on 2nd and 4th.'],
      ['11:00','12:00','Physiology','Lecture'], ['13:00','15:00','Anatomy','Dissection Hall'],
      ['15:00','16:00','Community Medicine','Lecture'], ['16:00','17:00','Physiology','Interactive session / SDL / Seminar'],
    ],
  },
  // Full-day replacements by date, such as a holiday with an empty list.
  timetableOverrides: {},
  // Dated department details are shown alongside the general schedule.
  departmentUpdates: {
    '2026-11-30': [['14:00','16:00','Biochemistry','ELISA (BC 14.18)','C'], ['16:00','17:00','Biochemistry','Fat-soluble vitamins (BC 6.5)']],
    '2026-12-01': [['13:00','14:00','Biochemistry','Water-soluble vitamins (BC 6.5)'], ['14:00','16:00','Biochemistry','ELISA (BC 14.18)','A']],
    '2026-12-02': [['09:00','10:00','Biochemistry','Mineral metabolism (BC 6.5)'], ['10:00','12:00','Biochemistry','ELISA (BC 14.18)','B']],
    '2026-12-03': [['11:00','12:00','Biochemistry','MCQs on fat-soluble vitamins and ECM'], ['15:00','17:00','Biochemistry','Demonstration: analysis of normal constituents in urine']],
    '2026-12-04': [['15:00','17:00','Biochemistry','Mineral metabolism (BC 6.5)']],
  },
  // Study book links: pdf is a full open PDF; use sample or publisher for restricted books.
  studyBooks: {
    "Anatomy": [
      {
        "title": "B.D. Chaurasia’s Human Anatomy, Volume 1",
        "author": "CBS Publishers · Upper Limb and Thorax",
        "abbr": "BDC",
        "volume": "Vol. 1",
        "kind": "unavailable",
        "cover": "https://retailmaharaj.com/cdn/shop/files/71xIqnberxL.jpg?crop=center&height=1200&v=1766393647&width=1200"
      },
      {
        "title": "B.D. Chaurasia’s Human Anatomy, Volume 2",
        "author": "CBS Publishers · Lower Limb, Abdomen and Pelvis",
        "abbr": "BDC",
        "volume": "Vol. 2",
        "kind": "unavailable",
        "cover": "https://www.pustak-bhawan.com/uploads/media/2025/71C80icywTL__SL1500_.jpg"
      },
      {
        "title": "B.D. Chaurasia’s Human Anatomy, Volume 3",
        "author": "CBS Publishers · Head and Neck",
        "abbr": "BDC",
        "volume": "Vol. 3",
        "kind": "unavailable",
        "cover": "https://storeassets.im-cdn.com/media-manager/anandapublishersmedicalbook/fFhCKZryQfm4T8koiEKU_61W06GTVOrL_0x0_webp.jpg"
      },
      {
        "title": "B.D. Chaurasia’s Human Anatomy, Volume 4",
        "author": "CBS Publishers · Brain and Neuroanatomy",
        "abbr": "BDC",
        "volume": "Vol. 4",
        "kind": "unavailable",
        "cover": "https://img.clevup.in/261110/81-hdCikPNL_SL1500_-1759738483241.jpeg?format=webp&width=600"
      },
      {
        "title": "Gray’s Anatomy for Students",
        "author": "Richard L. Drake, A. Wayne Vogl & Adam W. M. Mitchell",
        "abbr": "Gray",
        "kind": "publisher",
        "url": "https://evolve.elsevier.com/cs/product/9780323934237?role=student",
        "cover": "https://covers.elsevier.com/200fw/9780323934237.jpg"
      },
      {
        "title": "Cunningham’s Manual of Practical Anatomy",
        "author": "Rachel Koshi · Oxford University Press",
        "abbr": "CMPA",
        "kind": "publisher",
        "url": "https://india.oup.com/contentlisting/?listingType=Subject&subjectSeriesCode=medicine-anatomyphysiology",
        "cover": "study-covers/cmpa.webp"
      },
      {
        "title": "Inderbir Singh’s Textbook of Human Histology",
        "author": "Pushpalatha K. · Jaypee",
        "abbr": "ISH",
        "kind": "publisher",
        "url": "https://www.jaypeedigital.com/book/9789372026733",
        "cover": "study-covers/ish.webp"
      },
      {
        "title": "Anatomy and Physiology 2e",
        "author": "OpenStax · Rice University",
        "abbr": "A&P",
        "kind": "pdfPage",
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "cover": "study-covers/a-p.webp"
      },
      {
        "title": "Michigan Histology Laboratory Manual",
        "author": "University of Michigan Medical School",
        "abbr": "Hist.",
        "kind": "download",
        "url": "https://histology.medicine.umich.edu/"
      }
    ],
    "Physiology": [
      {
        "title": "Guyton and Hall Textbook of Medical Physiology",
        "author": "John E. Hall & Michael E. Hall",
        "abbr": "G&H",
        "kind": "publisher",
        "url": "https://shop.elsevier.com/books/guyton-and-hall-textbook-of-medical-physiology/hall/978-0-443-11101-3",
        "cover": "https://covers.elsevier.com/200fw/9780443111013.jpg"
      },
      {
        "title": "Ganong’s Review of Medical Physiology",
        "author": "Kim E. Barrett and colleagues · McGraw Hill",
        "abbr": "GRP",
        "kind": "publisher",
        "url": "https://accessmedicine.mhmedical.com/book.aspx?bookid=3564"
      },
      {
        "title": "Essentials of Medical Physiology",
        "author": "K. Sembulingam & Prema Sembulingam · Jaypee",
        "abbr": "EMP",
        "kind": "sample",
        "url": "https://asset.ejaypee.com/sample-chapters/9789366165714.pdf",
        "cover": "study-covers/emp.webp"
      },
      {
        "title": "Anatomy and Physiology 2e",
        "author": "OpenStax · Rice University",
        "abbr": "A&P",
        "kind": "pdfPage",
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "cover": "study-covers/a-p.webp"
      }
    ],
    "Biochemistry": [
      {
        "title": "Textbook of Biochemistry for Medical Students",
        "author": "D. M. Vasudevan and colleagues · Jaypee",
        "abbr": "DMV",
        "kind": "unavailable",
        "cover": "https://dnamart.in/cdn/shop/files/9789366160559_43962d50-03d0-4582-90ea-0707fc847cbb.jpg?crop=center&height=800&v=1753782858&width=800"
      },
      {
        "title": "Biochemistry",
        "author": "U. Satyanarayana & U. Chakrapani · Elsevier",
        "abbr": "US",
        "kind": "publisher",
        "url": "https://shop.elsevier.com/books/set-of-biochemistry-6th-edition-biochemistry-review-and-assessment-includes-mcqs-clinical-case-studies-viva-short-questions-1st-edition/satyanarayana/978-81-312-6941-1",
        "cover": "study-covers/us.webp"
      },
      {
        "title": "Harper’s Illustrated Biochemistry",
        "author": "Peter J. Kennelly and colleagues · McGraw Hill",
        "abbr": "HIB",
        "kind": "publisher",
        "url": "https://accessmedicine.mhmedical.com/book.aspx?bookid=3634",
        "cover": "study-covers/hib.webp"
      },
      {
        "title": "Biochemistry Free For All",
        "author": "Kevin Ahern, Indira Rajagopal & Taralyn Tan · Oregon State University",
        "abbr": "BFA",
        "kind": "pdf",
        "url": "https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/836/2/Biochemistry%20Free%20For%20All%201.3_compressed.pdf",
        "source": "https://openlibrary-repo.ecampusontario.ca/jspui/handle/123456789/836",
        "cover": "https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/836/1/Biochemistry-Free-For-All-cover-2-350x525.jpg"
      }
    ],
    "Community Medicine": [
      {
        "title": "Park’s Textbook of Preventive and Social Medicine",
        "author": "K. Park · Banarsidas Bhanot",
        "abbr": "PSM",
        "kind": "record",
        "url": "https://libopac.nimhans.ac.in/bib/129839",
        "cover": "study-covers/psm.webp"
      },
      {
        "title": "Principles of Epidemiology in Public Health Practice",
        "author": "Centers for Disease Control and Prevention",
        "abbr": "CDC",
        "kind": "pdf",
        "url": "https://stacks.cdc.gov/view/cdc/13178/cdc_13178_DS1.pdf",
        "source": "https://stacks.cdc.gov/view/cdc/13178",
        "cover": "study-covers/cdc.webp"
      },
      {
        "title": "Basic Epidemiology",
        "author": "Ruth Bonita, Robert Beaglehole & Tord Kjellström · WHO",
        "abbr": "WHO",
        "kind": "pdf",
        "url": "https://www.medbox.org/dl/5e148832db60a2044c2d1ba3",
        "cover": "study-covers/who.webp",
        "source": "https://www.who.int/publications/b/31231"
      }
    ]
  },
  // Content entries: {title, text, audience, date, url, archived}. Only title is required.
  notices: [
    {
      id: 'white-coat-ceremony-2026',
      title: 'White Coat Ceremony',
      date: '2026-12-16',
      audience: 'MBBS 2026',
      text: 'This event is over. The White Coat Ceremony took place on Wednesday, 16 December 2026.',
      archived: true,
      venue: 'LT 3',
      thumbnail: 'white-coat-ceremony.webp',
      thumbnailAlt: 'Illustrative photo of a white coat and stethoscope',
    },
    {
      id: 'freshers-party-2026',
      title: 'Freshers Party',
      date: '2026-12-12',
      audience: 'MBBS 2026',
      text: 'This event is over. It was organised to welcome the first-year MBBS 2026 batch.',
      venue: 'ASIMSR college campus',
      archived: true,
    },
  ],
  resources: [],
  events: [],
  clubs: [],
  polls: [], // {title, options: ['Option A', 'Option B'], id: 'unique-id'}
  lostFound: [],
  directory: [],
  groups: [
    {title:'Anatomy batch'}, {title:'Physiology batch'}, {title:'Biochemistry batch'},
    {title:'Freshers party'}, {title:'ASIMSR Official'}, {title:'ASIMSR Unofficial'}, {title:'Hostel'},
  ],
};
