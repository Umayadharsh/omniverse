import { DIMENSION_FORMS } from '../config/registration';

export const RULES_SUBTITLE =
  'Department of Computer Science and Computer Applications, Sathyabama Institute of Science and Technology · 28–29 January 2027 (Thursday and Friday), 9:00 AM to 3:00 PM each day.';

export const SCHEDULE_DISCLAIMER =
  'All timings are tentative and will be confirmed by the respective event coordinators based on participant strength, number of teams, judges and available facilities.';

export const EVENT_RULES_ADDENDUM =
  'These rules apply in addition to the general rules. Where they differ, the event-specific rule applies.';

export const GENERAL_RULES = [
  'Participation is open only to currently enrolled students of other recognised colleges and universities. Students of Sathyabama Institute of Science and Technology are not eligible to participate in any event and may take part only as organisers or volunteers.',
  'Pre-registration is mandatory for every event. Participants must show the registration confirmation at the registration desk.',
  'Team lists are final once registration closes. A person may not be part of two teams in the same event.',
  'A participant may register for more than one event only if the schedules do not clash. Organisers will not reschedule an event to resolve a clash. Hackathon participants may not take part in other events.',
  'Registration fees are non-refundable.',
  "The identity card of the participant's own institution is mandatory and must be worn visibly at all times on campus. Participants without a valid ID will not be allowed to enter.",
  'Participants must also wear the event pass issued at the registration desk.',
  'Participants must report to the registration desk by 09:00 on Day 1 and to the event venue at least 10 minutes before the scheduled time. Entry after the event has started is not permitted, and a late team may be disqualified.',
  'Parents, friends and outside visitors are not permitted on the campus during the symposium.',
  'Participants must stay within the venues assigned to their events and must inform the event coordinator before leaving the venue during an event.',
  'Participants must wear formal or smart-casual attire. Torn jeans, sleeveless tops, shorts and slippers are not permitted.',
  'Costumes are allowed only for Cosplay and Adzap.',
  'Participants must conduct themselves with dignity and decorum at all times.',
  'Mobile phones must be on silent mode during events.',
  'Any damage to university property, including labs, systems and furniture, will be recovered from the responsible team or institution.',
  'Participants must follow the instructions of faculty coordinators, volunteers and security staff at all times.',
  'The decision of the judges and the organising committee is final and binding.',
];

export const LUNCH_BREAK = {
  start: '1:00 PM',
  end: '2:00 PM',
  label: '1:00 PM – 2:00 PM LUNCH BREAK',
  note: 'No event activities, judging, presentations, matches or participant rounds take place.',
};

export const COMMON_PROGRAMME = {
  day1: [
    {
      id: 'registration-id-verification',
      title: 'Registration & ID Verification',
      timeRange: '9:00 AM – 9:30 AM',
      startHour: 9,
      endHour: 9.5,
      items: [
        { time: '9:00 – 9:15 AM', activity: 'Participant Arrival and Registration' },
        { time: '9:15 – 9:25 AM', activity: 'ID Verification and Event Confirmation' },
        { time: '9:25 – 9:30 AM', activity: 'Instructions and Guidance to Event Venues' },
      ],
    },
    {
      id: 'inauguration',
      title: 'Inauguration',
      timeRange: '9:30 AM – 10:00 AM',
      startHour: 9.5,
      endHour: 10,
      items: [
        { time: '9:30 – 9:35 AM', activity: 'Welcome Address' },
        { time: '9:35 – 9:40 AM', activity: "Introduction to OMNIVERSE'27" },
        { time: '9:40 – 9:55 AM', activity: 'Lighting of the Lamp and Inaugural Address' },
        { time: '9:55 – 10:00 AM', activity: 'Vote of Thanks' },
      ],
    },
  ],
  day2: [],
};

export const CLOSING_PROGRAMME = {
  day2: [
    {
      id: 'lunch-and-compilation',
      title: 'Lunch Break & Final Result Compilation',
      timeRange: '1:00 PM – 2:00 PM',
      startHour: 13,
      endHour: 14,
      isLunchWindow: true,
      items: [
        { time: '1:00 – 1:30 PM', activity: 'Lunch Break' },
        { time: '1:30 – 2:00 PM', activity: 'Final Result Verification and Preparation' },
      ],
    },
    {
      id: 'valedictory-and-prizes',
      title: 'Valedictory & Prize Distribution',
      timeRange: '2:00 PM – 3:00 PM',
      startHour: 14,
      endHour: 15,
      items: [
        { time: '2:00 – 2:10 PM', activity: 'Welcome and Introduction' },
        { time: '2:10 – 2:25 PM', activity: 'Event Highlights and Address' },
        { time: '2:25 – 2:50 PM', activity: 'Prize Distribution and Winner Recognition' },
        { time: '2:50 – 3:00 PM', activity: 'Vote of Thanks and Closing' },
      ],
    },
  ],
};

export const VENUE_ASSIGNMENTS = {
  confirmed: [
    { event: 'Adzap (AdVenture)', venue: 'Remibai Hall - 2' },
    { event: 'Cosplay (AlterEgo)', venue: 'Remibai Hall - 2' },
    { event: 'Quiz (BrainByte)', venue: 'Skill Development Hall' },
    { event: 'Escape Room', venue: 'Cloud Computing Hall' },
    { event: '4-Hour Hackathon (Sprint6)', venue: 'Nexus Hall' },
    { event: 'Free Fire (Road to Booyah)', venue: 'Nexus Hall' },
    { event: 'Paper Presentation (PaperX)', venue: 'MCA Lab 1' },
  ],
  allocated: [
    { event: 'UI Design (PixelForge)', venue: 'MCA Lab 2' },
    { event: 'Capture the Flag', venue: 'MCA Lab 3' },
    { event: 'Reel Creation (Scrollstopper)', venue: 'Edge Computing Hall' },
    { event: 'Short Film (CineCraft)', venue: 'MCA Lab 2' },
    { event: 'Treasure Hunt (Trace Route)', venue: 'Edge Computing Hall' },
    { event: 'Debate (CrossFire)', venue: 'Edge Computing Hall' },
    { event: 'Shark Tank', venue: 'MCA Lab 2' },
    { event: 'Brandstorm', venue: 'MCA Lab 3' },
  ],
};

export const eventsData = [
  // 1. INNOVAVERSE
  {
    id: 1,
    slug: 'paperx',
    brandName: 'PaperX',
    name: 'Paper Presentation',
    subtitle: 'Paper Presentation',
    dimensionId: 'innovaverse',
    dimensionDisplayName: 'Innovaverse',
    eventType: 'Technical',
    teamSize: '2–4',
    format: '2–4 members',
    formatTags: ['Group'],
    duration: 'Online abstract shortlisting; 8 min talk + 2 min Q&A per team',
    mode: 'Offline',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:15 AM',
        end: '3:00 PM',
        startHour: 10.25,
        endHour: 15,
        label: 'Paper Presentation',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Paper Presentation',
        timeRange: '10:15 AM – 3:00 PM',
        items: [
          { time: '10:15 – 10:30 AM', activity: 'Participant Reporting and Presentation Setup' },
          { time: '10:30 AM – 12:15 PM', activity: 'First Presentation Session' },
          { time: '12:15 – 1:00 PM', activity: 'Continued Presentations' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:25 PM', activity: 'Second Presentation Session' },
          { time: '2:25 – 2:45 PM', activity: "Judges' Questions and Evaluation" },
          { time: '2:45 – 2:55 PM', activity: 'Score Compilation and Finalisation' },
          { time: '2:55 – 3:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Round 1 is online. Teams must submit an abstract of 250–300 words by the announced deadline. The judges will shortlist the best abstracts and inform the shortlisted teams. Only shortlisted teams present on the event day.',
      'The paper must be original and must not have been published or presented elsewhere. The suggested limit for plagiarism similarity is 20%.',
      'The presentation may have at most 10 slides, in PPT or PDF format, and must be submitted at the venue. Papers should follow the IEEE format, and the domains (such as AI and ML, cybersecurity, IoT, cloud, data science) will be announced.',
      'All members must be present. One or more members may present.',
      'Time limits are strict. A bell will ring at 8 minutes, and the presentation will be stopped at 9 minutes.',
      'AI-generated content must be declared and cannot form the core of the paper.',
    ],
    judging: 'Novelty 25, technical depth 25, presentation 20, relevance and impact 15, Q&A 15.',
    tieBreaker: 'Higher novelty score, then higher Q&A score.',
    shortDescription:
      'Present original research papers across AI, cybersecurity, IoT, cloud, and data science before the judging panel.',
    overview:
      'Team size: 2–4 members. Duration: 8 minutes presentation + 2 minutes Q&A per team. About 25 teams shortlisted from the online submissions will present, so the event takes up to 4.5 hours.',
    venue: 'MCA Lab 1',
    registrationUrl: DIMENSION_FORMS.innovaverse,
  },
  {
    id: 2,
    slug: 'sprint6',
    brandName: 'Sprint6',
    name: '4-Hour Hackathon',
    subtitle: '4-Hour Hackathon',
    dimensionId: 'innovaverse',
    dimensionDisplayName: 'Innovaverse',
    eventType: 'Technical',
    teamSize: '3–5',
    format: '3–5 members',
    formatTags: ['Group'],
    duration: '4 hours, plus demos and judging on Day 2',
    mode: 'Offline',
    stage: 'Offstage',
    days: [1, 2],
    sessions: [
      {
        day: 1,
        start: '10:00 AM',
        end: '3:00 PM',
        startHour: 10,
        endHour: 15,
        label: '4-Hour Hackathon (Development & Submission)',
      },
      {
        day: 2,
        start: '9:30 AM',
        end: '11:30 AM',
        startHour: 9.5,
        endHour: 11.5,
        label: 'Hackathon Demos & Judging',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Day 1 – Problem Development and Project Submission',
        timeRange: '10:00 AM – 3:00 PM',
        items: [
          { time: '10:00 – 10:15 AM', activity: 'Problem Statement Explanation, Rules and Instructions' },
          { time: '10:15 AM – 12:00 PM', activity: 'Team Discussion, Planning and Initial Development' },
          { time: '12:00 – 12:15 PM', activity: 'Progress Review' },
          { time: '12:15 – 1:00 PM', activity: 'Continued Development and Implementation' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:30 PM', activity: 'Final Development, Testing and Debugging' },
          { time: '2:30 – 2:45 PM', activity: 'Final Project Submission' },
          { time: '2:45 – 3:00 PM', activity: 'Submission Verification' },
        ],
      },
      {
        day: 2,
        sessionTitle: 'Day 2 – Project Demonstration and Judging',
        timeRange: '9:30 AM – 11:30 AM',
        items: [
          { time: '9:30 – 9:40 AM', activity: 'Team Reporting and Demo Setup' },
          { time: '9:40 – 10:40 AM', activity: 'Project Demonstrations' },
          { time: '10:40 – 11:10 AM', activity: "Judges' Questions and Technical Evaluation" },
          { time: '11:10 – 11:20 AM', activity: 'Final Score Verification' },
          { time: '11:20 – 11:30 AM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Problem statements and domains will be announced at the start. Teams must not begin coding before the start signal. Pre-written code for the solution is not allowed.',
      "Teams must work in a public GitHub repository created after the start. The commit history will be checked, and mentors will review progress.",
      "Open-source libraries, public APIs and AI coding assistants may be used and must be declared in the repository. The core logic must be the team's own work. Hardware components must be declared at registration.",
      "Teams must stay in the hackathon venue throughout. Leaving the campus is not permitted. Teams may take short breaks with the coordinator's permission.",
      'Faculty coordinators and volunteers will be present throughout the event. Teams must submit the permission letter from their institution at registration. The repository link must be submitted during the Day 1 submission window (2:30 PM – 2:45 PM), and commits after the submission deadline are ignored.',
      'Participants must carry their own laptops, extension boards and equipment.',
      'The final demo is 5 minutes plus 3 minutes of Q&A. The prototype must be shown working. Slides alone are not accepted.',
    ],
    judging:
      'Innovation 25, technical implementation 25, working prototype 20, feasibility and impact 15, presentation and defence 15.',
    tieBreaker: 'Higher prototype score.',
    shortDescription:
      'Build and ship a working prototype in a 4-hour Day 1 sprint, followed by live demos and judging on Day 2.',
    overview:
      'Team size: 3–5 members. Duration: 4 hours on Day 1 (10:00 AM to 3:00 PM including the 1:00–2:00 PM lunch break; final submission 2:30–2:45 PM), followed by demos and judging on Day 2 (9:30–11:30 AM).',
    venue: 'Nexus Hall',
    registrationUrl: DIMENSION_FORMS.innovaverse,
  },

  // 2. TECHNOVERSE
  {
    id: 3,
    slug: 'escape-room',
    brandName: 'Escape Room',
    name: 'Escape Room',
    subtitle: 'Escape Room',
    dimensionId: 'technoverse',
    dimensionDisplayName: 'Technoverse',
    eventType: 'Technical',
    teamSize: '3–4',
    format: '3–4 members',
    formatTags: ['Group'],
    duration: '30 min per team (40 min slot)',
    mode: 'Offline',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:30 AM',
        end: '2:30 PM',
        startHour: 10.5,
        endHour: 14.5,
        label: 'Escape Room (6 rolling 30-min slots)',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Escape Room (Six Rolling 30-Minute Slots)',
        timeRange: '10:30 AM – 2:30 PM',
        note: 'Each slot includes participant briefing, puzzle-solving and completion verification. Final rankings will be prepared using the scores from all six slots.',
        items: [
          { time: '10:30 – 11:00 AM', activity: 'Slot 1' },
          { time: '11:00 – 11:30 AM', activity: 'Slot 2' },
          { time: '11:30 AM – 12:00 PM', activity: 'Slot 3' },
          { time: '12:00 – 12:30 PM', activity: 'Slot 4' },
          { time: '12:30 – 1:00 PM', activity: 'Slot 5' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:30 PM', activity: 'Slot 6' },
        ],
      },
    ],
    rules: [
      'Slots will be allotted at the time of registration. Teams must report 15 minutes before the slot. Late teams lose playing time.',
      'All members must enter together and stay together in the room.',
      'Phones, smartwatches, notes and outside materials are not permitted inside the room unless the coordinators provide them.',
      'Teams may use up to 3 hints, and each hint adds a 3-minute penalty to the final time.',
      'Props, locks and equipment must not be forced, broken or removed. Any damage will lead to disqualification and recovery of the cost.',
      'Teams waiting for their slots must stay in the holding area and must not discuss the puzzles with other teams.',
      'Coordinators may stop a session at any time for safety reasons. The exit will remain openable at all times.',
    ],
    judging:
      'Ranking: shortest time to escape, then fewer hints used. Teams that do not escape are ranked by the number of puzzles solved.',
    tieBreaker: 'Fewer hints used; if still tied, number of puzzles solved.',
    shortDescription:
      'Solve interconnected puzzles and breach locked layers within a 30-minute rolling slot.',
    overview: 'Team size: 3–4 members. Duration: 30 minutes per team, with a 40-minute slot including reset.',
    venue: 'Cloud Computing Hall',
    registrationUrl: DIMENSION_FORMS.technoverse,
  },
  {
    id: 4,
    slug: 'capture-the-flag',
    brandName: 'Capture the Flag',
    name: 'Capture the Flag',
    subtitle: 'Capture the Flag (CTF)',
    dimensionId: 'technoverse',
    dimensionDisplayName: 'Technoverse',
    eventType: 'Technical',
    teamSize: '2–4',
    format: '2–4 members',
    formatTags: ['Group'],
    duration: '4 hours',
    mode: 'Online (controlled platform)',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:30 AM',
        end: '2:30 PM',
        startHour: 10.5,
        endHour: 14.5,
        label: 'Capture the Flag',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Capture the Flag',
        timeRange: '10:30 AM – 2:30 PM',
        items: [
          { time: '10:30 – 10:45 AM', activity: 'Login, Platform Setup and Rules Explanation' },
          { time: '10:45 AM – 12:00 PM', activity: 'Preliminary Cybersecurity Challenges' },
          { time: '12:00 – 1:00 PM', activity: 'Intermediate-Level Challenges' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:15 PM', activity: 'Advanced-Level Challenges' },
          { time: '2:15 – 2:25 PM', activity: 'Final Score Verification' },
          { time: '2:25 – 2:30 PM', activity: 'Final Rankings and Result Announcement' },
        ],
      },
    ],
    rules: [
      'Participants must play from the designated lab or hall on the controlled platform. Team accounts and credentials will be issued at registration.',
      'Challenges will cover areas such as web, cryptography, forensics, reverse engineering and miscellaneous, and are run in an isolated sandbox. Only authorised, in-scope targets may be attacked.',
      'Attacking the platform, the scoring server, other teams, or the university network is prohibited and will lead to immediate disqualification. Denial of service, brute-forcing the platform and automated scanning outside the challenge scope are not allowed.',
      'Sharing flags, hints or solutions between teams is prohibited. Each team may use its own laptop, with tools from the approved list announced before the event.',
      'Scoring will be dynamic.',
      'The top three teams must submit short write-ups within 24 hours of the end of the event.',
    ],
    judging: 'Dynamic scoring based on solved cybersecurity challenges.',
    tieBreaker: 'The team that scored its last flag earliest.',
    shortDescription:
      'Compete across web, cryptography, forensics, reverse engineering, and sandboxed security challenges.',
    overview: "Team size: 2–4 members. Duration: 4 hours on the organisers' controlled online platform.",
    venue: 'MCA Lab 3',
    registrationUrl: DIMENSION_FORMS.technoverse,
  },

  // 3. MIND & COGNIVERSE
  {
    id: 5,
    slug: 'brainbyte',
    brandName: 'BrainByte',
    name: 'Quiz',
    subtitle: 'Quiz',
    dimensionId: 'cogniverse',
    dimensionDisplayName: 'Mind & Cogniverse',
    eventType: 'Intellectual',
    teamSize: 'Individual or pair (2)',
    format: 'Individual or pair (2)',
    formatTags: ['Individual', 'Group'],
    duration: 'Prelims 30 min, finals 60 min',
    mode: 'Offline',
    stage: 'Onstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:30 AM',
        end: '1:00 PM',
        startHour: 10.5,
        endHour: 13,
        label: 'Quiz',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Quiz',
        timeRange: '10:30 AM – 1:00 PM',
        items: [
          { time: '10:30 – 10:40 AM', activity: 'Participant Reporting and Rules Explanation' },
          { time: '10:40 – 11:15 AM', activity: 'Preliminary Round' },
          { time: '11:15 – 11:25 AM', activity: 'Answer Verification and Shortlisting' },
          { time: '11:25 AM – 12:15 PM', activity: 'Main Quiz Rounds' },
          { time: '12:15 – 12:45 PM', activity: 'Rapid-Fire and Buzzer Round' },
          { time: '12:45 – 1:00 PM', activity: 'Final Score Verification and Result Announcement' },
        ],
      },
    ],
    rules: [
      'Participants register either as an individual or as a pair. Individuals may be paired at the registration desk with their consent. A registration cannot be changed once the quiz begins.',
      'Prelims are a written or online round of 30 questions. The top 6 entries qualify for the finals.',
      'Finals may have multiple rounds such as audio-visual, buzzer and rapid-fire.',
      'Phones, smartwatches and notes are not permitted. Any attempt to cheat leads to disqualification.',
      'Negative marking, if any, will be announced before the round starts.',
      "The quizmaster's decision is final.",
    ],
    judging:
      "30-question preliminary round (top 6 qualify) followed by audio-visual, buzzer and rapid-fire finals. The quizmaster's decision is final.",
    tieBreaker: 'A sudden-death question.',
    shortDescription:
      'Compete through 30-question prelims and multi-round audio-visual, buzzer, and rapid-fire finals.',
    overview: 'Team size: individual or pair (2). Duration: prelims 30 minutes, finals about 60 minutes.',
    venue: 'Skill Development Hall',
    registrationUrl: DIMENSION_FORMS.cogniverse,
  },
  {
    id: 6,
    slug: 'crossfire',
    brandName: 'CrossFire',
    name: 'Debate',
    subtitle: 'Debate',
    dimensionId: 'cogniverse',
    dimensionDisplayName: 'Mind & Cogniverse',
    eventType: 'Intellectual',
    teamSize: 'Pair (2); team variant of 3 if required',
    format: 'Pair (2); team variant of 3 if required',
    formatTags: ['Group'],
    duration: '20 min per debate, final 30 min',
    mode: 'Offline',
    stage: 'Onstage',
    days: [2],
    sessions: [
      {
        day: 2,
        start: '9:00 AM',
        end: '12:00 PM',
        startHour: 9,
        endHour: 12,
        label: 'Debate',
      },
    ],
    schedule: [
      {
        day: 2,
        sessionTitle: 'Debate',
        timeRange: '9:00 AM – 12:00 PM',
        items: [
          { time: '9:00 – 9:15 AM', activity: 'Participant Reporting and Topic Announcement' },
          { time: '9:15 – 9:30 AM', activity: 'Preparation Time' },
          { time: '9:30 – 10:30 AM', activity: 'Preliminary Debate Round' },
          { time: '10:30 – 10:45 AM', activity: 'Shortlisting and Break' },
          { time: '10:45 – 11:30 AM', activity: 'Final Debate Round' },
          { time: '11:30 – 11:50 AM', activity: "Judges' Evaluation" },
          { time: '11:50 AM – 12:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Motions will be published 7 days before the event. Sides (for or against) will be decided by draw at the venue.',
      'The language of the debate is English.',
      'Each speaker has 4 minutes for the constructive argument and each team has 2 minutes for the rebuttal. A one-minute warning will be given.',
      'Printed notes are allowed. Phones and other devices are not allowed during the debate.',
      'Personal attacks, abusive language and disrespect to opponents or judges lead to penalty points or disqualification.',
    ],
    judging: 'Content and logic 40, rebuttal 25, delivery 20, teamwork 15.',
    tieBreaker: 'Higher rebuttal score.',
    shortDescription:
      'Command the podium with structured constructive arguments, sharp rebuttals, and poised English delivery.',
    overview: 'Team size: pair (2); team variant of 3 if required. Duration: 20 minutes per debate, final about 30 minutes.',
    venue: 'Edge Computing Hall',
    registrationUrl: DIMENSION_FORMS.cogniverse,
  },

  // 4. CREATIVERSE
  {
    id: 7,
    slug: 'pixelforge',
    brandName: 'PixelForge',
    name: 'UI Design',
    subtitle: 'UI Design',
    dimensionId: 'creativerse',
    dimensionDisplayName: 'Creativerse',
    eventType: 'Creative',
    teamSize: 'Individual',
    format: 'Individual',
    formatTags: ['Individual'],
    duration: '3 hours',
    mode: 'Offline',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:30 AM',
        end: '2:30 PM',
        startHour: 10.5,
        endHour: 14.5,
        label: 'UI Design',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'UI Design',
        timeRange: '10:30 AM – 2:30 PM',
        items: [
          { time: '10:30 – 10:45 AM', activity: 'Design Brief, Theme and Instructions' },
          { time: '10:45 – 11:30 AM', activity: 'Wireframe Creation and Layout Planning' },
          { time: '11:30 AM – 12:45 PM', activity: 'UI Design Development' },
          { time: '12:45 – 1:00 PM', activity: 'Final Design Submission' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:20 PM', activity: "Judges' Evaluation and Design Review" },
          { time: '2:20 – 2:30 PM', activity: 'Score Finalisation and Result Announcement' },
        ],
      },
    ],
    rules: [
      'The brief will be shared at the start. Participants must design on the approved tool, Figma (free version), using their own accounts.',
      'Participants must design from scratch. Pre-made templates, UI kits and AI design generators are not permitted. Royalty-free icons and fonts may be used and must be credited.',
      'Deliverables are at least 3 connected screens and a clickable prototype. Participants must submit the link and a PDF export before time ends. Edits after the deadline are ignored.',
      'Participants present their designs for 2 minutes each to the judges.',
    ],
    judging: 'Usability 30, visual design 25, creativity 20, consistency 15, adherence to brief 10.',
    tieBreaker: 'Usability score.',
    shortDescription:
      'Design a 3+ screen clickable Figma prototype from scratch based on the on-spot design brief.',
    overview: 'Team size: individual. Duration: 3 hours, followed by evaluation and judging.',
    venue: 'MCA Lab 2',
    registrationUrl: DIMENSION_FORMS.creativerse,
  },
  {
    id: 8,
    slug: 'scrollstopper',
    brandName: 'Scrollstopper',
    name: 'Reel Creation',
    subtitle: 'Reel Creation',
    dimensionId: 'creativerse',
    dimensionDisplayName: 'Creativerse',
    eventType: 'Creative',
    teamSize: '2–4',
    format: '2–4 members',
    formatTags: ['Group'],
    duration: 'Reel of 30–60 sec; online shortlisting, then screening about 60 min',
    mode: 'Hybrid',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '2:00 PM',
        end: '3:00 PM',
        startHour: 14,
        endHour: 15,
        label: 'Reel Creation Screening',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Reel Creation Screening',
        timeRange: '2:00 PM – 3:00 PM',
        note: 'This session is exclusively for screening the shortlisted reels submitted by participants.',
        items: [
          { time: '2:00 – 2:05 PM', activity: 'Shortlisted Reel Verification and Screening Setup' },
          { time: '2:05 – 2:35 PM', activity: 'Reel Screening' },
          { time: '2:35 – 2:50 PM', activity: "Judges' Evaluation" },
          { time: '2:50 – 2:55 PM', activity: 'Score Finalisation' },
          { time: '2:55 – 3:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'The reel must be based on the symposium theme.',
      'Reels must be vertical (9:16) / horizontal (16:9), at 1080 × 1920, in MP4 format and under 100 MB. Teams must submit the drive link through the registration form before the deadline. The judges will shortlist the best reels (about 10) from the online submissions and inform the shortlisted teams. Only shortlisted teams attend the offline screening.',
      'All footage must be shot by the team.',
      'Content must not be obscene, offensive or political. Reels with watermarks of other apps are not accepted.',
      'At least one member of each shortlisted team must be present at the offline screening. Shortlisted teams that are absent will be disqualified.',
    ],
    judging:
      'Creativity 30, theme 20, editing and cinematography 25, storytelling 15, audio-visual quality 10.',
    tieBreaker: 'Higher creativity score.',
    shortDescription:
      'Create an original 30–60 second theme reel with online shortlisting and Day 1 offline screening.',
    overview:
      'Team size: 2–4 members. Duration: reel of 30–60 seconds, and about 60 minutes for the offline screening of shortlisted reels. Mode is hybrid: online submission, offline screening.',
    venue: 'Edge Computing Hall',
    registrationUrl: DIMENSION_FORMS.creativerse,
  },
  {
    id: 9,
    slug: 'cinecraft',
    brandName: 'CineCraft',
    name: 'Short Film',
    subtitle: 'Short Film',
    dimensionId: 'creativerse',
    dimensionDisplayName: 'Creativerse',
    eventType: 'Creative',
    teamSize: '3–6',
    format: '3–6 members',
    formatTags: ['Group'],
    duration: 'Film of 5–8 min; online shortlisting, then screening about 2 hours',
    mode: 'Hybrid',
    stage: 'Offstage',
    days: [2],
    sessions: [
      {
        day: 2,
        start: '9:30 AM',
        end: '11:30 AM',
        startHour: 9.5,
        endHour: 11.5,
        label: 'Short Film Screening',
      },
    ],
    schedule: [
      {
        day: 2,
        sessionTitle: 'Short Film Screening',
        timeRange: '9:30 AM – 11:30 AM',
        note: 'This session is for screening shortlisted films submitted by participants.',
        items: [
          { time: '9:30 – 9:40 AM', activity: 'Participant Reporting and Screening Setup' },
          { time: '9:40 – 10:50 AM', activity: 'Shortlisted Film Screening' },
          { time: '10:50 – 11:15 AM', activity: "Judges' Evaluation and Feedback" },
          { time: '11:15 – 11:25 AM', activity: 'Score Finalisation' },
          { time: '11:25 – 11:30 AM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'The film must be based on the symposium theme and must be shot after deadline. Films that have already been screened or published elsewhere are not eligible.',
      'The film may be in any language with English subtitles. Credits are mandatory.',
      'Teams must submit the film in MP4 (1080p, under 500 MB) along with a 150-word synopsis by deadline. The judges will shortlist the best films (about 8–10) from the online submissions and inform the shortlisted teams. Only shortlisted teams attend the offline screening.',
      'Music and visuals must be original or royalty-free. Content with nudity, graphic violence, hate or political messages is not allowed.',
      'At least two members of each shortlisted team must be present at the offline screening for a short Q&A.',
    ],
    judging:
      'Story and screenplay 25, direction 20, cinematography and editing 20, sound 15, theme 10, overall impact 10.',
    tieBreaker: 'Higher story score.',
    shortDescription:
      'Direct a 5–8 minute original short film with English subtitles for online shortlisting and Day 2 screening.',
    overview:
      'Team size: 3–6 members. Duration: film of 5–8 minutes including credits, and about 2 hours for the offline screening of shortlisted films. Mode is hybrid: online submission, offline screening.',
    venue: 'MCA Lab 2',
    registrationUrl: DIMENSION_FORMS.creativerse,
  },

  // 5. GAMEVERSE
  {
    id: 10,
    slug: 'trace-route',
    brandName: 'Trace Route',
    name: 'Treasure Hunt',
    subtitle: 'Treasure Hunt',
    dimensionId: 'gameverse',
    dimensionDisplayName: 'Gameverse',
    eventType: 'Gaming',
    teamSize: '3–4',
    format: '3–4 members',
    formatTags: ['Group'],
    duration: '2 hours',
    mode: 'Offline',
    stage: 'Offstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '11:00 AM',
        end: '1:00 PM',
        startHour: 11,
        endHour: 13,
        label: 'Treasure Hunt',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Treasure Hunt',
        timeRange: '11:00 AM – 1:00 PM',
        items: [
          { time: '11:00 – 11:10 AM', activity: 'Team Reporting and Rules Explanation' },
          { time: '11:10 – 11:40 AM', activity: 'First Clue and Hunt Begins' },
          { time: '11:40 AM – 12:15 PM', activity: 'Intermediate Clues and Checkpoints' },
          { time: '12:15 – 12:40 PM', activity: 'Final Clue and Treasure Challenge' },
          { time: '12:40 – 12:55 PM', activity: 'Verification and Score Calculation' },
          { time: '12:55 – 1:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Teams will receive the first clue at the start. Each checkpoint will be verified by a volunteer.',
      'Teams may move only within the approved campus areas marked on the map.',
      'All members must stay together.',
      'Each team may use one phone only to scan QR codes and for emergencies. Internet search for answers is not permitted.',
      'Clues and checkpoint materials must not be removed, damaged or hidden. Teams must not follow or share clues with other teams.',
    ],
    judging:
      'Ranking: the team that completes all checkpoints in the shortest time wins. Otherwise, the team with the most checkpoints cleared.',
    tieBreaker: 'Most checkpoints cleared in the shortest completion time.',
    shortDescription:
      'Navigate approved campus checkpoints, scan QR clues, and clear the final treasure challenge fastest.',
    overview: 'Team size: 3–4 members. Duration: 2 hours (90 minutes of hunt and 30 minutes for tally).',
    venue: 'Edge Computing Hall',
    registrationUrl: DIMENSION_FORMS.gameverse,
  },
  {
    id: 11,
    slug: 'road-to-booyah',
    brandName: 'Road to Booyah',
    name: 'Free Fire',
    subtitle: 'Free Fire',
    dimensionId: 'gameverse',
    dimensionDisplayName: 'Gameverse',
    eventType: 'Gaming',
    teamSize: '4 + 1 substitute',
    format: '4 players + 1 substitute',
    formatTags: ['Group'],
    duration: 'Qualifiers about 3 hours, finals 2 hours',
    mode: 'Online or offline venue',
    stage: 'Offstage',
    days: [1, 2],
    sessions: [
      {
        day: 1,
        start: '10:30 AM',
        end: '2:30 PM',
        startHour: 10.5,
        endHour: 14.5,
        label: 'Free Fire Qualifiers',
      },
      {
        day: 2,
        start: '9:30 AM',
        end: '11:30 AM',
        startHour: 9.5,
        endHour: 11.5,
        label: 'Free Fire Finals',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Day 1 – Free Fire Qualifiers',
        timeRange: '10:30 AM – 2:30 PM',
        items: [
          { time: '10:30 – 10:45 AM', activity: 'Participant Reporting and Lobby Setup' },
          { time: '10:45 – 11:00 AM', activity: 'Rules and Match Instructions' },
          { time: '11:00 – 11:45 AM', activity: 'First Qualifying Matches' },
          { time: '11:45 AM – 12:30 PM', activity: 'Second Qualifying Matches' },
          { time: '12:30 – 1:00 PM', activity: 'Preliminary Score Calculation and Shortlisting' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:15 PM', activity: 'Final Qualifier Verification' },
          { time: '2:15 – 2:30 PM', activity: 'Finalist Announcement' },
        ],
      },
      {
        day: 2,
        sessionTitle: 'Day 2 – Free Fire Finals',
        timeRange: '9:30 AM – 11:30 AM',
        items: [
          { time: '9:30 – 9:40 AM', activity: 'Finalist Reporting and Lobby Setup' },
          { time: '9:40 – 9:50 AM', activity: 'Rules and Final Match Instructions' },
          { time: '9:50 – 10:30 AM', activity: 'Final Match – Round 1' },
          { time: '10:30 – 11:00 AM', activity: 'Final Match – Round 2' },
          { time: '11:00 – 11:15 AM', activity: 'Tie-breaker / Final Score Calculation' },
          { time: '11:15 – 11:30 AM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Players must use their own mobile devices. Emulators, hacks, scripts and any third-party tools are prohibited.',
      "Each player's in-game name and UID must match the registration. A substitute may replace a player only before a match begins.",
      'Room codes will be shared before each match. Teams must join on time.',
      'Scoring is by placement and kills as per the points table announced before the event.',
      'Teaming with other squads, ghosting, stream-sniping and abusive chat will lead to disqualification.',
      'Matches will not be replayed for disconnection or device issues. They are replayed only for server problems.',
      'Power banks are allowed. Wi-Fi will be provided at the offline venue.',
    ],
    judging: 'Placement and kills as per the points table announced before the event.',
    tieBreaker: 'Higher number of wins, then more kills.',
    shortDescription:
      'Squad battleground featuring Day 1 qualifiers and Day 2 finals scored by placement and kills.',
    overview:
      'Team size: 4 players + 1 substitute. Duration: qualifiers about 3 hours, finals about 2 hours. Mode is online tournament or offline venue.',
    venue: 'Nexus Hall',
    registrationUrl: DIMENSION_FORMS.gameverse,
  },

  // 6. FUSIONVERSE
  {
    id: 12,
    slug: 'alterego',
    brandName: 'AlterEgo',
    name: 'Cosplay',
    subtitle: 'Cosplay',
    dimensionId: 'fusionverse',
    dimensionDisplayName: 'Fusionverse',
    eventType: 'Cultural',
    teamSize: 'Individual or group of up to 5',
    format: 'Individual or group of up to 5',
    formatTags: ['Individual', 'Group'],
    duration: '3 min per entry (about 2 hours total)',
    mode: 'Offline',
    stage: 'Onstage',
    days: [1],
    sessions: [
      {
        day: 1,
        start: '10:00 AM',
        end: '2:30 PM',
        startHour: 10,
        endHour: 14.5,
        label: 'Cosplay',
      },
    ],
    schedule: [
      {
        day: 1,
        sessionTitle: 'Cosplay',
        timeRange: '10:00 AM – 2:30 PM',
        items: [
          { time: '10:00 – 10:30 AM', activity: 'Participant Reporting and Costume Preparation' },
          { time: '10:30 – 11:30 AM', activity: 'Character Introduction and Stage Walk' },
          { time: '11:30 AM – 12:30 PM', activity: 'Character Performance Round' },
          { time: '12:30 – 1:00 PM', activity: 'Special Performance and Interaction' },
          { time: '1:00 – 2:00 PM', activity: 'LUNCH BREAK', isLunch: true },
          { time: '2:00 – 2:20 PM', activity: "Judges' Evaluation" },
          { time: '2:20 – 2:30 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Costumes may be inspired by characters from films, series, anime, games, mythology or original characters. Costumes should be self-made or owned by the participant.',
      'Costumes and props must be decent and must follow the dress norms of the university. Revealing costumes are not permitted.',
      'Weapons, sharp objects, fire, liquids, glitter, confetti and powders are not allowed on stage. Props must be light and non-hazardous and will be checked before the event.',
      'Music tracks of up to 3 minutes must be submitted in MP3 format by the announced deadline.',
      'Depictions must not mock or offend any person, community, religion or political group.',
      'Participants must report 20 minutes before the event for costume checking. A changing area will be provided.',
    ],
    judging:
      'Costume accuracy and craftsmanship 35, character portrayal and performance 30, creativity 15, stage presence 10, audience impact 10.',
    tieBreaker: 'Higher portrayal score.',
    shortDescription:
      'Showcase costume craftsmanship, character portrayal, and live stage walk as an individual or group of up to 5.',
    overview:
      'Team size: Individual or group of up to 5. Duration: up to 3 minutes per entry, including the walk and performance, plus 2 minutes for set-up. The event takes about 2 hours.',
    venue: 'Remibai Hall - 2',
    registrationUrl: DIMENSION_FORMS.fusionverse,
  },
  {
    id: 13,
    slug: 'adventure',
    brandName: 'AdVenture',
    name: 'Adzap',
    subtitle: 'Adzap',
    dimensionId: 'fusionverse',
    dimensionDisplayName: 'Fusionverse',
    eventType: 'Cultural',
    teamSize: '3–5',
    format: '3–5 members',
    formatTags: ['Group'],
    duration: '10 min prep + 3 min act per team',
    mode: 'Offline',
    stage: 'Onstage',
    days: [2],
    sessions: [
      {
        day: 2,
        start: '11:00 AM',
        end: '1:00 PM',
        startHour: 11,
        endHour: 13,
        label: 'Adzap',
      },
    ],
    schedule: [
      {
        day: 2,
        sessionTitle: 'Adzap',
        timeRange: '11:00 AM – 1:00 PM',
        items: [
          { time: '11:00 – 11:10 AM', activity: 'Team Reporting and Rules Explanation' },
          { time: '11:10 – 11:20 AM', activity: 'Surprise Product Reveal' },
          { time: '11:20 – 11:50 AM', activity: 'Advertisement Preparation' },
          { time: '11:50 AM – 12:30 PM', activity: 'Live Advertisement Performances' },
          { time: '12:30 – 12:50 PM', activity: "Judges' Evaluation" },
          { time: '12:50 – 1:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'The surprise product will be revealed by draw at the start of the preparation time. Teams will be kept in the preparation room without phones.',
      'Teams may use only the materials provided by the organisers and up to two simple personal items.',
      'All members must appear on stage. The ad should include a tagline.',
      'The ad may be in English, Tamil, Hindi or a mix of languages. Content must not defame any real brand or person.',
    ],
    judging:
      'Creativity 30, persuasiveness and product message 25, humour and entertainment 20, teamwork 15, stage presence and timing 10.',
    tieBreaker: 'Higher creativity score.',
    shortDescription:
      'Improvise high-energy live advertisements and punchy taglines for surprise products drawn on the spot.',
    overview:
      'Team size: 3–5 members. Duration: 10 minutes of preparation + 3 minutes performance per team (maximum 4 minutes). The event takes about 2 hours.',
    venue: 'Remibai Hall - 2',
    registrationUrl: DIMENSION_FORMS.fusionverse,
  },

  // 7. BRANDVERSE
  {
    id: 14,
    slug: 'shark-tank',
    brandName: 'Shark Tank',
    name: 'Shark Tank',
    subtitle: 'Shark Tank',
    dimensionId: 'brandverse',
    dimensionDisplayName: 'Brandverse',
    eventType: 'Management',
    teamSize: '2–4',
    format: '2–4 members',
    formatTags: ['Group'],
    duration: '5 min pitch + 5 min Q&A per team',
    mode: 'Offline',
    stage: 'Offstage',
    days: [2],
    sessions: [
      {
        day: 2,
        start: '9:00 AM',
        end: '12:00 PM',
        startHour: 9,
        endHour: 12,
        label: 'Shark Tank',
      },
    ],
    schedule: [
      {
        day: 2,
        sessionTitle: 'Shark Tank',
        timeRange: '9:00 AM – 12:00 PM',
        items: [
          { time: '9:00 – 9:15 AM', activity: 'Team Reporting and Instructions' },
          { time: '9:15 – 9:30 AM', activity: 'Pitch Preparation' },
          { time: '9:30 – 11:00 AM', activity: 'Business Idea Presentations' },
          { time: '11:00 – 11:30 AM', activity: "Judges' Questions and Interaction" },
          { time: '11:30 – 11:50 AM', activity: 'Evaluation and Scoring' },
          { time: '11:50 AM – 12:00 PM', activity: 'Result Announcement' },
        ],
      },
    ],
    rules: [
      'Teams must submit a one-page summary of the business idea by the announced deadline.',
      'The idea must be original and legal. Only one idea per team is allowed.',
      'The pitch may have at most 8 slides. It must cover the problem, the solution, the market, the revenue model and the investment ask (amount and equity offered). A prototype or demo is optional.',
      'The panel of mock investors will question the team. No real funding is involved.',
      'All members must be present. Ideas that have already received funding are not eligible.',
    ],
    judging: 'Idea viability 25, market understanding 20, financial plan 20, pitch delivery 20, Q&A 15.',
    tieBreaker: 'Higher Q&A score.',
    shortDescription:
      'Pitch original business models, financial asks, and market strategies before the mock investor panel.',
    overview: 'Team size: 2–4 members. Duration: 5 minutes pitch + 5 minutes Q&A per team.',
    venue: 'MCA Lab 2',
    registrationUrl: DIMENSION_FORMS.brandverse,
  },
  {
    id: 15,
    slug: 'brandstorm',
    brandName: 'Brandstorm',
    name: 'Brandstorm',
    subtitle: 'Brandstorm',
    dimensionId: 'brandverse',
    dimensionDisplayName: 'Brandverse',
    eventType: 'Management',
    teamSize: '2–4',
    format: '2–4 members',
    formatTags: ['Group'],
    duration: '90 min prep + 5 min pitch + 2 min Q&A',
    mode: 'Offline',
    stage: 'Offstage',
    days: [2],
    sessions: [
      {
        day: 2,
        start: '9:00 AM',
        end: '12:30 PM',
        startHour: 9,
        endHour: 12.5,
        label: 'Brandstorm',
      },
    ],
    schedule: [
      {
        day: 2,
        sessionTitle: 'Brandstorm',
        timeRange: '9:00 AM – 12:30 PM',
        items: [
          { time: '9:00 – 9:15 AM', activity: 'Brand Brief and Challenge Reveal' },
          { time: '9:15 – 10:15 AM', activity: 'Brand Strategy and Concept Development' },
          { time: '10:15 – 11:00 AM', activity: 'Campaign and Brand Identity Creation' },
          { time: '11:00 – 11:45 AM', activity: 'Team Presentations' },
          { time: '11:45 AM – 12:15 PM', activity: "Judges' Evaluation" },
          { time: '12:15 – 12:30 PM', activity: 'Final Result Announcement' },
        ],
      },
    ],
    rules: [
      'The brief for a product or service will be given at the start of the preparation time.',
      'Deliverables are a brand name, logo and tagline, target audience, a campaign plan with channels, timeline and budget, and at least one sample creative. Teams present them in PPT or poster format.',
      'Teams may use Canva, Figma or PowerPoint. Brand assets prepared before the event are not allowed. Internet may be used for research and royalty-free images. AI tools may be used for research only, and logos and creatives must be made by the team.',
      'All members must be present for the pitch.',
    ],
    judging: 'Brand identity 25, campaign strategy 25, creativity 20, feasibility 15, presentation 15.',
    tieBreaker: 'Higher strategy score.',
    shortDescription:
      'Build a complete brand identity, campaign plan, and sample creative in a 90-minute sprint.',
    overview: 'Team size: 2–4 members. Duration: 90 minutes preparation + 5 minutes pitch + 2 minutes Q&A.',
    venue: 'MCA Lab 3',
    registrationUrl: DIMENSION_FORMS.brandverse,
  },
];

export const getEventsByDimension = (dimensionId) =>
  eventsData.filter((ev) => ev.dimensionId === dimensionId);

export const getEventBySlug = (slug) =>
  eventsData.find((ev) => ev.slug === slug);

export const getEventsByDay = (day) =>
  eventsData.filter((ev) => ev.days.includes(day));

export const eventFilterOptions = {
  days: ['All', 'Day 1', 'Day 2'],
  formats: ['All', 'Individual', 'Group'],
  stages: ['All', 'Onstage', 'Offstage'],
  modes: ['All', 'Offline', 'Online', 'Hybrid'],
};

export function formatEventDaysLabel(days) {
  if (!Array.isArray(days) || days.length === 0) return '';
  if (days.length === 2) return 'Day 1 & Day 2';
  return days[0] === 1 ? 'Day 1' : 'Day 2';
}

export function formatEventTimeSummary(sessions) {
  if (!Array.isArray(sessions) || sessions.length === 0) return '';
  if (sessions.length === 1) {
    return `${sessions[0].start} – ${sessions[0].end}`;
  }
  return sessions.map((s) => `Day ${s.day}: ${s.start} – ${s.end}`).join(' · ');
}
