// ===================================
// DAY 2: Function Fundamentals
// Educational Technology Focus
// ===================================

console.log("Starting Day 2 Practice Functions for Educational Tools...");

// WHY THIS MATTERS: Instead of recalculating percentages manually every time,
// we create a function that does it for us - once written, infinitely reusable!

// YOUR FIRST FUNCTION: Calculate Percentage
function calculatePercentage(earned, total) {
    let percentage = (earned / total) * 100;
    return percentage;
}

// Now USE it for different scenarios!
let quizScore = calculatePercentage(85, 100);
console.log("Quiz Score:", quizScore + "%"); 

let attendance2Rate = calculatePercentage(28, 30);
console.log("Attendance Rate:", attendance2Rate + "%");

let moduleCompletion = calculatePercentage(6, 8);
console.log("Module Completion:", moduleCompletion + "%");

console.log("--Practice Functions--");

// Check if a student is passing

function isPassing(score) {
    return score >= 70;
}

console.log("Did student pass with 85?", isPassing(85));
console.log("Did student pass with 65?", isPassing(65));

// Calculate study hours needed
function calculateStudtyHours(hoursPerDay, numberOfDays) {
    return hoursPerDay * numberOfDays;
}

let weeklyStudy = calculateStudtyHours(2, 7);
console.log("Weekly study hours:", weeklyStudy);

let monthlyStudy = calculateStudtyHours(2.5, 30);
console.log("Monthly study hours:", monthlyStudy);

console.log("\n--- My Original Functions ---");

// IDEA 1: Convert hours to minutes (for course planning)
function hoursToMinutes(hours) {
    return hours * 60;
}

function minutesToHours(minutes) {
    return minutes / 60;
}

// IDEA 2: Calculate course completion percentage
function courseProgress(lessonsCompleted, totalLessons) {
    return (lessonsCompleted / totalLessons) * 100;
}

// IDEA 3: Determine if a resource is under budget
function isUnderBudget(cost, budgetLimit) {
    return cost <= budgetLimit;
}

// Test your functions
console.log("120 minutes =", minutesToHours(120), "hours");
console.log("Course progress:", courseProgress(5, 12) + "%");
console.log("Under budget?", isUnderBudget(450, 500));

// ===================================
// ACTIVITY 2: Educational Function Library
// Building practical tools for instructional designers
// ===================================

console.log("\n\n=== ACTIVITY 2: Educational Function Library ===");

// PRACTICE PROBLEM 1: Grade Letter Converter
// Takes a number score, returns letter grade
// 90+ = 'A', 80-89 = 'B', 70-79 = 'C', 60-69 = 'D', below 60 = 'F'
function letterGrade(score) {    
    if (score >= 90) {
        return 'A';
    } else if (score >= 80) {
        return 'B';
    } else if (score >= 70) {
        return 'C';
    } else if (score >= 60) {
        return 'D';
    } else {
        return 'F';
    }
}

// PRACTICE PROBLEM 2: Attendance Rate Calculator
// Takes present days and total days, returns percentage
function calculateAttendance(present, total) {
    return (present / total) * 100;
}
// PRACTICE PROBLEM 3: Module Progress Tracker
// Takes completed modules and total modules, returns percentage
function moduleProgress(completed, total) {
    return (completed / total) * 100;
}

// PRACTICE PROBLEM 4: Time to Completion Estimator
// Takes modules left and hours per module, returns total hours needed
function estimateCompletionTime(modulesLeft, hoursPerModule) {
    return modulesLeft * hoursPerModule;
}

// PRACTICE PROBLEM 5: Resource Allocation Checker
// Takes student count, resources available, and resources per student
// Returns true if you have enough, false if not
function hasEnoughResources(studentCount, resourcesAvailable, resourcesPerStudent) {
    let resourcesNeeded = studentCount * resourcesPerStudent;
    return resourcesAvailable >= resourcesNeeded;
}

// TEST YOUR FUNCTIONS
console.log("\n--- Testing Functions ---");

// Test letterGrade
console.log("Letter grade for 95:", letterGrade(95));  // Should be 'A'
console.log("Letter grade for 83:", letterGrade(83));  // Should be 'B'
console.log("Letter grade for 72:", letterGrade(72));  // Should be 'C'
console.log("Letter grade for 55:", letterGrade(55));  // Should be 'F'

// Test attendance calculator
console.log("\nAttendance (28 of 30 days):", calculateAttendance(28, 30) + "%");

// Test module progress
console.log("Module Progress (5 of 8):", moduleProgress(5, 8) + "%");

// Test time estimator
console.log("Hours needed (3 modules, 2 hrs each):", estimateCompletionTime(3, 2), "hours");

// Test resource checker
console.log("Enough resources? (25 students, 30 laptops, 1 per student):", hasEnoughResources(25, 30, 1));
console.log("Enough resources? (25 students, 20 laptops, 1 per student):", hasEnoughResources(25, 20, 1));