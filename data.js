// ===== Mock Student Data =====
const studentData = {
  name: "Arjun Sharma",
  class: "10th Grade - Section A",
  rollNo: "CS-2024-042",
  school: "Cambridge International Academy",
  parentName: "Rajesh Sharma",
  avatar: "AS",

  // Subject-wise marks (3 terms)
  subjects: [
    { name: "Mathematics",  icon: "fa-calculator",  color: "#2563eb", marks: [85, 88, 92], maxMarks: 100 },
    { name: "Science",      icon: "fa-flask",        color: "#10b981", marks: [78, 82, 80], maxMarks: 100 },
    { name: "English",      icon: "fa-book",         color: "#8b5cf6", marks: [90, 87, 93], maxMarks: 100 },
    { name: "Social Studies",icon: "fa-globe",       color: "#f59e0b", marks: [72, 75, 78], maxMarks: 100 },
    { name: "Hindi",        icon: "fa-language",     color: "#ec4899", marks: [88, 85, 90], maxMarks: 100 },
    { name: "Computer Sci", icon: "fa-laptop-code",  color: "#06b6d4", marks: [95, 92, 97], maxMarks: 100 }
  ],

  // Attendance data (monthly)
  attendance: {
    total: 220,
    present: 198,
    absent: 14,
    late: 8,
    monthly: [
      { month: "Apr", present: 22, total: 24 },
      { month: "May", present: 20, total: 22 },
      { month: "Jun", present: 18, total: 20 },
      { month: "Jul", present: 21, total: 23 },
      { month: "Aug", present: 23, total: 24 },
      { month: "Sep", present: 19, total: 21 },
      { month: "Oct", present: 22, total: 23 },
      { month: "Nov", present: 20, total: 22 },
      { month: "Dec", present: 17, total: 19 },
      { month: "Jan", present: 16, total: 22 }
    ]
  },

  // GPA by term
  gpa: [8.4, 8.6, 8.9],
  currentGPA: 8.9,
  rank: 5,
  totalStudents: 42
};

// ===== AI Insights (simulated) =====
function generateInsights(data) {
  const latestMarks = data.subjects.map(s => ({ name: s.name, mark: s.marks[2], trend: s.marks[2] - s.marks[0] }));
  latestMarks.sort((a, b) => b.mark - a.mark);

  const strengths = latestMarks.filter(s => s.mark >= 85);
  const weaknesses = latestMarks.filter(s => s.mark < 80);
  const improving = latestMarks.filter(s => s.trend > 3).sort((a, b) => b.trend - a.trend);
  const declining = latestMarks.filter(s => s.trend < -2).sort((a, b) => a.trend - b.trend);

  const attendanceRate = ((data.attendance.present / data.attendance.total) * 100).toFixed(1);

  return {
    strengths,
    weaknesses,
    improving,
    declining,
    attendanceRate,
    overallTrend: data.gpa[2] > data.gpa[0] ? "improving" : "declining",
    summaries: [
      `${data.name} shows strong performance in ${strengths.map(s => s.name).join(', ')} with scores consistently above 85%.`,
      weaknesses.length > 0
        ? `Areas needing attention include ${weaknesses.map(s => s.name).join(', ')}. Consider additional practice and tutoring.`
        : `All subjects are above the target threshold. Excellent overall performance!`,
      `Attendance rate is ${attendanceRate}% — ${parseFloat(attendanceRate) >= 90 ? 'meeting the school standard.' : 'below the 90% target. Improved attendance can positively impact grades.'}`,
      improving.length > 0
        ? `Notable improvement in ${improving.map(s => `${s.name} (+${s.trend}%)`).join(', ')} over the last three terms.`
        : `Performance has remained stable across all subjects.`,
      `Current GPA of ${data.currentGPA} places ${data.name} at rank ${data.rank} out of ${data.totalStudents} students.`
    ],
    confidenceScore: 87
  };
}

// ===== Notifications =====
const notifications = [
  { id: 1, type: "exam",         icon: "fa-file-alt",       title: "Term 3 Results Published",            text: "Mathematics, Science, and English results are now available.",  time: "2 hours ago",   unread: true },
  { id: 2, type: "attendance",   icon: "fa-calendar-check", title: "Attendance Alert",                     text: "Arjun was marked absent on April 10, 2026. Please confirm.",   time: "5 hours ago",   unread: true },
  { id: 3, type: "announcement", icon: "fa-bullhorn",       title: "Annual Day Preparations",              text: "Annual Day is scheduled for May 15. Participation forms due by April 20.", time: "1 day ago", unread: true },
  { id: 4, type: "event",        icon: "fa-calendar-star",  title: "Parent-Teacher Meeting",               text: "PTM scheduled for April 22, 2026 at 10:00 AM.",               time: "2 days ago",    unread: false },
  { id: 5, type: "exam",         icon: "fa-file-alt",       title: "Upcoming Unit Test",                   text: "Unit Test 4 starts April 28. Syllabus has been shared.",       time: "3 days ago",    unread: false },
  { id: 6, type: "attendance",   icon: "fa-calendar-check", title: "Monthly Attendance Report",             text: "March attendance: 91.3%. 2 days absent, 1 late arrival.",      time: "5 days ago",    unread: false },
  { id: 7, type: "announcement", icon: "fa-bullhorn",       title: "Summer Camp Registration Open",        text: "Science & Robotics summer camp — register before April 25.",   time: "1 week ago",    unread: false },
  { id: 8, type: "event",        icon: "fa-calendar-star",  title: "Sports Day",                           text: "Inter-house Sports Day on May 5. Practice sessions begin next week.", time: "1 week ago", unread: false },
  { id: 9, type: "exam",         icon: "fa-file-alt",       title: "Term 2 Report Card",                   text: "Term 2 report card is available for download.",                time: "2 weeks ago",   unread: false },
  { id: 10,type: "announcement", icon: "fa-bullhorn",       title: "New Library Books Available",           text: "50+ new titles added to the school library. Check catalog.",   time: "2 weeks ago",   unread: false }
];

// ===== Recommendations =====
const recommendations = {
  tips: [
    { icon: "fa-clock",          color: "#2563eb", title: "Consistent Study Schedule",    text: "Maintain 2-3 hours of focused study daily. Break sessions into 45-minute blocks with 10-minute rests for optimal retention." },
    { icon: "fa-brain",          color: "#8b5cf6", title: "Active Recall Practice",        text: "Instead of re-reading notes, test yourself regularly. Use flashcards and practice problems to strengthen memory." },
    { icon: "fa-chart-line",     color: "#10b981", title: "Track Weekly Progress",         text: "Set small weekly goals for each subject and review progress every Friday. Celebrate improvements no matter how small." },
    { icon: "fa-users",          color: "#f59e0b", title: "Study Group Sessions",          text: "Join or form a study group for Social Studies and Science. Explaining concepts to peers deepens understanding." },
    { icon: "fa-dumbbell",       color: "#ec4899", title: "Physical Activity Breaks",      text: "Include 30 minutes of physical activity daily. Exercise improves concentration, memory, and overall academic performance." },
    { icon: "fa-moon",           color: "#06b6d4", title: "Quality Sleep Routine",         text: "Aim for 8-9 hours of sleep. Avoid screens 1 hour before bed. Good sleep is crucial for memory consolidation." }
  ],
  focusAreas: [
    { subject: "Social Studies", score: 78, target: 85, priority: "high",   tip: "Focus on map-based questions and date memorization using mnemonics." },
    { subject: "Science",        score: 80, target: 88, priority: "medium", tip: "Practice numerical problems daily and review lab experiment concepts." },
    { subject: "Hindi",          score: 90, target: 95, priority: "low",    tip: "Read Hindi literature for 20 mins daily to improve comprehension scores." }
  ],
  weeklySchedule: [
    { day: "Monday",    morning: "Mathematics (1 hr)",     afternoon: "Science (1 hr)",         evening: "Hindi Reading (30 min)" },
    { day: "Tuesday",   morning: "English Writing (1 hr)", afternoon: "Social Studies (1.5 hr)", evening: "Computer Practice (30 min)" },
    { day: "Wednesday", morning: "Science Lab Prep (1 hr)",afternoon: "Mathematics (1 hr)",      evening: "Revision (30 min)" },
    { day: "Thursday",  morning: "Social Studies (1.5 hr)",afternoon: "English Grammar (1 hr)",  evening: "Hindi Writing (30 min)" },
    { day: "Friday",    morning: "Mathematics (1 hr)",     afternoon: "Computer Sci (1 hr)",     evening: "Weekly Review (45 min)" },
    { day: "Saturday",  morning: "Science Revision (1 hr)",afternoon: "Weak Areas Practice",     evening: "Rest & Recreation" },
    { day: "Sunday",    morning: "Light Reading",          afternoon: "Free Time",               evening: "Plan Next Week (30 min)" }
  ]
};

// ===== Teachers (for Chat) =====
const teachers = [
  { id: 1, name: "Mrs. Priya Mehta",    subject: "Mathematics",    avatar: "PM", color: "#2563eb", online: true },
  { id: 2, name: "Mr. Anand Kumar",     subject: "Science",        avatar: "AK", color: "#10b981", online: true },
  { id: 3, name: "Ms. Sarah Johnson",   subject: "English",        avatar: "SJ", color: "#8b5cf6", online: false },
  { id: 4, name: "Mr. Vikram Singh",    subject: "Social Studies", avatar: "VS", color: "#f59e0b", online: false },
  { id: 5, name: "Mrs. Kavita Joshi",   subject: "Hindi",          avatar: "KJ", color: "#ec4899", online: true },
  { id: 6, name: "Mr. Rahul Desai",     subject: "Computer Sci",   avatar: "RD", color: "#06b6d4", online: false }
];

const chatMessages = {
  1: [
    { sender: "teacher", text: "Hello! Arjun did very well in the last test. His problem-solving skills have improved remarkably.", time: "10:30 AM" },
    { sender: "parent",  text: "Thank you, Mrs. Mehta! We've been practicing extra problems at home.", time: "10:35 AM" },
    { sender: "teacher", text: "That's great to hear. I'd suggest focusing on geometry concepts for the upcoming unit test.", time: "10:38 AM" },
    { sender: "parent",  text: "Sure, we'll work on that. Any specific chapters to focus on?", time: "10:40 AM" },
    { sender: "teacher", text: "Chapters 8 and 9 — Circles and Constructions. I'll share some practice worksheets tomorrow.", time: "10:42 AM" }
  ],
  2: [
    { sender: "teacher", text: "Good morning! I wanted to discuss Arjun's science project submission.", time: "9:15 AM" },
    { sender: "parent",  text: "Good morning, Mr. Kumar. Is everything okay with his project?", time: "9:20 AM" },
    { sender: "teacher", text: "Yes, his project on renewable energy was excellent! I'm recommending it for the science exhibition.", time: "9:22 AM" },
    { sender: "parent",  text: "That's wonderful news! He'll be thrilled to hear that.", time: "9:25 AM" }
  ],
  3: [
    { sender: "teacher", text: "Hi! Arjun's essay writing has improved significantly this term.", time: "2:00 PM" },
    { sender: "parent",  text: "Thank you, Ms. Johnson! He's been reading more books recently.", time: "2:10 PM" }
  ],
  4: [],
  5: [
    { sender: "teacher", text: "Namaste! Arjun's Hindi recitation was very impressive in class today.", time: "11:00 AM" },
    { sender: "parent",  text: "Namaste, Mrs. Joshi! He practices every evening. Thank you for the encouragement!", time: "11:15 AM" }
  ],
  6: []
};

// Auto-reply messages for chat simulation
const autoReplies = [
  "Thank you for your message. I'll get back to you shortly.",
  "That's a great point! Let me share some resources with you.",
  "I appreciate your involvement in Arjun's education. Keep up the great work!",
  "I'll prepare some additional materials for Arjun to practice with.",
  "Let's discuss this further during the next parent-teacher meeting.",
  "Arjun has been doing well. A little more practice will help him excel!",
  "I'll make a note of this and follow up with you soon."
];
