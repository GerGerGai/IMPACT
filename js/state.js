'use strict';
const contactEmail = 'ubcimpact@gmail.com';
const main = document.querySelector('#main');
const nav = document.querySelector('#navlinks');
const menu = document.querySelector('#menu');
const viewer = document.querySelector('#viewer');
// School-reported destination counts, 2023–2025; 2026 has no destination breakdown.
const educationOutcomes = [
    { year: 2023, university: 2, college: 10, polytechnic: 5 },
    { year: 2024, university: 2, college: 13, polytechnic: 8 },
    { year: 2025, university: 3, college: 17, polytechnic: 5 }
];
// School-reported counts reaching grade D+ or above. No graduating-cohort denominators supplied.
const academicOutcomes = [3, 4, 3, 4, 3, 4, 6, 12];
const studentTransitionCount = 65;
// Add approved video records here when ready: title, description, src, poster (optional), captions (optional).
const voiceVideos = [
    {
        "title": "A student’s vote of thanks",
        "date": "22 September 2023",
        "description": "A student shares a message of thanks after a learning session.",
        "src": "assets/videos/student-thanks-2023.mp4",
        "poster": "assets/videos/student-thanks-2023.jpg"
    },
    {
        "title": "Thanks after a chemistry session",
        "date": "September 2023",
        "description": "A moment of appreciation from students following a chemistry session.",
        "src": "assets/videos/chemistry-thanks-2023.mp4",
        "poster": "assets/videos/chemistry-thanks-2023.jpg"
    }
];
// Current school leadership and teachers from the supplied staff profiles.
const schoolPeople = [
    {
        "name": "Ismael Omondi",
        "role": "School principal",
        "photo": "assets/people/ismael.jpg",
        "bio": "Leads Vision of Albarta School in Korogocho, working to provide a safe, supportive education for children from low-income communities. He helps guide our partnership and the school’s development."
    },
    {
        "name": "Synthia",
        "role": "Head of Academics",
        "photo": "assets/people/synthia.jpg",
        "bio": "A KCA University graduate, she oversees academic programmes, supports teachers and helps maintain the quality of teaching in line with national education standards."
    },
    {
        "name": "Diana Malo",
        "role": "Head of Junior School",
        "photo": "",
        "bio": "A KCA University graduate, she coordinates learning in Grades 7–9, supports teachers and monitors student progress through the Competency-Based Education system."
    },
    {
        "name": "Stephen Liech",
        "role": "Head of Sports & Form Three Class Teacher",
        "photo": "assets/people/stephen.jpg",
        "bio": "A Maseno University graduate, he develops students’ sporting talents, promotes teamwork and fitness, and provides academic guidance to Form Three students."
    },
    {
        "name": "Kelvin Otieno Omollo",
        "role": "Head of Discipline",
        "photo": "assets/people/kelvin.jpg",
        "bio": "A graduate of Taita Taveta University and an alumnus of Vision of Albarta School, he returned to help foster a respectful learning environment and encourage responsibility among students."
    },
    {
        "name": "Sheryl Injesia",
        "role": "Head of Kiswahili Department",
        "photo": "assets/people/sheryl.jpg",
        "bio": "She leads Kiswahili teaching, helping students strengthen their reading, writing and communication skills while appreciating Kenya’s linguistic and cultural heritage."
    },
    {
        "name": "Sharon",
        "role": "Head of Guidance and Counselling",
        "photo": "assets/people/sharon.jpg",
        "bio": "She supports students through personal, social and academic challenges, promoting emotional well-being, confidence and a caring school environment."
    }
];
const staticMedia = [
  {
    "id": "static-01",
    "title": "School prefect body",
    "description": "",
    "src": "assets/photos/page01_1.jpg"
  },
  {
    "id": "static-02",
    "title": "School equipment and supplies",
    "description": "Equipment for school use.",
    "src": "assets/photos/page02_1.jpg"
  },
  {
    "id": "static-03",
    "title": "School printer",
    "description": "A printer for classroom and school materials.",
    "src": "assets/photos/page02_2.jpg"
  },
  {
    "id": "static-04",
    "title": "Grade 10 learning materials",
    "description": "Textbooks for Grade 10.",
    "src": "assets/photos/page03_1.jpg"
  },
  {
    "id": "static-05",
    "title": "Printing paper and supplies",
    "description": "Paper for assignments and examinations.",
    "src": "assets/photos/page03_2.jpg"
  },
  {
    "id": "static-06",
    "title": "Students with learning materials",
    "description": "Students with textbooks.",
    "src": "assets/photos/page04_1.jpg"
  },
  {
    "id": "static-07",
    "title": "Science support at the school",
    "description": "Science education at the school.",
    "src": "assets/photos/page05_1.jpg"
  },
  {
    "id": "static-08",
    "title": "School community photograph",
    "description": "Students gathered at the school.",
    "src": "assets/photos/page06_1.jpg"
  },
  {
    "id": "static-09",
    "title": "Menstrual health supplies",
    "description": "Sanitary pads for students.",
    "src": "assets/photos/page07_1.jpg"
  },
  {
    "id": "static-11",
    "title": "Additional menstrual health supplies",
    "description": "Menstrual health supplies for students.",
    "src": "assets/photos/page09_1.jpg"
  },
  {
    "id": "static-12",
    "title": "Classroom learning",
    "description": "Students learning together in class.",
    "src": "assets/photos/page11_1.jpg"
  },
  {
    "id": "static-13",
    "title": "School community group portrait",
    "description": "Members of the school community.",
    "src": "assets/photos/page11_2.jpg"
  },
  {
    "id": "static-14",
    "title": "Digital lesson on screen",
    "description": "A mathematics lesson displayed in a classroom.",
    "src": "assets/photos/page12_1.jpg"
  },
  {
    "id": "static-15",
    "title": "Guided classroom learning",
    "description": "Students working with an educator in the classroom.",
    "src": "assets/photos/page12_2.jpg"
  },
  {
    "id": "static-16",
    "title": "School meal support",
    "description": "Students sharing a meal at school.",
    "src": "assets/photos/page12_3.jpg"
  }
];
const storyChapters = [
  {
    "year": "2022",
    "title": "Where it all began",
    "items": [
      [
        "Late 2022",
        "An unexpected beginning",
        "While studying at UBC, Jerry learned about Sauder’s LIFT Kenya program. Through Ryan, the team connected with Ismael, principal of Vision of Albarta School, and learned about the school’s need for qualified mathematics and science teachers."
      ]
    ],
    "photos": [
      "static-01"
    ],
    "photoHeading": ""
  },
  {
    "year": "2023",
    "title": "Expanding access to learning",
    "items": [
      [
        "The following two years",
        "Building a volunteer teaching initiative",
        "Around 50 UBC students contributed outside class, recording mathematics, science and other lessons, preparing materials and organizing online discussions. YouTube and Instagram channels were created to share educational resources."
      ],
      [
        "Since 2023",
        "Digital learning support",
        "Academic videos complement classroom instruction and help students learn at their own pace."
      ],
      [
        "Since 2023",
        "Practical science sessions",
        "Two laboratory sessions per term support hands-on learning. Initially held off-site, sessions later moved to the school as facilities improved."
      ],
      [
        "July",
        "Community support",
        "We stood alongside the school community during a difficult time."
      ],
      [
        "November",
        "Mathematics and science tools",
        "Mathematical tables and calculators were provided to support learning and examinations."
      ],
      [
        "November",
        "Connecting the school",
        "Wi-Fi was installed to support teaching and everyday school operations."
      ],
      [
        "2023",
        "Student achievement awards",
        "Top-performing students received recognition to encourage dedication and academic achievement."
      ]
    ],
    "photos": [
      "static-12",
      "static-14",
      "static-15"
    ],
    "photoHeading": "Learning together in the classroom"
  },
  {
    "year": "2024",
    "title": "Building local capacity",
    "items": [
      [
        "January",
        "Water installation",
        "A reliable water supply was installed to improve hygiene and sanitation at the school."
      ],
      [
        "January",
        "Tree planting",
        "Tree planting helped improve the school environment and encouraged environmental awareness."
      ],
      [
        "January",
        "Community welfare",
        "We helped members of the school community through a period of hardship."
      ],
      [
        "May",
        "Replacing books after floods",
        "Students who lost learning materials during floods received replacement books."
      ],
      [
        "May",
        "Chicken-rearing project",
        "A poultry project offered opportunities to develop practical and entrepreneurial skills."
      ],
      [
        "Since June",
        "Science teacher support",
        "Four science teachers have received continuous support since June 2024, helping sustain instruction in key subjects."
      ],
      [
        "June",
        "Safer science facilities",
        "A dedicated cabinet was provided for safer storage of laboratory chemicals."
      ],
      [
        "KCSE examination period",
        "Meals for examination candidates",
        "Lunch was provided to 2024 KCSE candidates during examinations to support their well-being and concentration."
      ],
      [
        "December",
        "School fence renovation",
        "Fence repairs helped create a safer environment for students and staff."
      ]
    ],
    "photos": [
      "static-07",
      "static-16"
    ],
    "photoHeading": "Science education and school meals"
  },
  {
    "year": "2025",
    "title": "Supporting students beyond the classroom",
    "items": [
      [
        "May and September",
        "Menstrual health support",
        "Sanitary supplies were provided to support attendance, dignity and well-being."
      ],
      [
        "September",
        "Mentorship Connect Program",
        "Ryan, Jerry and Charity facilitated a program connecting university students from Kenya and UBC with school students for guidance on education, careers and personal development."
      ],
      [
        "September",
        "Continuity of teaching",
        "Science teaching continued without interruption despite challenges."
      ],
      [
        "October",
        "Printing equipment and supplies",
        "A printer and printing paper made it easier to prepare examinations, assignments and other school materials on site."
      ],
      [
        "2025",
        "Student achievement awards",
        "Recognition of outstanding students continued."
      ]
    ],
    "photos": [
      "static-09",
      "static-11",
      "static-02",
      "static-03",
      "static-05"
    ],
    "photoHeading": "Student well-being and school resources"
  },
  {
    "year": "2026",
    "title": "Towards a sustainable future",
    "items": [
      [
        "January",
        "Grade 10 textbooks",
        "Updated curriculum textbooks were provided to Grade 10 students to support learning and exam preparation."
      ],
      [
        "February–March",
        "Menstrual health support",
        "The sanitary supplies program continued in February and March 2026."
      ],
      [
        "September",
        "Growing food for the school",
        "Vision of Albarta School began planting maize and beans to support its student meal programme. The project aims to improve food security and provide opportunities for practical agricultural learning."
      ]
    ],
    "photos": [
      "static-04",
      "static-06"
    ],
    "photoHeading": "Books for Grade 10 students"
  },
  {
    "year": "Others",
    "title": "Everyday support",
    "items": [
      [
        "",
        "School and laboratory supplies",
        "Storage cabinets and laboratory chemicals help keep school records organized and practical science lessons running."
      ],
      [
        "",
        "Protecting school resources",
        "Equipment protection helps the school maintain reliable access to its resources."
      ]
    ],
    "photos": [
      "static-08",
      "static-13"
    ],
    "photoHeading": "School resources and community life"
  }
];
/**
 * What it does: Escape HTML-sensitive characters in a value.
 *
 * Inputs: v: Value to convert to safe HTML text; defaults to an empty string.
 *
 * Outputs: Escaped string.
 */
const esc = (v = '') => String(v).replace(/[&<>"']/g, 
/**
 * What it does: Look up the HTML entity for a matched character.
 *
 * Inputs: c: Matched special character.
 *
 * Outputs: Corresponding HTML entity string.
 */
c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
