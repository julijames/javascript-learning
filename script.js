// ===================================
// DAY 1: JavaScript Foundations
// Educational Technology Calculator
// ===================================

console.log("🎉 JavaScript is working!");
console.log("=== Educational Technology Calculator ===");

// COURSE INFORMATION
let courseName = "Introduction to Instructional Design";
let totalStudents = 30;
let attendanceRate = 0.92; // 92% attendance

// Calculate present students
let studentsPresent = totalStudents * attendanceRate;
console.log("📚 Course:", courseName);
console.log("👥 Students present today:", studentsPresent);

// LEARNING MODULE PROGRESS
let modulesTotal = 8;
let modulesCompleted = 5;
let progressPercentage = (modulesCompleted / modulesTotal) * 100;

console.log("📊 Module Progress:");
console.log("  - Completed:", modulesCompleted + "/" + modulesTotal);
console.log("  - Percentage:", progressPercentage + "%");

// ASSIGNMENT DATA
let assignmentPoints = 87;
let maxPoints = 100;
let isPassingGrade = assignmentPoints >= 70;

console.log("📝 Assignment Results:");
console.log("  - Score:", assignmentPoints + "/" + maxPoints);
console.log("  - Passing grade?", isPassingGrade);

// CALCULATE FINAL GRADE
let quiz1 = 85;
let quiz2 = 90;
let quiz3 = 88;
let quizAverage = (quiz1 + quiz2 + quiz3) / 3;

console.log("🎯 Quiz Average:", quizAverage.toFixed(1));

// RESOURCE ALLOCATION
let tabletsAvailable = 25;
let studentsNeedingTablets = 22;
let enoughTablets = tabletsAvailable >= studentsNeedingTablets;

console.log("💻 Tablet Allocation:");
console.log("  - Available:", tabletsAvailable);
console.log("  - Needed:", studentsNeedingTablets);
console.log("  - Enough tablets?", enoughTablets);

console.log("✅ Day 1 calculations complete!");