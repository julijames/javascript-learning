// Example 1: Creating arrays with different data types
console.log("\n--- Example 1: Creating Arrays ---");

// Array of student names (strings)
let students = ["Emma", "Liam", "Olivia", "Noah", "Ava"];
console.log("Students:", students);

// Array of quiz scores (numbers)
let quizScores = [85, 92, 78, 95, 88];
console.log("Quiz scores:", quizScores);

// Array of module completion status (booleans)
let moduleComplete = [true, true, false, true, false];
console.log("Module completion:", moduleComplete);

// Array of course modules (strings)
let courseModules = [  
    "Introduction to ID",
    "Learning Theories",
    "Assessment Design",
    "Technology Integration"
];
console.log("Course modules:", courseModules);

// Example 2: Accessing array elements
console.log("\n--- Example 2: Accessing Elements ---");

let classRoster = ["Alice", "Bob", "Charlie", "Diana", "Eve"];

// Access individual students
console.log("First student:", classRoster[0]);   // Alice
console.log("Second student:", classRoster[1]);  // Bob
console.log("Third student:", classRoster[2]);   // Charlie
console.log("Last student:", classRoster[4]);    // Eve

// Using array elements in strings
console.log("Welcome, " + classRoster[0] + "!");
console.log(classRoster[1] + " and " + classRoster[2] + " are partners");

// YOUR TURN: Exercise 1 - Accessing Modules
console.log("\n--- Exercise 1: Module Access ---");

let courseModulesNew = [
    "Getting Started",
    "Core Concepts",
    "Practical Applications",
    "Advanced Topics",
    "Final Project"
];

// TODO: Log the first module (Getting Started)
console.log(courseModulesNew[0]);

// TODO: Log the third module (Practical Applications)
console.log(courseModulesNew[2]);

// TODO: Create a welcome message using the first module
// Format: "Welcome to: Getting Started"
console.log("Welcome to:", courseModulesNew[0]);

// TODO: Create a message using the last module
// Format: "You're almost done! Next up: Final Project"
console.log("You're almost done! Next up:", courseModulesNew[4]);

// Example 3: Array length
console.log("\n--- Example 3: Array Length ---");

let studentsNew = ["Emma", "Liam", "Olivia", "Noah", "Ava"];
console.log("Number of students:", studentsNew.length);  // 5

let scores = [85, 92, 78];
console.log("Number of scores:", scores.length);  // 3

// Useful tip: Last item is always at index [length - 1]
console.log("First student:", studentsNew[0]);
console.log("Last student:", studentsNew[studentsNew.length - 1]);

// Why? Because if length is 5, the last index is 4 (since we start at 0)

// Example 4: Adding items with push()
console.log("\n--- Example 4: .push() - Add to End ---");

let learners = ["Alex", "Beth"];
console.log("Starting roster:", learners);

learners.push("Carlos");
console.log("After adding Carlos:", learners);

learners.push("Diana");
console.log("After adding Diana:", learners);

// You can push multiple items at once
learners.push("Emma", "Frank");
console.log("After adding Emma and Frank:", learners);

// Example 5: Removing items with pop()
console.log("\n--- Example 5: .pop() - Remove from End ---");

let taskList = ["Read Chapter 1", "Complete Quiz", "Discussion Post", "Submit Assignment"];
console.log("All tasks:", taskList);

let removed = taskList.pop();
console.log("Removed task:", removed);
console.log("Remaining tasks:", taskList);

taskList.pop();
console.log("After removing another:", taskList);

// Example 6: Adding to beginning with unshift()
console.log("\n--- Example 6: .unshift() - Add to Beginning ---");

let priorities = ["Grade assignments", "Respond to emails"];
console.log("Current priorities:", priorities);

priorities.unshift("Emergency meeting");
console.log("After urgent task:", priorities);

// Example 7: Removing from beginning with shift()
console.log("\n--- Example 7: .shift() - Remove from Beginning ---");

let queue = ["Student A", "Student B", "Student C"];
console.log("Waiting for help:", queue);

let helped = queue.shift();
console.log("Now helping:", helped);
console.log("Still waiting:", queue);

// YOUR TURN: Exercise 2 - Roster Manager
console.log("\n--- Exercise 2: Roster Manager ---");

let roster = ["Alice", "Bob", "Charlie"];
console.log("Starting roster:", roster);

// TODO: A new student "Diana" enrolls - add her to the end
roster.push("Diana");

// TODO: Log the updated roster
console.log("Adding new student:", roster);

// TODO: Log the total number of students
console.log("Roster number:", roster.length);

// TODO: A late enrollment "Zoe" needs to be added at the beginning
roster.unshift("Zoe")

// TODO: Log the roster again
console.log("Late enrollment:", roster[0]);
console.log("Full roster:", roster);

// Example 8: Changing specific elements
console.log("\n--- Example 8: Changing Elements ---");

let scoresNew = [75, 82, 90, 68, 85];
console.log("Original scores:", scoresNew);

// Student 4 (index 3) retook the quiz
scoresNew[3] = 88;
console.log("After retake:", scoresNew);

// Update multiple scores
scoresNew[0] = 78;
scoresNew[1] = 85;
console.log("After grade updates:", scoresNew);

// Example 9: Functions with arrays
console.log("\n--- Example 9: Functions with Arrays ---");

//Function to add a new student to the roster
function addStudent(roster, studentName) {
    roster.push(studentName);
    return roster;
}

function removeLastStudent(roster) {
    let removed = roster.pop();
    return removed;
}

function getRosterSize(roster) {
    return roster.length;
}

let myClass =["Alice", "Bob"];
console.log("Starting class:", myClass);

addStudent(myClass, "Charlie");
console.log("Added student:", myClass);

let dropped = removeLastStudent(myClass);
console.log(dropped + " dropped the class");
console.log("Current class:", myClass);

console.log("Class size", getRosterSize(myClass));

// YOUR TURN: Exercise 3 - Quiz Score Manager
console.log("\n--- Exercise 3: Quiz Score Manager ---");

// TODO: Write a function called addScore that:
// - Takes a scores array and a new score as parameters
// - Adds the score to the array
// - Returns the updated array

function addScores(quizScoresNew, addScores) {
    quizScoresNew.push(addScores);
    return quizScoresNew;
}

// TODO: Write a function called getScoreCount that:
// - Takes a scores array as a parameter
// - Returns how many scores there are
function getScoreCount(quizScoresNew) {
    return quizScoresNew.length;
}

// TODO: Write a function called getFirstScore that:
// - Takes a scores array as a parameter
// - Returns the first score (we'll learn to find the highest in Activity 2!)
function getFirstScore(quizScoresNew) {
    return quizScoresNew[0];
}


// Test your functions
let quizScoresNew = [85, 92, 78];
console.log("Starting scores:", quizScoresNew);

addScores(quizScoresNew, 95);
console.log("New score added: ", quizScoresNew[3]);
console.log("After adding 95:", quizScoresNew);
console.log("Total quizzes:", getScoreCount(quizScoresNew));
console.log("First score:", getFirstScore(quizScoresNew));
