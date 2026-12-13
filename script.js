"use strict";
const $ = (id) => document.getElementById(id);
const safeJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const subjects = [
  {
    id: "html",
    name: "HTML",
    short: "HTML",
    color: "#e69b70",
    description: "Learn website structure and semantic markup.",
  },
  {
    id: "css",
    name: "CSS",
    short: "CSS",
    color: "#779ce9",
    description: "Create beautiful responsive website designs.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    short: "JS",
    color: "#d8bd69",
    description: "Build interactive and dynamic web applications.",
  },
  {
    id: "php",
    name: "PHP",
    short: "PHP",
    color: "#a891ed",
    description: "Develop dynamic websites and backend systems.",
  },
  {
    id: "python",
    name: "Python",
    short: "PY",
    color: "#76b99b",
    description: "Learn programming, automation and application development.",
  },
  {
    id: "data",
    name: "Data Science",
    short: "DS",
    color: "#65b7c8",
    description: "Explore data analysis and machine learning.",
  },
];

const beginnerTopics = {
  html: [
    "Introduction to HTML",
    "HTML Document Structure",
    "HTML Elements and Tags",
    "Headings and Paragraphs",
    "Links and Images",
    "Lists and Tables",
    "HTML Forms",
    "Input Types",
    "Semantic HTML",
    "HTML Accessibility",
  ],
  css: [
    "Introduction to CSS",
    "CSS Selectors",
    "Colors and Backgrounds",
    "Typography and Fonts",
    "CSS Box Model",
    "Margin and Padding",
    "Flexbox Layout",
    "CSS Grid",
    "Responsive Design",
    "CSS Animations",
  ],
  javascript: [
    "Introduction to JavaScript",
    "Variables and Constants",
    "JavaScript Data Types",
    "Operators",
    "Conditional Statements",
    "Loops and Iteration",
    "Functions",
    "Arrays and Objects",
    "DOM Manipulation",
    "Events",
  ],
  php: [
    "Introduction to PHP",
    "PHP Syntax",
    "Variables and Data Types",
    "PHP Operators",
    "If and Else",
    "Loops",
    "Functions",
    "Working with Forms",
    "MySQL Connection",
    "CRUD Operations",
  ],
  python: [
    "Introduction to Python",
    "Python Syntax",
    "Variables and Data Types",
    "Strings and Numbers",
    "Lists and Tuples",
    "Conditions and Loops",
    "Functions",
    "Dictionaries and Sets",
    "File Handling",
    "Object Oriented Programming",
  ],
  data: [
    "Introduction to Data Science",
    "Understanding Data",
    "Python for Data Science",
    "Introduction to NumPy",
    "Introduction to Pandas",
    "Data Cleaning",
    "Exploratory Data Analysis",
    "Data Visualization",
    "Introduction to Statistics",
    "Machine Learning Basics",
  ],
};

const intermediateTopics = {
  html: [
    "Advanced Semantic HTML",
    "Advanced HTML Forms",
    "Form Validation",
    "Accessibility Techniques",
    "Responsive Images",
    "Audio and Video",
    "Advanced Tables",
    "SVG and Canvas",
    "SEO and Metadata",
    "HTML Project",
  ],
  css: [
    "Advanced Flexbox",
    "Advanced CSS Grid",
    "CSS Variables",
    "Pseudo Elements",
    "Advanced Selectors",
    "Responsive Frameworks",
    "CSS Transitions",
    "Keyframe Animations",
    "Advanced Layout Design",
    "CSS Portfolio Project",
  ],
  javascript: [
    "Advanced Functions",
    "Array Methods",
    "Object Destructuring",
    "ES6 Modules",
    "Advanced DOM Events",
    "Local Storage",
    "Fetch API",
    "Promises and Async Await",
    "Error Handling",
    "JavaScript Project",
  ],
  php: [
    "Advanced PHP Arrays",
    "Advanced Functions",
    "Form Validation",
    "Sessions and Cookies",
    "File Uploads",
    "Prepared Statements",
    "Authentication",
    "CRUD with PDO",
    "PHP Security",
    "PHP Project",
  ],
  python: [
    "Advanced Functions",
    "List Comprehensions",
    "Lambda Functions",
    "Modules and Packages",
    "Exception Handling",
    "Object Oriented Programming",
    "Inheritance",
    "Working with JSON",
    "API Requests",
    "Python Project",
  ],
  data: [
    "Advanced NumPy",
    "Pandas DataFrames",
    "Data Filtering",
    "Data Grouping",
    "Missing Data",
    "Data Transformation",
    "Advanced Visualization",
    "Correlation Analysis",
    "Regression Basics",
    "Data Science Project",
  ],
};

const courses = [];

subjects.forEach((subject) => {
  courses.push({
    ...subject,
    id: subject.id,
    level: "Beginner",
    lessons: beginnerTopics[subject.id],
  });

  courses.push({
    ...subject,
    id: subject.id + "-intermediate",
    name: subject.name + " Intermediate",
    short: subject.short + " II",
    level: "Intermediate",
    description:
      "Improve your " +
      subject.name +
      " skills with advanced concepts and practical projects.",
    lessons: intermediateTopics[subject.id],
  });
});

/* =====================================================
   LESSON EXAMPLES
===================================================== */

const examples = {
  html: [
    `<h1>Hello World</h1>
<p>Welcome to HTML.</p>`,
    `<header>
<h1>My Website</h1>
<nav>Home | About | Contact</nav>
</header>
<main>Content here</main>`,
    `<article>
<h2>News</h2>
<p>Article content.</p>
</article>`,
    `<h1>Main Heading</h1>
<h2>Subheading</h2>
<p>Paragraph content.</p>`,
    `<a href="https://example.com">Visit Website</a>
<img src="photo.jpg" alt="Example photo">`,
    `<ul><li>HTML</li><li>CSS</li></ul>
<table>
<tr><th>Name</th><th>Age</th></tr>
<tr><td>Alex</td><td>20</td></tr>
</table>`,
    `<form>
<label for="email">Email</label>
<input id="email" type="email" required>
<button>Submit</button>
</form>`,
    `<input type="password" minlength="8" required>
<input type="number" min="1" max="100">`,
    `<main>
<section>
<h2>About</h2>
<p>Semantic structure.</p>
</section>
</main>`,
    `<button aria-label="Close">X</button>
<img src="logo.png" alt="Company logo">`,
  ],

  css: [
    `body {
font-family: Arial;
background: #10152a;
color: white;
}`,
    `.card { padding: 20px; }
#title { color: purple; }
p { font-size: 16px; }`,
    `body {
background: #10152a;
color: white;
}
.card { background: #8065dc; }`,
    `h1 {
font-size: 32px;
font-weight: 700;
line-height: 1.5;
}`,
    `.box {
width: 200px;
padding: 20px;
border: 2px solid purple;
margin: 10px;
}`,
    `.box {
margin: 20px;
padding: 15px;
}`,
    `.container {
display: flex;
justify-content: space-between;
gap: 20px;
}`,
    `.grid {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 20px;
}`,
    `@media(max-width:768px) {
.grid {
grid-template-columns: 1fr;
}
}`,
    `.button {
transition: .3s;
}
.button:hover {
transform: translateY(-5px);
}`,
  ],

  javascript: [
    `console.log("Hello World");
alert("Welcome!");`,
    `let age = 19;
const name = "Sothearith";
console.log(name, age);`,
    `let name = "Alex";
let age = 20;
let active = true;
console.log(typeof name);`,
    `let a = 10;
let b = 5;
console.log(a + b);
console.log(a === b);`,
    `let age = 20;
if (age >= 18) {
console.log("Adult");
} else {
console.log("Minor");
}`,
    `for(let i=1;i<=5;i++){
console.log(i);
}`,
    `function add(a,b){
return a+b;
}
console.log(add(5,3));`,
    `const items = ["HTML","CSS"];
const user = {name:"Alex",age:20};
console.log(items,user);`,
    `document.querySelector("h1").textContent="Updated";`,
    `document.querySelector("button")
.addEventListener("click",()=>{
alert("Clicked!");
});`,
  ],

  php: [
    `<?php
echo "Hello World";
?>`,
    `<?php
$name = "Alex";
echo $name;
?>`,
    `<?php
$name = "Alex";
$age = 20;
$price = 10.5;
?>`,
    `<?php
$a=10;
$b=5;
echo $a+$b;
?>`,
    `<?php
if(10>5){
echo "True";
}else{
echo "False";
}
?>`,
    `<?php
for($i=1;$i<=5;$i++){
echo $i."<br>";
}
?>`,
    `<?php
function add($a,$b){
return $a+$b;
}
echo add(5,3);
?>`,
    `<?php
$name = $_POST["name"] ?? "";
echo htmlspecialchars($name);
?>`,
    `<?php
$conn = new mysqli("localhost","root","","demo");
?>`,
    `<?php
$stmt=$conn->prepare("SELECT * FROM users");
$stmt->execute();
?>`,
  ],

  python: [
    `print("Hello World")`,
    `name = "Alex"
print(name)`,
    `name = "Alex"
age = 20
active = True
print(type(age))`,
    `name = "Alex"
age = 20
print(f"{name} is {age}")`,
    `items = ["HTML","CSS"]
print(items[0])`,
    `for i in range(1,6):
    print(i)`,
    `def add(a,b):
    return a+b
print(add(5,3))`,
    `user = {"name":"Alex","age":20}
print(user["name"])`,
    `with open("example.txt","w") as f:
    f.write("Hello")`,
    `class Student:
    def __init__(self,name):
        self.name=name

student=Student("Alex")
print(student.name)`,
  ],

  data: [
    `scores=[80,90,85]
print(sum(scores)/len(scores))`,
    `data = {
"name":"Alex",
"score":90
}
print(data)`,
    `import pandas as pd
df=pd.DataFrame({"score":[80,90]})
print(df)`,
    `import numpy as np
a=np.array([1,2,3])
print(a.mean())`,
    `import pandas as pd
df=pd.DataFrame({"score":[80,90]})
print(df.describe())`,
    `df=df.dropna()
print(df)`,
    `print(df.head())
print(df.info())`,
    `# import matplotlib.pyplot as plt
# plt.plot([1,2,3],[4,5,6])
# plt.show()`,
    `import statistics
print(statistics.mean([10,20,30]))`,
    `# Explore a dataset
# Clean the data
# Visualize patterns
# Explain the results`,
  ],
};

/* =====================================================
   INTERMEDIATE CODE EXAMPLES
===================================================== */

const intermediateExamples = {
  html: [
    `<article><header><h2>News</h2></header><p>Story</p></article>`,
    `<fieldset><legend>Account</legend><input type="email" required></fieldset>`,
    `<input type="email" required><input minlength="8" required>`,
    `<button aria-label="Close dialog">X</button>`,
    `<picture><source media="(max-width:600px)" srcset="small.jpg"><img src="large.jpg" alt="Photo"></picture>`,
    `<video controls src="video.mp4"></video>`,
    `<table><caption>Scores</caption><tr><th>Name</th><th>Score</th></tr></table>`,
    `<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="purple"/></svg>`,
    `<title>Learning Website</title><meta name="description" content="Learn coding">`,
    `<main><section><h2>Project</h2><p>My work</p></section></main>`,
  ],
  css: [
    `.container{display:flex;justify-content:space-between;gap:20px}`,
    `.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}`,
    `:root{--primary:#8065dc}button{background:var(--primary)}`,
    `p::first-letter{font-size:2rem}`,
    `input:focus{outline:2px solid purple}`,
    `@media(max-width:768px){.container{flex-direction:column}}`,
    `.card{transition:transform .3s}.card:hover{transform:translateY(-5px)}`,
    `@keyframes fade{from{opacity:0}to{opacity:1}}.box{animation:fade 1s}`,
    `.layout{display:grid;grid-template-columns:250px 1fr}`,
    `.portfolio{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px}`,
  ],
  javascript: [
    `function multiply(a,b){return a*b}console.log(multiply(4,5))`,
    `const nums=[1,2,3];console.log(nums.map(n=>n*2))`,
    `const user={name:"Alex",age:20};const {name,age}=user;console.log(name,age)`,
    `// export const greeting="Hello";`,
    `document.querySelector("button").addEventListener("click",()=>console.log("Clicked"))`,
    `localStorage.setItem("theme","dark");console.log(localStorage.getItem("theme"))`,
    `fetch("https://jsonplaceholder.typicode.com/users").then(r=>r.json()).then(console.log)`,
    `async function getData(){const r=await fetch("https://jsonplaceholder.typicode.com/users");return r.json()}`,
    `try{JSON.parse("{bad}")}catch(e){console.error(e.message)}`,
    `const products=[{price:500},{price:20}];console.log(products.filter(p=>p.price>100))`,
  ],
  php: [
    `<?php $users=["Alex","Dara"]; foreach($users as $u){echo $u;} ?>`,
    `<?php function total($a,$b){return $a+$b;} echo total(2,3); ?>`,
    `<?php $email=filter_var("a@example.com",FILTER_VALIDATE_EMAIL); ?>`,
    `<?php session_start(); $_SESSION["user"]="Admin"; ?>`,
    `<?php // Validate uploaded files before storing them ?>`,
    `<?php $stmt=$pdo->prepare("SELECT * FROM users WHERE id=?"); $stmt->execute([$id]); ?>`,
    `<?php $hash=password_hash("secret",PASSWORD_DEFAULT); ?>`,
    `<?php $stmt=$pdo->prepare("UPDATE users SET name=? WHERE id=?"); $stmt->execute([$name,$id]); ?>`,
    `<?php echo htmlspecialchars($input,ENT_QUOTES,"UTF-8"); ?>`,
    `<?php // Build a secure CRUD application ?>`,
  ],
  python: [
    `def multiply(a,b): return a*b\nprint(multiply(4,5))`,
    `numbers=[1,2,3]\nsquares=[n**2 for n in numbers]\nprint(squares)`,
    `multiply=lambda a,b:a*b\nprint(multiply(4,5))`,
    `import json\nprint(json.dumps({"name":"Alex"}))`,
    `try:\n    int("abc")\nexcept ValueError as e:\n    print(e)`,
    `class Student:\n    def __init__(self,name):\n        self.name=name`,
    `class Animal:\n    def speak(self): return "Sound"\nclass Dog(Animal): pass`,
    `import json\ndata={"name":"Alex"}\nprint(json.dumps(data))`,
    `# import requests\n# response=requests.get("https://api.github.com")`,
    `def greet(name): return f"Welcome {name}"\nprint(greet("Student"))`,
  ],
  data: [
    `import numpy as np\nprint(np.array([10,20,30]).mean())`,
    `import pandas as pd\ndf=pd.DataFrame({"score":[70,80,90]})\nprint(df.describe())`,
    `# df[df["score"]>=80]`,
    `# df.groupby("group")["score"].mean()`,
    `# df["score"].fillna(df["score"].mean())`,
    `# df["score"]=df["score"].astype(float)`,
    `# Visualize your dataset using matplotlib`,
    `# df.corr(numeric_only=True)`,
    `# from sklearn.linear_model import LinearRegression`,
    `# Clean, explore, visualize and report your dataset`,
  ],
};

/* =====================================================
   LESSON DATABASE GENERATION
===================================================== */

const lessonContents = {};

courses.forEach((course) => {
  const base = course.id.replace("-intermediate", "");
  const intermediate = course.level === "Intermediate";

  lessonContents[course.id] = course.lessons.map((topic, i) => ({
    intro: `Welcome to ${topic}. This lesson helps you understand ${topic.toLowerCase()} and apply it in practical programming.`,
    heading: topic,
    points: [
      `Understand the concepts of ${topic}.`,
      "Learn the important syntax and techniques.",
      "Practice using real code examples.",
      "Apply the knowledge to small projects.",
    ],
    code: intermediate ? intermediateExamples[base][i] : examples[base][i],
    explanation: `Practice ${topic}, experiment with the code, and make your own improvements.`,
  }));
});

/* =====================================================
   QUIZZES
===================================================== */

const quizBank = {
  html: [
    [
      "What does HTML stand for?",
      [
        "HyperText Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Language",
        "Home Tool Language",
      ],
      0,
    ],
    [
      "Which tag creates a heading?",
      ["<head>", "<h1>", "<header>", "<title>"],
      1,
    ],
    ["Which tag creates a link?", ["<link>", "<a>", "<href>", "<url>"], 1],
    ["Which attribute describes an image?", ["title", "src", "alt", "text"], 2],
    [
      "Which element contains visible content?",
      ["head", "meta", "title", "body"],
      3,
    ],
  ],
  css: [
    [
      "What does CSS stand for?",
      [
        "Creative Style System",
        "Cascading Style Sheets",
        "Computer Syntax",
        "Color Sheet",
      ],
      1,
    ],
    ["How do you select a class?", ["#box", "box", ".box", "*box"], 2],
    [
      "Which property changes text color?",
      ["background", "font-style", "color", "text-size"],
      2,
    ],
    ["What creates inner spacing?", ["margin", "padding", "gap", "outline"], 1],
    [
      "Which enables Flexbox?",
      ["display:flex", "display:grid", "float", "position"],
      0,
    ],
  ],
  javascript: [
    [
      "Which declares a reassignable variable?",
      ["const", "let", "fixed", "static"],
      1,
    ],
    [
      "Which prints to console?",
      ["console.log()", "print()", "echo()", "write()"],
      0,
    ],
    ["Strict equality operator?", ["=", "==", "===", "!="], 2],
    [
      "Which type is true or false?",
      ["String", "Boolean", "Number", "Array"],
      1,
    ],
    [
      "Select an element by ID?",
      ["getElementById()", "queryAll()", "getClass()", "selectID()"],
      0,
    ],
  ],
  php: [
    ["PHP variable symbol?", ["#", "@", "$", "%"], 2],
    ["PHP output command?", ["echo", "console.log", "printJS", "show"], 0],
    ["PHP extension?", [".html", ".css", ".js", ".php"], 3],
    ["PHP opening tag?", ["<script>", "<?php", "<php>", "<?"], 1],
    ["Popular PHP database?", ["MySQL", "CSS", "HTML", "Figma"], 0],
  ],
  python: [
    [
      "Python output function?",
      ["echo()", "console.log()", "print()", "show()"],
      2,
    ],
    ["Python comment symbol?", ["//", "#", "/*", "$"], 1],
    ["Boolean type?", ["str", "int", "bool", "float"], 2],
    ["Function keyword?", ["function", "def", "func", "method"], 1],
    [
      "Object type function?",
      ["type()", "typeof()", "kind()", "className()"],
      0,
    ],
  ],
  data: [
    [
      "Data Science extracts insights from?",
      ["Logos", "Data", "HTML", "Videos"],
      1,
    ],
    [
      "Data manipulation library?",
      ["Pandas", "React", "Bootstrap", "Laravel"],
      0,
    ],
    ["Numerical array library?", ["Flask", "NumPy", "Django", "jQuery"], 1],
    [
      "Data cleaning means?",
      [
        "Delete all data",
        "Improve data quality",
        "Change colors",
        "Create passwords",
      ],
      1,
    ],
    [
      "Data visualization means?",
      [
        "Graphically present data",
        "Delete files",
        "Write server code",
        "Create forms",
      ],
      0,
    ],
  ],
};

const quizzes = {};

subjects.forEach((subject) => {
  quizzes[subject.id] = quizBank[subject.id].map((q) => ({
    q: q[0],
    options: q[1],
    answer: q[2],
  }));

  quizzes[subject.id + "-intermediate"] = [
    {
      q: "Which technique is commonly used in intermediate development?",
      options: [
        "Code reuse",
        "Avoid functions",
        "Delete variables",
        "Avoid testing",
      ],
      answer: 0,
    },
    {
      q: "Why use modular code?",
      options: [
        "Increase duplication",
        "Improve maintainability",
        "Remove logic",
        "Disable testing",
      ],
      answer: 1,
    },
    {
      q: "What should developers prioritize?",
      options: [
        "Security",
        "Hardcoded passwords",
        "Unvalidated input",
        "Exposed secrets",
      ],
      answer: 0,
    },
    {
      q: "What is debugging?",
      options: [
        "Finding and fixing errors",
        "Deleting projects",
        "Changing fonts",
        "Installing images",
      ],
      answer: 0,
    },
    {
      q: "What helps verify program behavior?",
      options: ["Testing", "Guessing", "Ignoring errors", "Removing functions"],
      answer: 0,
    },
  ];
});

/* =====================================================
   TRANSLATIONS
===================================================== */

const translations = {
  en: {
    learning: "LEARNING",
    dashboard: "Dashboard",
    allCourses: "All Courses",
    myLessons: "My Lessons",
    practice: "Code Practice",
    quiz: "Quiz & Tests",
    progress: "My Progress",
    welcome: "WELCOME TO KONKLA",
    overview: "Learning Overview",
    overviewDesc: "Your learning activity at a glance.",
    enrolled: "Enrolled Courses",
    completed: "Completed Lessons",
    quizScore: "Quiz Score",
    learningTime: "Learning Progress",
    availableCourses: "Available courses",
    lessonsFinished: "Lessons finished",
    averageScore: "Average performance",
    overallProgress: "Overall completion",
    continueLearning: "Continue Learning",
    continueDesc: "Pick up where you left off.",
    viewAll: "View All",
    popularCourses: "Explore Programming",
    popularDesc: "Choose your next learning path.",
    seeAll: "See All",
    allCoursesDesc: "Choose a subject and start learning.",
    searchCourses: "Search courses...",
    lessonsDesc: "Learn each topic step by step.",
    courseContent: "Course Content",
    previous: "Previous",
    next: "Next",
    markComplete: "Mark as Complete",
    completedButton: "Completed",
    practiceTitle: "Code Practice",
    practiceDesc: "Write code and experiment.",
    resetCode: "Reset Code",
    runCode: "Run Code",
    output: "OUTPUT / PREVIEW",
    quizTitle: "Quiz & Tests",
    quizDesc: "Challenge yourself.",
    quizCategories: "Quiz Categories",
    readyQuiz: "Ready to test your skills?",
    readyDesc: "Choose a programming subject.",
    startQuiz: "Start Quiz",
    quitQuiz: "Exit Quiz",
    checkAnswer: "Check Answer",
    resultTitle: "Your Results",
    tryAgain: "Try Again",
    progressTitle: "My Progress",
    progressDesc: "Track your learning journey.",
    courseProgress: "Course Progress",
    footerText: "Learn today. Build tomorrow.",
    level: "Level",
    lessons: "Lessons",
    startLearning: "Start Learning",
    noResults: "No courses found.",
    correct: "Correct! Well done.",
    incorrect: "Incorrect. Review the lesson.",
    selectAnswer: "Please select an answer.",
    passed: "Great work! You passed.",
    failed: "Keep practicing!",
    editorNote:
      "HTML, CSS and JavaScript run in browser preview. PHP and Python require runtime.",
    noLessons: "No lesson available.",
  },
  km: {
    learning: "ការសិក្សា",
    dashboard: "ផ្ទាំងគ្រប់គ្រង",
    allCourses: "វគ្គសិក្សាទាំងអស់",
    myLessons: "មេរៀនរបស់ខ្ញុំ",
    practice: "ការអនុវត្តកូដ",
    quiz: "ការប្រឡង",
    progress: "វឌ្ឍនភាព",
    welcome: "សូមស្វាគមន៍មកកាន់ KONKLA",
    welcomeTitle: "កសាងអនាគតរបស់អ្នកជាមួយកូដ",
    overview: "ទិដ្ឋភាពសិក្សា",
    overviewDesc: "សកម្មភាពសិក្សារបស់អ្នក",
    enrolled: "វគ្គសិក្សា",
    completed: "មេរៀនបានបញ្ចប់",
    quizScore: "ពិន្ទុប្រឡង",
    learningTime: "វឌ្ឍនភាពសិក្សា",
    availableCourses: "វគ្គសិក្សាដែលមាន",
    lessonsFinished: "មេរៀនបានបញ្ចប់",
    averageScore: "ពិន្ទុមធ្យម",
    overallProgress: "វឌ្ឍនភាពសរុប",
    continueLearning: "បន្តការសិក្សា",
    continueDesc: "បន្តពីមេរៀនចុងក្រោយ",
    viewAll: "មើលទាំងអស់",
    popularCourses: "ស្វែងយល់អំពី Programming",
    popularDesc: "ជ្រើសរើសមុខវិជ្ជាដែលអ្នកចង់រៀន",
    seeAll: "មើលទាំងអស់",
    allCoursesDesc: "ជ្រើសរើសមុខវិជ្ជាដើម្បីចាប់ផ្ដើម",
    searchCourses: "ស្វែងរកវគ្គសិក្សា...",
    lessonsDesc: "រៀនតាមលំដាប់ជំហាន",
    courseContent: "មាតិកាមេរៀន",
    previous: "មុន",
    next: "បន្ទាប់",
    markComplete: "បញ្ចប់មេរៀន",
    completedButton: "បានបញ្ចប់",
    practiceTitle: "ការអនុវត្តកូដ",
    practiceDesc: "សរសេរកូដ និងសាកល្បង",
    resetCode: "កំណត់ឡើងវិញ",
    runCode: "ដំណើរការកូដ",
    output: "លទ្ធផល",
    quizTitle: "ការប្រឡង",
    quizDesc: "សាកល្បងចំណេះដឹង",
    quizCategories: "ប្រភេទប្រឡង",
    readyQuiz: "ត្រៀមប្រឡងហើយឬនៅ?",
    readyDesc: "ជ្រើសរើសមុខវិជ្ជា",
    startQuiz: "ចាប់ផ្ដើមប្រឡង",
    quitQuiz: "ចាកចេញ",
    checkAnswer: "ពិនិត្យចម្លើយ",
    resultTitle: "លទ្ធផល",
    tryAgain: "ព្យាយាមម្ដងទៀត",
    progressTitle: "វឌ្ឍនភាពរបស់ខ្ញុំ",
    progressDesc: "តាមដានការសិក្សា",
    courseProgress: "វឌ្ឍនភាពតាមវគ្គ",
    footerText: "រៀនថ្ងៃនេះ បង្កើតអនាគតថ្ងៃស្អែក",
    level: "កម្រិត",
    lessons: "មេរៀន",
    startLearning: "ចាប់ផ្ដើមរៀន",
    noResults: "រកមិនឃើញវគ្គសិក្សា",
    correct: "ត្រឹមត្រូវ! ល្អណាស់",
    incorrect: "មិនត្រឹមត្រូវ សូមពិនិត្យមេរៀន",
    selectAnswer: "សូមជ្រើសរើសចម្លើយ",
    passed: "ល្អណាស់ អ្នកបានប្រឡងជាប់",
    failed: "សូមបន្តអនុវត្ត",
    editorNote:
      "HTML CSS JavaScript អាចដំណើរការក្នុង Browser។ PHP និង Python ត្រូវការ Runtime។",
    noLessons: "មិនមានមេរៀនទេ",
  },
};

/* =====================================================
   APPLICATION STATE
===================================================== */

let currentLanguage = localStorage.getItem("cm_language") || "en";
let currentCourse = "html";
let currentLesson = 0;

let selectedQuizCourse = "html";
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let selectedAnswer = null;
let answerChecked = false;

let progress = safeJSON("cm_progress", {});
let quizHistory = safeJSON("cm_quiz_history", []);

function saveProgress() {
  localStorage.setItem("cm_progress", JSON.stringify(progress));
  localStorage.setItem("cm_quiz_history", JSON.stringify(quizHistory));
}

function completedCount() {
  return Object.values(progress).filter(Boolean).length;
}

function totalLessons() {
  return courses.reduce((sum, c) => sum + c.lessons.length, 0);
}

function getCourseProgress(id) {
  const course = courses.find((c) => c.id === id);
  if (!course) return 0;

  const done = course.lessons.filter((_, i) => progress[id + "-" + i]).length;
  return Math.round((done / course.lessons.length) * 100);
}

function overallProgress() {
  return Math.round((completedCount() / totalLessons()) * 100);
}

function averageScore() {
  if (!quizHistory.length) return 0;
  return Math.round(
    quizHistory.reduce((s, q) => s + q.score, 0) / quizHistory.length,
  );
}

function t(key) {
  return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

/* =====================================================
   LANGUAGE
===================================================== */

function changeLanguage(lang) {
  if (!translations[lang]) lang = "en";
  currentLanguage = lang;
  localStorage.setItem("cm_language", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  if ($("languageSelect")) $("languageSelect").value = lang;

  updateBreadcrumbTitle(
    document.querySelector(".page.active")?.id || "dashboard",
  );

  renderDashboard();
  renderCourses();
  renderLessonList();
  renderLesson();
  renderProgress();
  renderQuizCategories();
}

/* =====================================================
   NAVIGATION
===================================================== */

function updateBreadcrumbTitle(page) {
  const map = {
    dashboard: "dashboard",
    courses: "allCourses",
    lessons: "myLessons",
    practice: "practice",
    quiz: "quiz",
    progress: "progress",
  };

  if ($("breadcrumbTitle"))
    $("breadcrumbTitle").textContent = t(map[page] || "dashboard");
}

function showPage(page) {
  if (!$(page)) return;

  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  $(page).classList.add("active");

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  updateBreadcrumbTitle(page);
  closeSidebar();

  if (page === "dashboard") renderDashboard();
  if (page === "courses") renderCourses();
  if (page === "lessons") {
    renderLessonList();
    renderLesson();
  }
  if (page === "practice") loadCodeLanguage();
  if (page === "quiz") renderQuizCategories();
  if (page === "progress") renderProgress();
}

/* =====================================================
   SIDEBAR
===================================================== */

/* =====================================================
   W3SCHOOLS STYLE HTML SIDEBAR
===================================================== */

const courseSidebarSections = {
  html: [
    {
      title: "HTML Tutorial",
      items: [
        "HTML HOME",
        "HTML Introduction",
        "HTML Editors",
        "HTML Basic",
        "HTML Elements",
        "HTML Attributes",
        "HTML Headings",
        "HTML Paragraphs",
        "HTML Styles",
        "HTML Formatting",
        "HTML Quotations",
        "HTML Comments",
        "HTML Colors",
        "HTML CSS",
        "HTML Links",
        "HTML Images",
        "HTML Tables",
        "HTML Lists",
        "HTML Classes",
        "HTML IDs",
        "HTML Iframes",
        "HTML Layout",
        "HTML Responsive",
        "HTML Semantic",
      ],
    },
    {
      title: "HTML Forms",
      items: [
        "HTML Forms",
        "Form Attributes",
        "Form Elements",
        "Input Types",
        "Input Attributes",
        "Form Validation",
      ],
    },
    {
      title: "HTML Graphics",
      items: ["HTML Canvas", "HTML SVG"],
    },
    {
      title: "HTML Media",
      items: ["HTML Video", "HTML Audio", "HTML YouTube"],
    },
    {
      title: "Web Accessibility",
      items: ["Accessibility", "ARIA", "Keyboard Navigation"],
    },
    {
      title: "Web APIs",
      items: ["Geolocation", "Web Storage", "Web Workers", "Drag and Drop"],
    },
    {
      title: "HTML Advanced",
      items: ["SEO", "Microdata", "Security", "Performance"],
    },
    {
      title: "HTML Certificate",
      items: ["HTML Exam", "HTML Certificate"],
    },
    {
      title: "HTML Examples",
      items: ["HTML Examples", "HTML Quiz", "HTML Exercises", "HTML Projects"],
    },
    {
      title: "HTML References",
      items: [
        "Tag Reference",
        "Attribute Reference",
        "Events",
        "Colors",
        "Entities",
      ],
    },
  ],

  css: [
    {
      title: "CSS Tutorial",
      items: [
        "CSS HOME",
        "CSS Introduction",
        "CSS Syntax",
        "CSS Selectors",
        "CSS Comments",
        "CSS Colors",
        "CSS Backgrounds",
        "CSS Borders",
        "CSS Margins",
        "CSS Padding",
        "CSS Height and Width",
        "CSS Box Model",
        "CSS Outline",
        "CSS Text",
        "CSS Fonts",
        "CSS Icons",
        "CSS Links",
        "CSS Lists",
        "CSS Tables",
        "CSS Display",
        "CSS Position",
        "CSS Z-index",
        "CSS Overflow",
        "CSS Float",
        "CSS Inline-block",
        "CSS Align",
        "CSS Combinators",
        "CSS Pseudo-classes",
        "CSS Pseudo-elements",
        "CSS Opacity",
      ],
    },
    {
      title: "CSS Layout",
      items: [
        "CSS Navigation Bar",
        "CSS Dropdowns",
        "CSS Image Gallery",
        "CSS Grid",
        "CSS Flexbox",
        "CSS Multiple Columns",
        "CSS Responsive Design",
        "CSS Media Queries",
      ],
    },
    {
      title: "CSS Advanced",
      items: [
        "CSS Rounded Corners",
        "CSS Border Images",
        "CSS Gradients",
        "CSS Shadows",
        "CSS Text Effects",
        "CSS Transforms",
        "CSS Transitions",
        "CSS Animations",
        "CSS Variables",
        "CSS Functions",
        "CSS Math Functions",
        "CSS Filters",
        "CSS Blend Modes",
      ],
    },
    {
      title: "CSS Frameworks",
      items: ["Bootstrap", "Tailwind CSS", "CSS Frameworks"],
    },
    {
      title: "CSS Examples",
      items: ["CSS Examples", "CSS Exercises", "CSS Quiz", "CSS Projects"],
    },
    {
      title: "CSS References",
      items: [
        "CSS Properties",
        "CSS Selectors",
        "CSS Functions",
        "CSS Units",
        "CSS Colors",
      ],
    },
    {
      title: "CSS Certificate",
      items: ["CSS Exam", "CSS Certificate"],
    },
  ],

  javascript: [
    {
      title: "JavaScript Tutorial",
      items: [
        "JavaScript HOME",
        "JS Introduction",
        "JS Where To",
        "JS Output",
        "JS Statements",
        "JS Syntax",
        "JS Comments",
        "JS Variables",
        "JS Let",
        "JS Const",
        "JS Operators",
        "JS Arithmetic",
        "JS Assignment",
        "JS Data Types",
        "JS Functions",
        "JS Objects",
        "JS Events",
        "JS Strings",
        "JS String Methods",
        "JS Numbers",
        "JS Number Methods",
        "JS Arrays",
        "JS Array Methods",
        "JS Dates",
        "JS Math",
        "JS Booleans",
        "JS Comparisons",
        "JS Conditions",
        "JS Switch",
        "JS Loops",
        "JS Break",
        "JS Iteration",
        "JS Sets",
        "JS Maps",
      ],
    },
    {
      title: "JavaScript Advanced",
      items: [
        "JS Functions Advanced",
        "JS Scope",
        "JS Hoisting",
        "JS Closures",
        "JS Modules",
        "JS Classes",
        "JS Inheritance",
        "JS JSON",
        "JS Debugging",
        "JS Errors",
        "JS Regular Expressions",
        "JS Strict Mode",
        "JS this Keyword",
        "JS Promises",
        "JS Async Await",
        "JS Fetch API",
      ],
    },
    {
      title: "JavaScript DOM",
      items: [
        "DOM Introduction",
        "DOM Documents",
        "DOM Elements",
        "DOM HTML",
        "DOM CSS",
        "DOM Forms",
        "DOM Events",
        "DOM Navigation",
        "DOM Nodes",
        "DOM Collections",
      ],
    },
    {
      title: "JavaScript Browser BOM",
      items: [
        "JS Window",
        "JS Screen",
        "JS Location",
        "JS History",
        "JS Navigator",
        "JS Popups",
        "JS Timing",
        "JS Cookies",
      ],
    },
    {
      title: "JavaScript Web APIs",
      items: [
        "Web Storage",
        "Web Workers",
        "Canvas API",
        "Geolocation API",
        "Drag and Drop",
        "Clipboard API",
      ],
    },
    {
      title: "JavaScript Examples",
      items: ["JS Examples", "JS Exercises", "JS Quiz", "JS Projects"],
    },
    {
      title: "JavaScript References",
      items: [
        "JS Objects Reference",
        "JS Operators",
        "JS Keywords",
        "JS Events",
      ],
    },
    {
      title: "JavaScript Certificate",
      items: ["JS Exam", "JS Certificate"],
    },
  ],

  php: [
    {
      title: "PHP Tutorial",
      items: [
        "PHP HOME",
        "PHP Introduction",
        "PHP Install",
        "PHP Syntax",
        "PHP Comments",
        "PHP Variables",
        "PHP Echo and Print",
        "PHP Data Types",
        "PHP Strings",
        "PHP Numbers",
        "PHP Casting",
        "PHP Math",
        "PHP Constants",
        "PHP Operators",
        "PHP If Else",
        "PHP Switch",
        "PHP Loops",
        "PHP Functions",
        "PHP Arrays",
        "PHP Associative Arrays",
        "PHP Multidimensional Arrays",
      ],
    },
    {
      title: "PHP Advanced",
      items: [
        "PHP Date",
        "PHP Include",
        "PHP Files",
        "PHP File Upload",
        "PHP Cookies",
        "PHP Sessions",
        "PHP Filters",
        "PHP Error Handling",
        "PHP Exceptions",
        "PHP JSON",
        "PHP Regular Expressions",
        "PHP OOP",
        "PHP Classes",
        "PHP Inheritance",
        "PHP Interfaces",
        "PHP Traits",
        "PHP Namespaces",
      ],
    },
    {
      title: "PHP Database",
      items: [
        "PHP MySQL",
        "PHP Connect Database",
        "PHP Create Database",
        "PHP Create Table",
        "PHP Insert Data",
        "PHP Select Data",
        "PHP Update Data",
        "PHP Delete Data",
        "PHP Prepared Statements",
        "PHP CRUD Project",
      ],
    },
    {
      title: "PHP Security",
      items: [
        "PHP Validation",
        "PHP Password Hashing",
        "PHP SQL Injection",
        "PHP Secure Forms",
      ],
    },
    {
      title: "PHP Examples",
      items: ["PHP Examples", "PHP Exercises", "PHP Quiz", "PHP Projects"],
    },
    {
      title: "PHP References",
      items: [
        "PHP Functions",
        "PHP Keywords",
        "PHP Variables",
        "PHP Array Reference",
      ],
    },
    {
      title: "PHP Certificate",
      items: ["PHP Exam", "PHP Certificate"],
    },
  ],

  python: [
    {
      title: "Python Tutorial",
      items: [
        "Python HOME",
        "Python Introduction",
        "Python Install",
        "Python Syntax",
        "Python Comments",
        "Python Variables",
        "Python Data Types",
        "Python Numbers",
        "Python Casting",
        "Python Strings",
        "Python Booleans",
        "Python Operators",
        "Python Lists",
        "Python Tuples",
        "Python Sets",
        "Python Dictionaries",
        "Python If Else",
        "Python While Loops",
        "Python For Loops",
        "Python Functions",
        "Python Lambda",
        "Python Arrays",
      ],
    },
    {
      title: "Python Advanced",
      items: [
        "Python Classes",
        "Python Objects",
        "Python Inheritance",
        "Python Iterators",
        "Python Polymorphism",
        "Python Scope",
        "Python Modules",
        "Python Dates",
        "Python Math",
        "Python JSON",
        "Python RegEx",
        "Python PIP",
        "Python Try Except",
        "Python File Handling",
        "Python Read Files",
        "Python Write Files",
        "Python Virtual Environment",
      ],
    },
    {
      title: "Python Libraries",
      items: [
        "NumPy Introduction",
        "Pandas Introduction",
        "Matplotlib Introduction",
        "Seaborn Introduction",
        "Scikit-learn Introduction",
      ],
    },
    {
      title: "Python Examples",
      items: [
        "Python Examples",
        "Python Exercises",
        "Python Quiz",
        "Python Projects",
      ],
    },
    {
      title: "Python References",
      items: [
        "Python Built-in Functions",
        "Python Keywords",
        "Python String Methods",
        "Python List Methods",
      ],
    },
    {
      title: "Python Certificate",
      items: ["Python Exam", "Python Certificate"],
    },
  ],

  data: [
    {
      title: "Data Science Tutorial",
      items: [
        "Data Science HOME",
        "Introduction to Data Science",
        "Data Science Workflow",
        "Types of Data",
        "Data Collection",
        "Data Cleaning",
        "Data Preparation",
        "Exploratory Data Analysis",
        "Statistics Fundamentals",
        "Probability",
        "Data Visualization",
        "Data Interpretation",
      ],
    },
    {
      title: "NumPy",
      items: [
        "NumPy Introduction",
        "NumPy Arrays",
        "NumPy Array Indexing",
        "NumPy Array Slicing",
        "NumPy Data Types",
        "NumPy Copy and View",
        "NumPy Shape",
        "NumPy Reshape",
        "NumPy Iterating",
        "NumPy Joining",
        "NumPy Splitting",
        "NumPy Searching",
        "NumPy Sorting",
        "NumPy Random",
        "NumPy Statistics",
      ],
    },
    {
      title: "Pandas",
      items: [
        "Pandas Introduction",
        "Pandas Series",
        "Pandas DataFrames",
        "Pandas Read CSV",
        "Pandas Read JSON",
        "Pandas Data Cleaning",
        "Pandas Empty Cells",
        "Pandas Wrong Data",
        "Pandas Duplicates",
        "Pandas Correlations",
        "Pandas Plotting",
        "Pandas GroupBy",
        "Pandas Merge",
        "Pandas Filtering",
        "Pandas Sorting",
        "Pandas Export Data",
      ],
    },
    {
      title: "Machine Learning",
      items: [
        "Machine Learning Introduction",
        "Linear Regression",
        "Multiple Regression",
        "Train Test Split",
        "Decision Trees",
        "Model Evaluation",
        "Clustering",
        "Classification",
        "Feature Engineering",
      ],
    },
    {
      title: "Data Science Projects",
      items: [
        "Data Analysis Project",
        "Sales Dashboard",
        "Student Performance Analysis",
        "House Price Prediction",
        "Customer Segmentation",
      ],
    },
    {
      title: "Data Science References",
      items: [
        "Statistics Reference",
        "NumPy Reference",
        "Pandas Reference",
        "ML Algorithms",
      ],
    },
    {
      title: "Data Science Certificate",
      items: ["Data Science Exam", "Data Science Certificate"],
    },
  ],
};
function buildSidebar(searchTerm = "") {
  const sidebar = $("courseSidebar");
  if (!sidebar) return;

  const baseCourse = currentCourse.replace("-intermediate", "");
  const sections = courseSidebarSections[baseCourse] || [];
  const query = searchTerm.trim().toLowerCase();

  const filteredSections = sections
    .map((section) => {
      const matchingItems = section.items.filter((item) =>
        item.toLowerCase().includes(query),
      );

      return {
        ...section,
        items: matchingItems,
      };
    })
    .filter((section) => section.items.length > 0);

  const allMatches = [];

  if (query) {
    Object.entries(courseSidebarSections).forEach(([courseId, groups]) => {
      groups.forEach((group) => {
        group.items.forEach((item, itemIndex) => {
          if (
            item.toLowerCase().includes(query) ||
            group.title.toLowerCase().includes(query) ||
            courseId.toLowerCase().includes(query)
          ) {
            allMatches.push({
              topic: item,
              courseId,
              itemIndex,
              groupTitle: group.title,
            });
          }
        });
      });
    });
  }

  sidebar.innerHTML = `
    <div class="html-sidebar">

      <div class="side-label">
        ${query ? "SEARCH RESULTS" : escapeHTML(baseCourse.toUpperCase()) + " TUTORIAL"}
      </div>

      ${
        query
          ? allMatches.length
            ? allMatches
                .map(
                  (item) => `
                <button class="html-sidebar-link search-result"
                        data-topic="${escapeHTML(item.topic)}"
                        data-course="${item.courseId}">
                  <span>${escapeHTML(item.topic)}</span>
                  <small>${escapeHTML(item.courseId.toUpperCase())}</small>
                </button>
              `,
                )
                .join("")
            : `<div class="search-empty">No lessons found for "${escapeHTML(query)}"</div>`
          : filteredSections
              .map(
                (section, index) => `
              <div class="html-sidebar-group">

                <button class="html-sidebar-heading" data-group="${index}">
                  <span>${escapeHTML(section.title)}</span>
                  <span class="sidebar-arrow">⌄</span>
                </button>

                <div class="html-sidebar-items ${index === 0 ? "expanded" : ""}">
                  ${section.items
                    .map(
                      (item, itemIndex) => `
                    <button
                      class="html-sidebar-link"
                      data-topic="${escapeHTML(item)}"
                      data-course="${currentCourse}"
                      data-group="${index}"
                      data-index="${itemIndex}">
                      ${escapeHTML(item)}
                    </button>
                  `,
                    )
                    .join("")}
                </div>

              </div>
            `,
              )
              .join("")
      }

      ${
        query
          ? ""
          : `
            <div class="sidebar-divider"></div>
            <div class="side-label">OTHER COURSES</div>

            ${courses
              .filter((course) => course.id !== currentCourse)
              .map(
                (course) => `
                <button class="nav-item course-nav"
                        data-course="${course.id}">
                  ${escapeHTML(course.name)}
                </button>
              `,
              )
              .join("")}
      `
      }

    </div>
  `;

  sidebar.querySelectorAll(".html-sidebar-heading").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.parentElement;
      const items = group.querySelector(".html-sidebar-items");

      items.classList.toggle("expanded");
      button.classList.toggle("opened");
    });
  });

  sidebar.querySelectorAll(".html-sidebar-link").forEach((button) => {
    button.addEventListener("click", () => {
      const topic = button.dataset.topic;
      const courseId = button.dataset.course;

      if (courseId !== currentCourse) {
        currentCourse = courseId;
        currentLesson = 0;
      }

      openSidebarTopic(topic, courseId);
    });
  });

  sidebar.querySelectorAll(".course-nav").forEach((button) => {
    button.addEventListener("click", () => {
      selectCourse(button.dataset.course);
    });
  });
}
function openSidebarTopic(topic, courseId = currentCourse) {
  currentCourse = courseId;

  const baseCourse = currentCourse.replace("-intermediate", "");

  const subject = subjects.find((s) => s.id === baseCourse);

  const sampleCode = examples[baseCourse]?.[0] || "";

  showPage("lessons");

  $("lessonCategory").textContent = subject?.name || baseCourse;

  $("lessonNumber").textContent = "LEARNING TOPIC";

  $("lessonTitle").textContent = topic;

  $("lessonMeta").textContent =
    (subject?.name || baseCourse) + " · Interactive Learning";

  $("lessonBody").innerHTML = `
        <p>
            Welcome to ${escapeHTML(topic)}.
            Learn programming step by step with practical examples.
        </p>

        <h3>${escapeHTML(topic)}</h3>

        <p>
            Understand the concepts, explore the syntax,
            and practice writing your own code.
        </p>

        <h3>Code Example</h3>

        <pre><code>${escapeHTML(sampleCode)}</code></pre>

        <div class="lesson-tip">
            Practice this example and experiment with your code.
        </div>
    `;

  renderLessonList();
  buildSidebar();
}
function selectCourse(id) {
  const course = courses.find((c) => c.id === id);
  if (!course) return;

  currentCourse = id;
  currentLesson = 0;

  if ($("lessonCourseSelect")) {
    $("lessonCourseSelect").value = id;
  }

  buildSidebar();

  showPage("lessons");

  renderLessonList();
  renderLesson();
}

function renderDashboard() {
  if (!$("statCourses")) return;

  $("statCourses").textContent = courses.length;
  $("statLessons").textContent = completedCount();
  $("statScore").textContent = averageScore() + "%";
  $("statProgress").textContent = overallProgress() + "%";

  if ($("continueList")) {
    $("continueList").innerHTML = courses
      .slice(0, 5)
      .map(
        (c) => `
            <div class="continue-item" onclick="selectCourse('${c.id}')">
                <div class="mini-course">${c.short}</div>
                <div class="continue-info">
                    <strong>${c.name}</strong>
                    <small>${getCourseProgress(c.id)}% completed</small>
                </div>
                <div class="continue-progress">
                    <span style="width:${getCourseProgress(c.id)}%"></span>
                </div>
            </div>
        `,
      )
      .join("");
  }

  if ($("dashboardCourses")) {
    $("dashboardCourses").innerHTML = courses
      .slice(0, 3)
      .map(courseCard)
      .join("");
  }
}

/* =====================================================
   COURSE CARDS
===================================================== */

function courseCard(c) {
  return `
    <article class="course-card">
        <div class="course-top">
            <div class="course-code" style="--course-color:${c.color}">
                ${c.short}
            </div>
            <span class="course-level">${c.level}</span>
        </div>
        <h3>${c.name}</h3>
        <p>${c.description}</p>
        <div class="course-meta">
            <span>${c.lessons.length} ${t("lessons")}</span>
            <span>${getCourseProgress(c.id)}% complete</span>
        </div>
        <div class="progress-track">
            <div class="progress-fill" style="width:${getCourseProgress(c.id)}%"></div>
        </div>
        <button class="primary-btn" onclick="selectCourse('${c.id}')">
            ${t("startLearning")}
        </button>
    </article>`;
}

function renderCourses() {
  if (!$("allCoursesGrid")) return;

  const search = $("courseSearch")?.value.toLowerCase() || "";
  const level = $("levelFilter")?.value || "all";

  const filtered = courses.filter(
    (c) =>
      (c.name.toLowerCase().includes(search) ||
        c.description.toLowerCase().includes(search)) &&
      (level === "all" || c.level === level),
  );

  $("allCoursesGrid").innerHTML = filtered.length
    ? filtered.map(courseCard).join("")
    : `<p>${t("noResults")}</p>`;
}

/* =====================================================
   LESSON SELECT
===================================================== */

function buildLessonSelect() {
  if (!$("lessonCourseSelect")) return;

  $("lessonCourseSelect").innerHTML = courses
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");

  $("lessonCourseSelect").value = currentCourse;

  $("lessonCourseSelect").addEventListener("change", (e) => {
    currentCourse = e.target.value;
    currentLesson = 0;
    renderLessonList();
    renderLesson();
  });
}

/* =====================================================
   LESSON SYSTEM
===================================================== */

function getLessonContent() {
  return (
    lessonContents[currentCourse]?.[currentLesson] || {
      intro: "Lesson content is being prepared.",
      heading: "Lesson Information",
      points: [],
      code: "",
      explanation: t("noLessons"),
    }
  );
}

function escapeHTML(str) {
  return String(str).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function renderLessonList() {
  if (!$("lessonList")) return;

  const course = courses.find((c) => c.id === currentCourse);
  if (!course) return;

  if ($("lessonCourseSelect")) $("lessonCourseSelect").value = currentCourse;

  $("lessonList").innerHTML = course.lessons
    .map((lesson, i) => {
      const done = !!progress[currentCourse + "-" + i];

      return `
        <button class="lesson-list-item ${i === currentLesson ? "active" : ""}"
            onclick="openLesson(${i})">
            ${done ? "✓ " : ""}
            ${String(i + 1).padStart(2, "0")}. ${lesson}
            <small>${course.level} · ${10 + i * 3} min</small>
        </button>`;
    })
    .join("");
}

function openLesson(index) {
  const course = courses.find((c) => c.id === currentCourse);
  if (!course || index < 0 || index >= course.lessons.length) return;

  currentLesson = index;
  renderLessonList();
  renderLesson();
}

function renderLesson() {
  const course = courses.find((c) => c.id === currentCourse);
  if (!course || !$("lessonBody")) return;

  const content = getLessonContent();

  $("lessonCategory").textContent = course.name;
  $("lessonNumber").textContent =
    "LESSON " + String(currentLesson + 1).padStart(2, "0");
  $("lessonTitle").textContent = course.lessons[currentLesson];
  $("lessonMeta").textContent =
    course.level + " · " + (10 + currentLesson * 3) + " min";

  $("lessonBody").innerHTML = `
        <p>${escapeHTML(content.intro)}</p>
        <h3>${escapeHTML(content.heading)}</h3>
        <ul>${content.points.map((p) => `<li>${escapeHTML(p)}</li>`).join("")}</ul>
        <h3>Code Example</h3>
        <pre><code>${escapeHTML(content.code)}</code></pre>
        <div class="lesson-tip">${escapeHTML(content.explanation)}</div>
    `;

  const done = !!progress[currentCourse + "-" + currentLesson];

  if ($("completeBtn")) {
    $("completeBtn").textContent = done
      ? t("completedButton")
      : t("markComplete");
    $("completeBtn").disabled = done;
    $("completeBtn").style.opacity = done ? ".65" : "1";
  }
}

function completeLesson() {
  progress[currentCourse + "-" + currentLesson] = true;
  saveProgress();
  renderLesson();
  renderLessonList();
  renderDashboard();
  renderProgress();
}

function nextLesson() {
  const course = courses.find((c) => c.id === currentCourse);
  if (course && currentLesson < course.lessons.length - 1)
    openLesson(currentLesson + 1);
}

function previousLesson() {
  if (currentLesson > 0) openLesson(currentLesson - 1);
}

/* =====================================================
   CODE PRACTICE
===================================================== */

const codeTemplates = {
  html: `<!DOCTYPE html>
<html>
<body>
<h1>Hello Konkla!</h1>
<p>My first website.</p>
<button onclick="alert('Welcome!')">Click Me</button>
</body>
</html>`,

  css: `<!DOCTYPE html>
<html>
<head>
<style>
body{
background:#10152a;
color:white;
font-family:Arial;
padding:40px;
}
h1{color:#a48bff}
button{padding:12px;background:#8065dc;color:white}
</style>
</head>
<body>
<h1>CSS Practice</h1>
<button>Click Me</button>
</body>
</html>`,

  javascript: `<!DOCTYPE html>
<body>
<h1 id="title">JavaScript Practice</h1>
<button onclick="changeText()">Change</button>
<script>
function changeText(){
document.getElementById("title").textContent="JavaScript Works!";
}
<\/script>
</body>`,

  php: `<?php
$name="Sothearith";
echo "Hello ".$name;
?>`,

  python: `name="Sothearith"
print("Hello",name)
for i in range(1,6):
    print(i)`,

  data: `import pandas as pd
import numpy as np

scores=[80,90,85,95,75]
print("Average:",np.mean(scores))`,
};

function loadCodeLanguage() {
  if (!$("practiceLanguage") || !$("codeEditor")) return;

  const lang = $("practiceLanguage").value;
  const saved = localStorage.getItem("cm_code_" + lang);

  $("editorLanguage").textContent = lang.toUpperCase();
  $("codeEditor").value = saved !== null ? saved : codeTemplates[lang];

  if (["html", "css", "javascript"].includes(lang)) runCode();
  else showRuntime(lang);
}

function runCode() {
  if (!$("codeEditor") || !$("practiceLanguage") || !$("codeOutput")) return;

  const lang = $("practiceLanguage").value;
  const code = $("codeEditor").value;

  if (["html", "css", "javascript"].includes(lang)) {
    $("codeOutput").srcdoc = code;
  } else {
    showRuntime(lang);
  }

  localStorage.setItem("cm_code_" + lang, code);
}

function showRuntime(lang) {
  if (!$("codeOutput")) return;

  $("codeOutput").srcdoc = `
    <body style="font-family:Arial;padding:25px;color:#333">
        <h2>${lang.toUpperCase()} Runtime Required</h2>
        <p>Use XAMPP for PHP or install Python to execute Python and Data Science code.</p>
    </body>`;
}

function resetCode() {
  const lang = $("practiceLanguage")?.value;
  if (!lang) return;

  $("codeEditor").value = codeTemplates[lang];
  localStorage.removeItem("cm_code_" + lang);
  runCode();
}

/* =====================================================
   QUIZ
===================================================== */

function renderQuizCategories() {
  if (!$("quizCategories")) return;

  $("quizCategories").innerHTML = courses
    .map(
      (c) => `
        <button class="quiz-category ${selectedQuizCourse === c.id ? "active" : ""}"
            onclick="selectQuizCategory('${c.id}')">
            ${c.name}
        </button>
    `,
    )
    .join("");
}

function selectQuizCategory(id) {
  if (!quizzes[id]) return;
  selectedQuizCourse = id;
  quitQuiz();
  renderQuizCategories();
}

function startQuiz() {
  quizQuestions = [...(quizzes[selectedQuizCourse] || [])];
  if (!quizQuestions.length) return;

  quizIndex = 0;
  quizScore = 0;
  selectedAnswer = null;
  answerChecked = false;

  $("quizStart")?.classList.add("hidden");
  $("quizResult")?.classList.add("hidden");
  $("quizQuestion")?.classList.remove("hidden");

  renderQuestion();
}

function renderQuestion() {
  const q = quizQuestions[quizIndex];
  if (!q) return;

  $("questionCounter").textContent =
    `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  $("questionProgress").textContent =
    Math.round(((quizIndex + 1) / quizQuestions.length) * 100) + "%";
  $("quizProgressFill").style.width =
    ((quizIndex + 1) / quizQuestions.length) * 100 + "%";
  $("questionText").textContent = q.q;

  $("answerOptions").innerHTML = q.options
    .map(
      (option, i) => `
        <button class="answer-option ${selectedAnswer === i ? "selected" : ""}"
            onclick="chooseAnswer(${i})" ${answerChecked ? "disabled" : ""}>
            ${String.fromCharCode(65 + i)}. ${escapeHTML(option)}
        </button>
    `,
    )
    .join("");

  $("answerFeedback").textContent = "";
  $("submitAnswerBtn").textContent = t("checkAnswer");
  $("submitAnswerBtn").disabled = false;
}

function chooseAnswer(index) {
  if (answerChecked) return;
  selectedAnswer = index;

  document.querySelectorAll(".answer-option").forEach((btn, i) => {
    btn.classList.toggle("selected", i === index);
  });
}

function submitAnswer() {
  if (selectedAnswer === null) {
    $("answerFeedback").textContent = t("selectAnswer");
    return;
  }

  if (answerChecked) {
    quizIndex++;

    if (quizIndex >= quizQuestions.length) finishQuiz();
    else {
      selectedAnswer = null;
      answerChecked = false;
      renderQuestion();
    }
    return;
  }

  const question = quizQuestions[quizIndex];
  answerChecked = true;

  const correct = selectedAnswer === question.answer;
  if (correct) quizScore++;

  document.querySelectorAll(".answer-option").forEach((btn, i) => {
    btn.disabled = true;
    if (i === question.answer) btn.classList.add("correct");
    if (i === selectedAnswer && !correct) btn.classList.add("wrong");
  });

  $("answerFeedback").textContent = correct ? t("correct") : t("incorrect");
  $("submitAnswerBtn").textContent =
    quizIndex === quizQuestions.length - 1 ? "Finish Quiz" : t("next");
}

function finishQuiz() {
  const score = Math.round((quizScore / quizQuestions.length) * 100);

  quizHistory.push({
    course: selectedQuizCourse,
    score,
    date: new Date().toISOString(),
  });

  saveProgress();

  $("quizQuestion").classList.add("hidden");
  $("quizResult").classList.remove("hidden");
  $("resultScore").textContent = quizScore + "/" + quizQuestions.length;
  $("resultMessage").textContent = score >= 60 ? t("passed") : t("failed");

  renderDashboard();
  renderProgress();
}

function quitQuiz() {
  $("quizQuestion")?.classList.add("hidden");
  $("quizResult")?.classList.add("hidden");
  $("quizStart")?.classList.remove("hidden");
}

/* =====================================================
   PROGRESS
===================================================== */

function renderProgress() {
  if (!$("courseProgressList")) return;

  $("progressLessons").textContent = completedCount();
  $("progressAttempts").textContent = quizHistory.length;
  $("progressAverage").textContent = averageScore() + "%";
  $("progressOverall").textContent = overallProgress() + "%";

  $("courseProgressList").innerHTML = courses
    .map(
      (c) => `
        <div class="progress-course">
            <div class="progress-course-top">
                <strong>${c.name}</strong>
                <span>${getCourseProgress(c.id)}%</span>
            </div>
            <div class="progress-track">
                <div class="progress-fill" style="width:${getCourseProgress(c.id)}%"></div>
            </div>
        </div>
    `,
    )
    .join("");
}

/* =====================================================
   MOBILE SIDEBAR
===================================================== */

function openSidebar() {
  $("sidebar")?.classList.add("open");
  $("overlay")?.classList.add("show");
}

function closeSidebar() {
  $("sidebar")?.classList.remove("open");
  $("overlay")?.classList.remove("show");
}

/* =====================================================
   ADMIN PROFILE
===================================================== */

let adminImage = "";

function openAdminProfile() {
  const admin = safeJSON("cm_admin_profile", {});

  if (!$("adminNameInput")) return;

  $("adminNameInput").value = admin.name || "Administrator";
  $("adminEmailInput").value = admin.email || "";
  $("adminRoleInput").value = admin.role || "Administrator";

  adminImage = admin.image || "";

  $("adminPreviewImage").src =
    adminImage ||
    "https://ui-avatars.com/api/?name=Admin&background=8065dc&color=fff";

  $("adminModal")?.classList.add("show");
}

function closeAdminProfile() {
  $("adminModal")?.classList.remove("show");
}

function saveAdminProfile() {
  const name = $("adminNameInput")?.value.trim();
  const email = $("adminEmailInput")?.value.trim();
  const role = $("adminRoleInput")?.value.trim();

  if (!name) return alert("Please enter administrator name.");

  const admin = {
    name,
    email,
    role: role || "Administrator",
    image: adminImage,
  };

  try {
    localStorage.setItem("cm_admin_profile", JSON.stringify(admin));
  } catch {
    return alert("Unable to save profile image. Try a smaller image.");
  }

  updateAdminProfile();
  closeAdminProfile();
  alert("Administrator profile saved!");
}

function updateAdminProfile() {
  const admin = safeJSON("cm_admin_profile", {});
  const image =
    admin.image ||
    "https://ui-avatars.com/api/?name=Admin&background=8065dc&color=fff";

  if ($("adminSidebarImage")) $("adminSidebarImage").src = image;
  if ($("adminSidebarName"))
    $("adminSidebarName").textContent = admin.name || "Administrator";
  if ($("adminSidebarRole"))
    $("adminSidebarRole").textContent = admin.role || "Administrator";
}

$("adminImageInput")?.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) return alert("Please choose an image.");
  if (file.size > 2 * 1024 * 1024) {
    alert("Image must be smaller than 2MB.");
    e.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = (event) => {
    adminImage = event.target.result;
    if ($("adminPreviewImage")) $("adminPreviewImage").src = adminImage;
  };

  reader.readAsDataURL(file);
});
function setupEvents() {
  $("languageSelect")?.addEventListener("change", (e) =>
    changeLanguage(e.target.value),
  );
  $("courseSearch")?.addEventListener("input", renderCourses);
  $("sidebarSearch")?.addEventListener("input", (e) => {
    buildSidebar(e.target.value);
  });
  $("levelFilter")?.addEventListener("change", renderCourses);
  $("practiceLanguage")?.addEventListener("change", loadCodeLanguage);
  $("menuBtn")?.addEventListener("click", openSidebar);
  $("overlay")?.addEventListener("click", closeSidebar);

  $("codeEditor")?.addEventListener("input", () => {
    const lang = $("practiceLanguage")?.value;
    if (lang) localStorage.setItem("cm_code_" + lang, $("codeEditor").value);
  });
}

/* =====================================================
   INITIALIZATION
===================================================== */

function initializeApp() {
  setupEvents();
  buildSidebar();
  buildLessonSelect();

  renderDashboard();
  renderCourses();
  renderLessonList();
  renderLesson();
  renderQuizCategories();
  renderProgress();

  if ($("practiceLanguage")) {
    $("practiceLanguage").value = "html";
    loadCodeLanguage();
  }

  updateAdminProfile();
  changeLanguage(currentLanguage);
  showPage("dashboard");

  console.log("Konkla Academy initialized successfully.");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
// PAGE LOADING
window.addEventListener("load", () => {
    const loader = document.getElementById("pageLoader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 500);
    }
});

/* =====================================================
   KON KLA ADMIN MODULE
   Frontend Demo - LocalStorage
===================================================== */

const ADMIN_STUDENTS_KEY = "cm_admin_students";
const ADMIN_ACTIVITY_KEY = "cm_admin_activity";

let adminStudents = safeJSON(ADMIN_STUDENTS_KEY, []);
let adminActivities = safeJSON(ADMIN_ACTIVITY_KEY, []);

function adminSaveStudents() {
    localStorage.setItem(ADMIN_STUDENTS_KEY, JSON.stringify(adminStudents));
}

function adminLog(message) {
    adminActivities.unshift({
        message,
        date: new Date().toLocaleString()
    });

    adminActivities = adminActivities.slice(0, 20);

    localStorage.setItem(
        ADMIN_ACTIVITY_KEY,
        JSON.stringify(adminActivities)
    );
}

function adminEscape(value) {
    return escapeHTML(String(value ?? ""));
}

/* CREATE ADMIN PAGE */

function setupKonklaAdmin() {
    const nav = document.querySelector(".side-nav");

    if (nav && !document.getElementById("adminNavButton")) {
        const adminButton = document.createElement("button");

        adminButton.id = "adminNavButton";
        adminButton.className = "nav-item admin-nav";
        adminButton.dataset.page = "admin";
        adminButton.innerHTML = "<span>⚙ Admin Dashboard</span>";
        adminButton.onclick = () => showPage("admin");

        nav.appendChild(adminButton);
    }

    const content = document.querySelector(".content");

    if (content && !document.getElementById("admin")) {
        const adminPage = document.createElement("section");

        adminPage.className = "page";
        adminPage.id = "admin";

        adminPage.innerHTML = `
            <div class="admin-welcome">
                <div class="eyebrow">KON KLA ACADEMY / ADMINISTRATION</div>
                <h1>Administrator Dashboard</h1>
                <p>Manage your learning platform and monitor learning activities.</p>
                <button class="primary-btn" onclick="openAdminProfile()">
                    Edit Admin Profile
                </button>
            </div>

            <div class="admin-grid">
                <div class="admin-stat">
                    <span>Total Courses</span>
                    <h2 id="adminTotalCourses">0</h2>
                </div>

                <div class="admin-stat">
                    <span>Total Lessons</span>
                    <h2 id="adminTotalLessons">0</h2>
                </div>

                <div class="admin-stat">
                    <span>Completed Lessons</span>
                    <h2 id="adminCompletedLessons">0</h2>
                </div>

                <div class="admin-stat">
                    <span>Quiz Attempts</span>
                    <h2 id="adminQuizAttempts">0</h2>
                </div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Admin Profile</h3>
                    <button class="primary-btn" onclick="openAdminProfile()">
                        Edit Profile
                    </button>
                </div>

                <div class="admin-profile-card">
                    <img id="adminDashboardImage" src="" alt="Admin">
                    <div>
                        <h3 id="adminDashboardName">Administrator</h3>
                        <p id="adminDashboardEmail">No email added</p>
                        <span class="admin-badge" id="adminDashboardRole">
                            Administrator
                        </span>
                    </div>
                </div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Course Management</h3>
                    <span class="admin-badge">Course Overview</span>
                </div>

                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Level</th>
                                <th>Lessons</th>
                                <th>Progress</th>
                            </tr>
                        </thead>
                        <tbody id="adminCourseTable"></tbody>
                    </table>
                </div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Student Management</h3>
                    <button class="primary-btn" onclick="adminAddStudent()">
                        + Add Student
                    </button>
                </div>

                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="adminStudentTable"></tbody>
                    </table>
                </div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Learning Reports</h3>
                </div>

                <div class="admin-grid">
                    <div class="admin-stat">
                        <span>Average Quiz Score</span>
                        <h2 id="adminAverageScore">0%</h2>
                    </div>

                    <div class="admin-stat">
                        <span>Overall Learning Progress</span>
                        <h2 id="adminOverallProgress">0%</h2>
                    </div>
                </div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Recent Activity</h3>
                    <button class="admin-small-btn" onclick="adminClearActivity()">
                        Clear Activity
                    </button>
                </div>

                <div id="adminActivityList"></div>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-header">
                    <h3>Platform Settings</h3>
                </div>

                <p style="color:#a9c1b3;margin-bottom:15px;font-size:12px;">
                    Change your website language using the selector in the top navigation.
                </p>

                <button class="secondary-btn" onclick="changeLanguage('en')">
                    English
                </button>

                <button class="secondary-btn" onclick="changeLanguage('km')">
                    ភាសាខ្មែរ
                </button>

                <button class="admin-small-btn delete" onclick="adminResetDemo()">
                    Reset Admin Demo Data
                </button>
            </div>
        `;

        const footer = content.querySelector(".footer");
        content.insertBefore(adminPage, footer);
    }

    adminCreateProfileModal();
    adminAttachImageUpload();
    updateAdminProfile();
    renderAdminDashboard();
}

/* PROFILE MODAL */

function adminCreateProfileModal() {
    if (document.getElementById("adminModal")) return;

    const modal = document.createElement("div");

    modal.className = "admin-modal";
    modal.id = "adminModal";

    modal.innerHTML = `
        <div class="admin-modal-content">
            <h2>Administrator Profile</h2>

            <div style="text-align:center;">
                <img id="adminPreviewImage"
                     src="https://ui-avatars.com/api/?name=Admin&background=14532d&color=fff"
                     alt="Admin Preview">

                <div>
                    <label for="adminImageInput" class="secondary-btn">
                        Upload Photo
                    </label>
                    <input id="adminImageInput" type="file"
                           accept="image/*" hidden>
                </div>
            </div>

            <div class="admin-form">
                <div>
                    <label>Administrator Name</label>
                    <input id="adminNameInput" type="text"
                           placeholder="Enter your name">
                </div>

                <div>
                    <label>Email</label>
                    <input id="adminEmailInput" type="email"
                           placeholder="Enter your email">
                </div>

                <div>
                    <label>Role</label>
                    <input id="adminRoleInput" type="text"
                           placeholder="Administrator">
                </div>
            </div>

            <div class="admin-modal-actions">
                <button class="secondary-btn" onclick="closeAdminProfile()">
                    Cancel
                </button>

                <button class="primary-btn" onclick="saveAdminProfile()">
                    Save Profile
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeAdminProfile();
    });
}

function adminAttachImageUpload() {
    const input = document.getElementById("adminImageInput");

    if (!input || input.dataset.ready) return;

    input.dataset.ready = "true";

    input.addEventListener("change", (event) => {
        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please choose an image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Image must be smaller than 2MB.");
            input.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            adminImage = e.target.result;

            const preview = document.getElementById("adminPreviewImage");

            if (preview) preview.src = adminImage;
        };

        reader.readAsDataURL(file);
    });
}

/* SAVE PROFILE */

function adminRenderProfile() {
    const admin = safeJSON("cm_admin_profile", {});

    const image = admin.image ||
        "https://ui-avatars.com/api/?name=Admin&background=14532d&color=fff";

    const name = admin.name || "Administrator";
    const email = admin.email || "No email added";
    const role = admin.role || "Administrator";

    const imageElement = document.getElementById("adminDashboardImage");
    const nameElement = document.getElementById("adminDashboardName");
    const emailElement = document.getElementById("adminDashboardEmail");
    const roleElement = document.getElementById("adminDashboardRole");

    if (imageElement) imageElement.src = image;
    if (nameElement) nameElement.textContent = name;
    if (emailElement) emailElement.textContent = email;
    if (roleElement) roleElement.textContent = role;
}

/* DASHBOARD */

function renderAdminDashboard() {
    if (!document.getElementById("admin")) return;

    const set = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    set("adminTotalCourses", courses.length);
    set("adminTotalLessons", totalLessons());
    set("adminCompletedLessons", completedCount());
    set("adminQuizAttempts", quizHistory.length);
    set("adminAverageScore", averageScore() + "%");
    set("adminOverallProgress", overallProgress() + "%");

    adminRenderProfile();
    adminRenderCourses();
    adminRenderStudents();
    adminRenderActivity();
}

function adminRenderCourses() {
    const table = document.getElementById("adminCourseTable");
    if (!table) return;

    table.innerHTML = courses.map(course => `
        <tr>
            <td>${adminEscape(course.name)}</td>
            <td>${adminEscape(course.level)}</td>
            <td>${course.lessons.length}</td>
            <td>${getCourseProgress(course.id)}%</td>
        </tr>
    `).join("");
}

/* STUDENTS */

function adminRenderStudents() {
    const table = document.getElementById("adminStudentTable");
    if (!table) return;

    if (!adminStudents.length) {
        table.innerHTML = `
            <tr>
                <td colspan="4" class="admin-empty">
                    No students added yet. Click Add Student to begin.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = adminStudents.map((student, index) => `
        <tr>
            <td>${adminEscape(student.name)}</td>
            <td>${adminEscape(student.email)}</td>
            <td>${adminEscape(student.course)}</td>
            <td>
                <div class="admin-actions">
                    <button class="admin-small-btn"
                        onclick="adminEditStudent(${index})">
                        Edit
                    </button>

                    <button class="admin-small-btn delete"
                        onclick="adminDeleteStudent(${index})">
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}

function adminAddStudent() {
    const name = prompt("Enter student name:");
    if (name === null) return;

    if (!name.trim()) {
        alert("Please enter a student name.");
        return;
    }

    const email = prompt("Enter student email:");
    if (email === null) return;

    const course = prompt("Enter course name:", "HTML");
    if (course === null) return;

    adminStudents.push({
        name: name.trim(),
        email: email.trim(),
        course: course.trim()
    });

    adminSaveStudents();
    adminLog("Added student: " + name.trim());

    adminRenderStudents();
    adminRenderActivity();
}

function adminEditStudent(index) {
    const student = adminStudents[index];
    if (!student) return;

    const name = prompt("Edit student name:", student.name);
    if (name === null) return;

    if (!name.trim()) return alert("Name cannot be empty.");

    const email = prompt("Edit student email:", student.email);
    if (email === null) return;

    const course = prompt("Edit student course:", student.course);
    if (course === null) return;

    adminStudents[index] = {
        name: name.trim(),
        email: email.trim(),
        course: course.trim()
    };

    adminSaveStudents();
    adminLog("Updated student: " + name.trim());

    adminRenderStudents();
    adminRenderActivity();
}

function adminDeleteStudent(index) {
    const student = adminStudents[index];
    if (!student) return;

    if (!confirm("Delete student " + student.name + "?")) return;

    adminStudents.splice(index, 1);
    adminSaveStudents();

    adminLog("Deleted student: " + student.name);

    adminRenderStudents();
    adminRenderActivity();
}

/* ACTIVITY */

function adminRenderActivity() {
    const list = document.getElementById("adminActivityList");
    if (!list) return;

    if (!adminActivities.length) {
        list.innerHTML = `
            <div class="admin-empty">
                No recent admin activity.
            </div>
        `;
        return;
    }

    list.innerHTML = adminActivities.map(item => `
        <div class="admin-activity">
            <strong>${adminEscape(item.message)}</strong>
            <div style="color:#829b8d;margin-top:4px;">
                ${adminEscape(item.date)}
            </div>
        </div>
    `).join("");
}

function adminClearActivity() {
    if (!confirm("Clear all admin activity?")) return;

    adminActivities = [];
    localStorage.setItem(ADMIN_ACTIVITY_KEY, "[]");

    adminRenderActivity();
}

function adminResetDemo() {
    if (!confirm("Reset student and activity demo data?")) return;

    adminStudents = [];
    adminActivities = [];

    adminSaveStudents();

    localStorage.setItem(ADMIN_ACTIVITY_KEY, "[]");

    renderAdminDashboard();
}

/* EXTEND EXISTING NAVIGATION */

const originalShowPage = showPage;

showPage = function(page) {
    originalShowPage(page);

    if (page === "admin") {
        renderAdminDashboard();
    }
};

/* EXTEND PROFILE SAVE */

const originalSaveAdminProfile = saveAdminProfile;

saveAdminProfile = function() {
    originalSaveAdminProfile();

    adminLog("Updated administrator profile");

    renderAdminDashboard();
};

/* START ADMIN MODULE */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupKonklaAdmin);
} else {
    setupKonklaAdmin();
}
