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
  // Content entries: {title, text, audience, date, url}. Only title is required.
  notices: [],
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
