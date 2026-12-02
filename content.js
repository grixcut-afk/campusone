// Edit this file on GitHub to publish shared updates. Times are India Standard Time.
const CAMPUS = {
  mealTimes: [
    ['Breakfast','08:00','09:00'], ['Lunch','12:00','13:00'],
    ['Snacks','17:00','18:00'], ['Dinner','19:30','20:15'],
  ],
  // Add dated menus, for example '2026-12-07': {Breakfast: ['Poha', 'Tea']}.
  menus: {},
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
