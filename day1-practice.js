// ===================================
// DAY 1: Practice Problems
// ===================================

console.log("Starting Day 1 Practice Problems...");

// PROBLEM 1: Calculate Student Average
// A student scored 85, 92, 78, 90, 88 on 5 assignments
// Calculate and log the average
console.log("--- Problem 1: Student Average ---");

let score1 = 85;
let score2 = 92;
let score3 = 78;
let score4 = 90;
let score5 = 88;

let averageScore = (score1 + score2 + score3 + score4 + score5) / 5;
console.log("Average Score:", averageScore);

// PROBLEM 2: Course Completion Time
// A course has 12 modules
// Each module takes 45 minutes
// Calculate total hours needed
console.log("--- Problem 2: Completion Time ---");

let modules = 12;
let moduleTime = 45;
let totalCourseMinutes = (modules * moduleTime);
console.log("Course Completion Time:", totalCourseMinutes, "minutes");

// PROBLEM 3: Grade Thresholds
// Store these grade thresholds: A=90, B=80, C=70, D=60
// A student scored 87
// Determine which threshold they're above
console.log("--- Problem 3: Grade Thresholds ---");

let gradeA = 90;
let gradeB = 80;
let gradeC = 70;
let gradeD = 60;

let studentScore = 87;

let isAboveA = studentScore >= gradeA;
let isAboveB = studentScore >= gradeB;
let isAboveC = studentScore >= gradeC;
let isAboveD = studentScore >= gradeD;

console.log("Is above A?", isAboveA);
console.log("Is above B?", isAboveB);
console.log("Is above C?", isAboveC);
console.log("Is above D?", isAboveD);


// PROBLEM 4: Resource Inventory
// You have 25 tablets
// 3 classes need tablets
// Each class has 8 students
// Do you have enough? (true/false)
console.log("--- Problem 4: Resource Check ---");

let totalTablets = 25;
let classes = 3;
let studentsPerClass = 8;
let totalStudentsNeedingTablets = classes * studentsPerClass;

let hasEnoughTablets = totalTablets >= totalStudentsNeedingTablets;
console.log("Enough tablets?", hasEnoughTablets);


// PROBLEM 5: Learning Time Calculator
// A student studies 2 hours per day
// How many hours per week?
// How many hours in a semester (16 weeks)?
console.log("--- Problem 5: Study Hours ---");

let dailyStudyHours = 2;
let weeklyStudyHours = dailyStudyHours * 7;
let semesterWeeks = 16;
let semesterStudyHours = weeklyStudyHours * semesterWeeks;

console.log("Weekly Study Hours:", weeklyStudyHours);
console.log("Semester Study Hours:", semesterStudyHours); 


console.log("Practice problems complete!");