// Day 4: JavaScript Objects
// Learning to structure educational data

console.log("Day 4: Objects - Let's begin!");

// EXERCISE 1: Create a learning resource object

// Create an object called 'udlResource' with these properties:
// - title: "UDL Guidelines"
// - url: "https://udlguidelines.cast.org"
// - category: "framework"
// - difficulty: "beginner"
// - duration: 20 (minutes)
// - isFree: true

let udlResource = {
    title: "UDL Guidelines",
    url: "https://udlguidelines.cast.org",
    category: "framework",
    difficulty: "beginner",
    duration: 20,
    isFree: true,
};

// Test it - log the entire object:
console.log(udlResource);
console.log(udlResource.title);
console.log("Title: ", udlResource.title);

let propertyName = "duration";
console.log(udlResource[propertyName]);

// EXERCISE 2: Accessing properties

// Create a learner object:
let learner = {
    name: "Maria Garcia",
    email: "mgarcia@university.edu",
    program: "Forensic Nursing Microcredential",
    modulesCompleted: 5,
    totalModules: 8,
    isActive: true
};

// YOUR TASKS:
// 1. Log the learner's name
console.log(learner.name);

// 2. Log the learner's program
console.log(learner.program);

// 3. Calculate and log completion percentage (modulesCompleted / totalModules * 100)
let completionPercent = learner.modulesCompleted / learner.totalModules * 100;
console.log("Completion: " + completionPercent + "%");

// 4. Create a sentence using multiple properties:
// "Maria Garcia has completed 5 out of 8 modules in Forensic Nursing Microcredential"
// let progressSentence = learner.name + " has completed " + learner.modulesCompleted + " out of " + learner.totalModules + " in " + learner.program;

let progressSentence = `${learner.name} has compelted ${learner.modulesCompleted} out of ${learner.totalModules} in ${learner.program}.`
console.log(progressSentence);

// EXERCISE 3: Modifying Objects - Student Progress Tracker

// Create a student object:
let student = {
    name: "Alex Chen",
    program: "Instructional Design Certificate",
    modulesCompleted: 2,
    totalModules: 6,
    currentModule: "Assessment Design",
    grade: 85
};

console.log("=== INITIAL STATE ===");
console.log(`${student.name}: ${student.modulesCompleted}/${student.totalModules} modules complete`);

// TASK 1: Student completes current module - update modulesCompleted
// Add 1 to modulesCompleted
student.modulesCompleted = student.modulesCompleted + 1;

// TASK 2: Move to next module - update currentModule
student.currentModule = "Learning Analytics";

// TASK 3: Grade improved - update grade
student.grade = 90;

// TASK 4: Add a new property 'lastActive' with today's date
student.lastActive = "2025-11-11";

// TASK 5: Add a new property 'badges' as an empty array (we'll use this later!)
student.badges = [];

console.log("=== AFTER UPDATES ===");
console.log(`${student.name}: ${student.modulesCompleted}/${student.totalModules} modules complete`);
console.log(`Current module: ${student.currentModule}`);
console.log(`Grade: ${student.grade}`);
console.log(`Last active: ${student.lastActive}`);
console.log("Full student object:", student);

// EXERCISE 4: Arrays of Objects - Your ID Resource Library

// Create an array called 'idResources' with at least 3 learning resources
// Each resource should have these properties:
// - title (string)
// - url (string) 
// - category (string: "article", "video", "tool", "book", "course")
// - difficulty (string: "beginner", "intermediate", "advanced")
// - duration (number: estimated minutes)
// - isFree (boolean)

let idResources = [
    // RESOURCE 1 - Fill this in as an example:
    {
        title: "ADDIE Model Overview",
        url: "https://www.instructionaldesign.org/models/addie/",
        category: "article",
        difficulty: "beginner",
        duration: 10,
        isFree: true
    },
    // RESOURCE 2 - YOUR TURN: Add a second resource
    {
        title: "Agile Design Overview",
        url: "https://www.instructionaldesign.org/models/agile/",
        category: "article",
        difficulty: "intermediate",
        duration: 15,
        isFree: true
    },
    // RESOURCE 3 - YOUR TURN: Add a third resource
    {
        title: "SAM Model Overview",
        url: "https://www.instructionaldesign.org/models/sam/",
        category: "article",
        difficulty: "beginner",
        duration: 30,
        isFree: false        
    }
];

// TASK 1: Log the title of the second resource (index 1)
console.log("Second resource:", idResources[1].title);

// TASK 2: Log the category of the third resource (index 2)
console.log("Third resource category:", idResources[2].title);

// TASK 3: Loop through ALL resources and log their titles
console.log("=== ALL RESOURCES ===");
for (let i = 0; i < idResources.length; i++) {
    // YOUR CODE HERE - log the title of each resource
        console.log(idResources[i].title);

}
// TASK 4: Loop through and log only FREE resources
console.log("=== FREE RESOURCES ===");
for (let i = 0; i < idResources.length; i++) {
    if (idResources[i].isFree === true) {
        console.log(idResources[i].title);
    }
}

// TASK 5: Loop through and create formatted output for each resource
console.log("=== FORMATTED RESOURCE LIST ===");
for (let i = 0; i < idResources.length; i++) {
    let resource = idResources[i];

    // Create a template literal that displays:
    // "[Category] Title - Duration mins (Free/Paid)"
    // Example: "[article] ADDIE Model Overview - 10 mins (Free)"
    
    let freeStatus; 
    if (resource.isFree === true) {
        freeStatus = "Free";
    }
    else {
        freeStatus = "Paid";
    }

    console.log(`[${resource.category}] ${resource.title} - ${resource.duration} mins (${freeStatus})`);

}

// PART 5: Real-World Educational Tech Application

// Student Progress Tracking System
let studentNew = {
    // Basic info
    id: "STU-2025-001",
    name: "Jordan Martinez",
    email: "jmartinez@university.edu",
    program: "Forensic Nursing Microcredential",
    enrollmentDate: "2025-09-01",
    
    // Progress tracking (nested object)
    progress: {
        modulesCompleted: 4,
        totalModules: 8,
        currentModule: "Evidence Collection Procedures",
        percentCompleteNew: 50,
        hoursSpent: 32
    },
    
    // Competencies earned (array of objects)
    competencies: [
        {
            id: "FN-101",
            title: "SANE Certification Basics",
            completed: true,
            dateCompleted: "2025-10-15",
            score: 92
        },
        {
            id: "FN-102",
            title: "Trauma-Informed Care Principles",
            completed: true,
            dateCompleted: "2025-10-28",
            score: 88
        },
        {
            id: "FN-103",
            title: "Evidence Documentation Standards",
            completed: true,
            dateCompleted: "2025-11-05",
            score: 95
        },
        {
            id: "FN-104",
            title: "Legal & Ethical Considerations",
            completed: false,
            dateCompleted: null,
            score: null
        }
    ],
    
    // Badges earned (array of strings)
    badges: ["First Module Complete", "High Scorer", "Early Adopter"],
    
    // Account status
    isActive: true,
    lastLogin: "2025-11-11"
};

console.log("=== STUDENT DASHBOARD ===");
console.log(`Student: ${studentNew.name}`);
console.log(`Program: ${studentNew.program}`);
console.log(`Progress: ${studentNew.progress.percentCompleteNew}% (${studentNew.progress.modulesCompleted}/${studentNew.progress.totalModules} modules)`);
console.log(`Current Module: ${studentNew.progress.currentModule}`);
console.log(`Total Study Time: ${studentNew.progress.hoursSpent} hours`);

console.log("\n=== COMPETENCIES ===");
// Calculate completed competencies
let completedCount = 0;
let totalScore = 0;

for (let i = 0; i < studentNew.competencies.length; i++) {
    let comp = studentNew.competencies[i];
    
    if (comp.completed) {
        completedCount++;
        totalScore += comp.score;
        console.log(`✅ ${comp.title} - Score: ${comp.score}% (${comp.dateCompleted})`);
    } else {
        console.log(`⏳ ${comp.title} - In Progress`);
    }
}

// Calculate average score
let averageScoreNew = totalScore / completedCount;
console.log(`\nCompleted: ${completedCount}/${studentNew.competencies.length}`);
console.log(`Average Score: ${averageScoreNew.toFixed(1)}%`);

console.log("\n=== BADGES EARNED ===");
for (let i = 0; i < studentNew.badges.length; i++) {
    console.log(`🏆 ${studentNew.badges[i]}`);
}

console.log(`\n📅 Last Login: ${studentNew.lastLogin}`);
