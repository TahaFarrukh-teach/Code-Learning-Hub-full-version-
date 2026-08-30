// =====================================================
// CODE LEARNING HUB
// Made by TahaFarrukh-teach
// =====================================================

const exercises = {

    // =================================================
    // PYTHON
    // =================================================

    Python: [

        {
            title: "Create a Variable",
            question: "Create a variable called name and store the value Taha in it.",
            hint: 'Use: name = "Taha"',
            answer: 'name = "Taha"',
            output: "Variable created successfully!",
            explanation: "A variable stores information. In Python, you can create one using the = sign."
        },

        {
            title: "Print a Message",
            question: 'Print the message "Hello World".',
            hint: 'Use print("Hello World")',
            answer: 'print("Hello World")',
            output: "Hello World",
            explanation: "The print() function displays information on the screen."
        },

        {
            title: "Create a Number",
            question: "Create a variable called age and store the number 13.",
            hint: "Use age = 13",
            answer: "age = 13",
            output: "age = 13",
            explanation: "Numbers can be stored directly in Python variables."
        },

        {
            title: "Add Two Numbers",
            question: "Create x = 10 and y = 20, then print their sum.",
            hint: "Use print(x + y)",
            answer: "x = 10\ny = 20\nprint(x + y)",
            output: "30",
            explanation: "The + operator adds two numbers together."
        },

        {
            title: "Create a List",
            question: 'Create a list called fruits containing "apple", "mango", and "orange".',
            hint: 'Lists use square brackets: ["apple", "mango"]',
            answer: 'fruits = ["apple", "mango", "orange"]',
            output: "['apple', 'mango', 'orange']",
            explanation: "A list stores multiple values inside square brackets."
        },

        {
            title: "Create a Tuple",
            question: 'Create a tuple called colors containing "red", "blue", and "green".',
            hint: 'Tuples use round brackets.',
            answer: 'colors = ("red", "blue", "green")',
            output: "('red', 'blue', 'green')",
            explanation: "A tuple stores multiple values and normally cannot be changed after creation."
        },

        {
            title: "Create a Set",
            question: "Create a set called numbers containing 1, 2, and 3.",
            hint: "Sets use curly brackets.",
            answer: "numbers = {1, 2, 3}",
            output: "{1, 2, 3}",
            explanation: "A set stores unique values inside curly brackets."
        },

        {
            title: "Create a Dictionary",
            question: 'Create a dictionary called student with name "Taha" and age 13.',
            hint: 'Use key:value pairs.',
            answer: 'student = {"name": "Taha", "age": 13}',
            output: "{'name': 'Taha', 'age': 13}",
            explanation: "Dictionaries store information using keys and values."
        },

        {
            title: "Use an If Statement",
            question: "Create age = 13 and print Adult if age is 18 or more.",
            hint: "Use if age >= 18:",
            answer: 'age = 13\nif age >= 18:\n    print("Adult")',
            output: "No output because age is less than 18.",
            explanation: "An if statement runs code only when a condition is true."
        },

        {
            title: "Use a For Loop",
            question: "Use a for loop to print the numbers 1, 2, and 3.",
            hint: "Try range(1, 4).",
            answer: "for i in range(1, 4):\n    print(i)",
            output: "1\n2\n3",
            explanation: "A for loop repeats code for each value in a sequence."
        }

    ],


    // =================================================
    // HTML
    // =================================================

    HTML: [

        {
            title: "Create a Heading",
            question: "Create an H1 heading that says Hello World.",
            hint: "Use <h1>...</h1>",
            answer: "<h1>Hello World</h1>",
            output: "Hello World",
            explanation: "The h1 element creates the largest main heading."
        },

        {
            title: "Create a Paragraph",
            question: "Create a paragraph that says Welcome to my website.",
            hint: "Use the p element.",
            answer: "<p>Welcome to my website.</p>",
            output: "Welcome to my website.",
            explanation: "The p element is used for paragraphs."
        },

        {
            title: "Create a Link",
            question: 'Create a link to https://example.com with the text Visit Website.',
            hint: 'Use <a href="...">...</a>',
            answer: '<a href="https://example.com">Visit Website</a>',
            output: "Link created.",
            explanation: "The a element creates hyperlinks."
        },

        {
            title: "Add an Image",
            question: 'Create an image using the file "logo.png".',
            hint: 'Use <img src="logo.png">',
            answer: '<img src="logo.png" alt="Logo">',
            output: "Image element created.",
            explanation: "The img element displays an image on a webpage."
        },

        {
            title: "Create an Unordered List",
            question: "Create a list containing Apple, Mango, and Orange.",
            hint: "Use ul and li.",
            answer: "<ul>\n<li>Apple</li>\n<li>Mango</li>\n<li>Orange</li>\n</ul>",
            output: "Apple\nMango\nOrange",
            explanation: "ul creates an unordered list and li creates each list item."
        },

        {
            title: "Create a Button",
            question: 'Create a button that says Click Me.',
            hint: "Use the button element.",
            answer: "<button>Click Me</button>",
            output: "Click Me",
            explanation: "The button element creates a clickable button."
        },

        {
            title: "Create a Form",
            question: "Create a form containing an input box.",
            hint: "Use form and input.",
            answer: '<form>\n<input type="text">\n</form>',
            output: "Form created.",
            explanation: "Forms allow users to enter information."
        },

        {
            title: "Create a Table",
            question: "Create a table with one row containing Name and Age.",
            hint: "Use table, tr and th.",
            answer: "<table>\n<tr>\n<th>Name</th>\n<th>Age</th>\n</tr>\n</table>",
            output: "Name | Age",
            explanation: "Tables organize information into rows and columns."
        },

        {
            title: "Add a Video",
            question: "Create a video element with controls.",
            hint: "Use the video element and controls attribute.",
            answer: "<video controls></video>",
            output: "Video element created.",
            explanation: "The video element allows videos to be displayed on a webpage."
        },

        {
            title: "Create a Complete Page",
            question: "Create a basic HTML document with html, head, title, body and h1.",
            hint: "Start with <!DOCTYPE html>.",
            answer: "<!DOCTYPE html>\n<html>\n<head>\n<title>My Page</title>\n</head>\n<body>\n<h1>Hello World</h1>\n</body>\n</html>",
            output: "HTML document created.",
            explanation: "A basic HTML page has a document structure containing head and body sections."
        }

    ],


    // =================================================
    // CSS
    // =================================================

    CSS: [

        {
            title: "Change Text Color",
            question: "Make all paragraph text blue.",
            hint: "Use p { color: blue; }",
            answer: "p {\n    color: blue;\n}",
            output: "Paragraph text is now blue.",
            explanation: "The color property changes the color of text."
        },

        {
            title: "Change Background",
            question: "Make the body background lightblue.",
            hint: "Use background-color.",
            answer: "body {\n    background-color: lightblue;\n}",
            output: "Background changed.",
            explanation: "background-color changes the background color of an element."
        },

        {
            title: "Change Font Size",
            question: "Make H1 text 40px.",
            hint: "Use font-size.",
            answer: "h1 {\n    font-size: 40px;\n}",
            output: "Font size changed.",
            explanation: "font-size controls how large text appears."
        },

        {
            title: "Center Text",
            question: "Center all H1 text.",
            hint: "Use text-align.",
            answer: "h1 {\n    text-align: center;\n}",
            output: "Text centered.",
            explanation: "text-align controls the horizontal alignment of text."
        },

        {
            title: "Add a Border",
            question: "Give a div a 2px solid black border.",
            hint: "Use border: 2px solid black;",
            answer: "div {\n    border: 2px solid black;\n}",
            output: "Border added.",
            explanation: "The border property adds a border around an element."
        },

        {
            title: "Add Padding",
            question: "Give a div 20px of padding.",
            hint: "Use padding.",
            answer: "div {\n    padding: 20px;\n}",
            output: "Padding added.",
            explanation: "Padding creates space inside an element."
        },

        {
            title: "Add Margin",
            question: "Give a div 10px of margin.",
            hint: "Use margin.",
            answer: "div {\n    margin: 10px;\n}",
            output: "Margin added.",
            explanation: "Margin creates space outside an element."
        },

        {
            title: "Round Corners",
            question: "Give a button rounded corners with a 10px radius.",
            hint: "Use border-radius.",
            answer: "button {\n    border-radius: 10px;\n}",
            output: "Corners rounded.",
            explanation: "border-radius makes corners rounded."
        },

        {
            title: "Use Flexbox",
            question: "Make a div a flex container.",
            hint: "Use display: flex;",
            answer: "div {\n    display: flex;\n}",
            output: "Flexbox enabled.",
            explanation: "Flexbox makes it easier to arrange elements in rows or columns."
        },

        {
            title: "Create a Grid",
            question: "Make a div a CSS grid.",
            hint: "Use display: grid;",
            answer: "div {\n    display: grid;\n}",
            output: "Grid enabled.",
            explanation: "CSS Grid is useful for creating two-dimensional layouts."
        }

    ],


    // =================================================
    // JAVASCRIPT
    // =================================================

    JavaScript: [

        {
            title: "Create a Variable",
            question: 'Create a variable called name with the value "Taha".',
            hint: 'Use let name = "Taha";',
            answer: 'let name = "Taha";',
            output: "Variable created.",
            explanation: "let creates a variable that can later be changed."
        },

        {
            title: "Print Hello World",
            question: 'Print "Hello World" to the console.',
            hint: 'Use console.log().',
            answer: 'console.log("Hello World");',
            output: "Hello World",
            explanation: "console.log() displays information in the browser console."
        },

        {
            title: "Add Numbers",
            question: "Create x = 10 and y = 20, then print their sum.",
            hint: "Use console.log(x + y).",
            answer: "let x = 10;\nlet y = 20;\nconsole.log(x + y);",
            output: "30",
            explanation: "JavaScript can perform mathematical operations using operators."
        },

        {
            title: "Create an Array",
            question: 'Create an array called fruits containing "Apple", "Mango", and "Orange".',
            hint: "Arrays use square brackets.",
            answer: 'let fruits = ["Apple", "Mango", "Orange"];',
            output: '["Apple", "Mango", "Orange"]',
            explanation: "Arrays store multiple values in one variable."
        },

        {
            title: "Use an If Statement",
            question: "Create age = 20 and print Adult if age is 18 or greater.",
            hint: "Use if (age >= 18).",
            answer: 'let age = 20;\nif (age >= 18) {\n    console.log("Adult");\n}',
            output: "Adult",
            explanation: "if statements allow JavaScript to make decisions."
        },

        {
            title: "Use a For Loop",
            question: "Use a for loop to print 1, 2, and 3.",
            hint: "Start i at 1 and stop when i <= 3.",
            answer: 'for (let i = 1; i <= 3; i++) {\n    console.log(i);\n}',
            output: "1\n2\n3",
            explanation: "A for loop repeats code while its condition is true."
        },

        {
            title: "Create a Function",
            question: "Create a function called greet that prints Hello.",
            hint: "Use function greet() {}",
            answer: 'function greet() {\n    console.log("Hello");\n}',
            output: "Function created.",
            explanation: "Functions group reusable pieces of code."
        },

        {
            title: "Create an Object",
            question: 'Create an object called student with name "Taha" and age 13.',
            hint: "Objects use curly brackets and key:value pairs.",
            answer: 'let student = {\n    name: "Taha",\n    age: 13\n};',
            output: "Object created.",
            explanation: "Objects store related information using properties."
        },

        {
            title: "Change HTML",
            question: 'Change the text of an element with id "title" to "Hello".',
            hint: "Use document.getElementById().",
            answer: 'document.getElementById("title").textContent = "Hello";',
            output: "HTML changed.",
            explanation: "JavaScript can change webpage elements through the DOM."
        },

        {
            title: "Create a Click Event",
            question: "Add a click event to a button with id btn that prints Clicked.",
            hint: "Use addEventListener.",
            answer: 'document.getElementById("btn").addEventListener("click", function() {\n    console.log("Clicked");\n});',
            output: "Click event created.",
            explanation: "Events allow JavaScript to respond to user actions."
        }

    ]

};


// =====================================================
// APPLICATION STATE
// =====================================================

let currentLanguage =
    localStorage.getItem("currentLanguage") || "Python";

let currentExercise =
    Number(localStorage.getItem("currentExercise")) || 0;

let completed =
    JSON.parse(localStorage.getItem("completedExercises") || "[]");

let xp =
    Number(localStorage.getItem("xp")) || 0;


// =====================================================
// ELEMENTS
// =====================================================

const languageSelect =
    document.getElementById("practiceLanguage");

const levelSelect =
    document.getElementById("practiceLevel");

const questionTitle =
    document.getElementById("questionTitle");

const questionText =
    document.getElementById("questionText");

const codeEditor =
    document.getElementById("codeEditor");

const outputBox =
    document.getElementById("outputBox");

const feedback =
    document.getElementById("feedback");

const hintBox =
    document.getElementById("hintBox");

const currentExerciseText =
    document.getElementById("currentExercise");

const totalExercisesText =
    document.getElementById("totalExercises");


// =====================================================
// SAVE STATE
// =====================================================

function saveState() {

    localStorage.setItem(
        "currentLanguage",
        currentLanguage
    );

    localStorage.setItem(
        "currentExercise",
        currentExercise
    );

    localStorage.setItem(
        "completedExercises",
        JSON.stringify(completed)
    );

    localStorage.setItem(
        "xp",
        xp
    );
}


// =====================================================
// GET CURRENT EXERCISES
// =====================================================

function getExercises() {

    return exercises[currentLanguage];

}


// =====================================================
// LOAD EXERCISE
// =====================================================

function loadExercise() {

    const list = getExercises();

    if (currentExercise >= list.length) {
        currentExercise = 0;
    }

    const exercise =
        list[currentExercise];

    questionTitle.textContent =
        exercise.title;

    questionText.textContent =
        exercise.question;

    codeEditor.value = "";

    outputBox.textContent =
        "Your output will appear here...";

    feedback.className =
        "feedback hidden";

    feedback.textContent = "";

    hintBox.classList.add("hidden");

    currentExerciseText.textContent =
        currentExercise + 1;

    totalExercisesText.textContent =
        list.length;

    languageSelect.value =
        currentLanguage;

    saveState();

}


// =====================================================
// NORMALIZE CODE
// =====================================================

function normalizeCode(code) {

    return code
        .trim()
        .replace(/\r/g, "")
        .replace(/[ \t]+$/gm, "")
        .replace(/\n{3,}/g, "\n\n");

}


// =====================================================
// CHECK ANSWER
// =====================================================

function checkAnswer() {

    const list = getExercises();

    const exercise =
        list[currentExercise];

    const userCode =
        normalizeCode(codeEditor.value);

    const correctCode =
        normalizeCode(exercise.answer);

    if (!userCode) {

        showFeedback(
            "Please write some code first! ✍️",
            false
        );

        return;
    }


    if (userCode === correctCode) {

        const id =
            currentLanguage + "-" + currentExercise;

        if (!completed.includes(id)) {

            completed.push(id);

            xp += 10;

            saveState();

            updateProgress();

            showFeedback(
                "🎉 Correct! You earned +10 XP!",
                true
            );

        } else {

            showFeedback(
                "✅ Correct! You already earned XP for this exercise.",
                true
            );

        }

        outputBox.textContent =
            exercise.output;

    } else {

        showFeedback(
            "❌ Not quite. Check your code and try again.",
            false
        );

        outputBox.textContent =
            "Your answer does not match the expected solution.";

    }

}


// =====================================================
// FEEDBACK
// =====================================================

function showFeedback(message, correct) {

    feedback.textContent =
        message;

    feedback.className =
        correct
            ? "feedback correct"
            : "feedback wrong";

}


// =====================================================
// HINT
// =====================================================

document
    .getElementById("hintButton")
    .addEventListener("click", function () {

        const exercise =
            getExercises()[currentExercise];

        hintBox.textContent =
            "💡 " + exercise.hint;

        hintBox.classList.toggle("hidden");

    });


// =====================================================
// CHECK BUTTON
// =====================================================

document
    .getElementById("checkButton")
    .addEventListener(
        "click",
        checkAnswer
    );


// =====================================================
// CLEAR BUTTON
// =====================================================

document
    .getElementById("clearButton")
    .addEventListener("click", function () {

        codeEditor.value = "";

        outputBox.textContent =
            "Your output will appear here...";

        feedback.className =
            "feedback hidden";

    });


// =====================================================
// NEXT EXERCISE
// =====================================================

document
    .getElementById("nextButton")
    .addEventListener("click", function () {

        const list =
            getExercises();

        currentExercise++;

        if (currentExercise >= list.length) {

            currentExercise = 0;

            showToast(
                "🎉 You finished all exercises!"
            );

        }

        loadExercise();

        window.scrollTo({
            top:
                document.getElementById("practice")
                    .offsetTop - 70,

            behavior: "smooth"
        });

    });


// =====================================================
// LANGUAGE CHANGE
// =====================================================

languageSelect.addEventListener(
    "change",
    function () {

        currentLanguage =
            this.value;

        currentExercise = 0;

        loadExercise();

        showToast(
            "Switched to " +
            currentLanguage
        );

    }
);


// =====================================================
// LEVEL CHANGE
// =====================================================

levelSelect.addEventListener(
    "change",
    function () {

        currentExercise = 0;

        loadExercise();

        showToast(
            this.value +
            " level selected!"
        );

    }
);


// =====================================================
// RUN CODE
// =====================================================

document
    .getElementById("runButton")
    .addEventListener("click", function () {

        const code =
            codeEditor.value.trim();

        if (!code) {

            outputBox.textContent =
                "Write some code first.";

            return;

        }


        // -------------------------------
        // JAVASCRIPT
        // -------------------------------

        if (currentLanguage === "JavaScript") {

            runJavaScript(code);

            return;

        }


        // -------------------------------
        // HTML
        // -------------------------------

        if (currentLanguage === "HTML") {

            runHTML(code);

            return;

        }


        // -------------------------------
        // CSS
        // -------------------------------

        if (currentLanguage === "CSS") {

            runCSS(code);

            return;

        }


        // -------------------------------
        // PYTHON
        // -------------------------------

        if (currentLanguage === "Python") {

            runPythonPractice(code);

        }

    });


// =====================================================
// RUN JAVASCRIPT
// =====================================================

function runJavaScript(code) {

    const logs = [];

    const fakeConsole = {

        log: function (...args) {

            logs.push(
                args.join(" ")
            );

        }

    };


    try {

        const func =
            new Function(
                "console",
                code
            );

        func(fakeConsole);

        outputBox.textContent =
            logs.length
                ? logs.join("\n")
                : "Code ran successfully.";

    }

    catch (error) {

        outputBox.textContent =
            "Error: " + error.message;

    }

}


// =====================================================
// RUN HTML
// =====================================================

function runHTML(code) {

    const newWindow =
        window.open(
            "",
            "_blank"
        );

    if (!newWindow) {

        outputBox.textContent =
            "Please allow pop-ups to run HTML.";

        return;

    }

    newWindow.document.open();

    newWindow.document.write(code);

    newWindow.document.close();

    outputBox.textContent =
        "HTML opened in a new preview window.";

}


// =====================================================
// RUN CSS
// =====================================================

function runCSS(code) {

    const newWindow =
        window.open(
            "",
            "_blank"
        );

    if (!newWindow) {

        outputBox.textContent =
            "Please allow pop-ups to run CSS.";

        return;

    }


    newWindow.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <style>

                ${code}

            </style>

        </head>

        <body>

            <h1>CSS Preview</h1>

            <p>
                This is a CSS preview.
            </p>

            <button>
                Button
            </button>

        </body>

        </html>

    `);

    newWindow.document.close();

    outputBox.textContent =
        "CSS preview opened.";

}


// =====================================================
// PYTHON PRACTICE RUNNER
// =====================================================

function runPythonPractice(code) {

    const lines =
        code.split("\n");

    const output = [];


    lines.forEach(line => {

        line =
            line.trim();


        // print("Hello")
        const printMatch =
            line.match(
                /^print\s*\(\s*["'](.*?)["']\s*\)$/
            );


        if (printMatch) {

            output.push(
                printMatch[1]
            );

            return;

        }


        // x = 10
        const numberMatch =
            line.match(
                /^([a-zA-Z_]\w*)\s*=\s*(-?\d+(?:\.\d+)?)$/
            );


        if (numberMatch) {

            return;

        }

    });


    if (output.length > 0) {

        outputBox.textContent =
            output.join("\n");

    } else {

        outputBox.textContent =
            "Python practice code detected.\nUse Check Answer to verify your solution.";

    }

}


// =====================================================
// SEARCH
// =====================================================

document
    .getElementById("searchButton")
    .addEventListener("click", search);


document
    .getElementById("searchInput")
    .addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {
                search();
            }

        }
    );


function search() {

    const query =
        document
            .getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();


    if (!query) {

        showToast(
            "Type something to search 🔍"
        );

        return;

    }


    let found = false;


    for (const language in exercises) {

        exercises[language].forEach(
            (exercise, index) => {

                const text =
                    (
                        exercise.title +
                        " " +
                        exercise.question +
                        " " +
                        language
                    ).toLowerCase();


                if (
                    !found &&
                    text.includes(query)
                ) {

                    currentLanguage =
                        language;

                    currentExercise =
                        index;

                    loadExercise();

                    document
                        .getElementById("practice")
                        .scrollIntoView({
                            behavior: "smooth"
                        });

                    showToast(
                        "Found: " +
                        exercise.title
                    );

                    found = true;

                }

            }
        );

    }


    if (!found) {

        showToast(
            "No lesson found."
        );

    }

}


// =====================================================
// PROGRESS
// =====================================================

function updateProgress() {

    const total =
        Object.values(exercises)
            .reduce(
                (sum, list) =>
                    sum + list.length,
                0
            );


    const percentage =
        Math.round(
            (completed.length / total) * 100
        );


    document
        .getElementById("progressPercent")
        .textContent =
        percentage + "%";


    document
        .getElementById("progressFill")
        .style.width =
        percentage + "%";


    document
        .getElementById("completedExercises")
        .textContent =
        completed.length;


    document
        .getElementById("totalXP")
        .textContent =
        xp;


    const badges =
        Math.floor(
            completed.length / 5
        );


    document
        .getElementById("badgeCount")
        .textContent =
        badges;


    document
        .getElementById("topXP")
        .textContent =
        xp;


    document
        .getElementById("topBadges")
        .textContent =
        badges;


    updateLanguageProgress();

}


// =====================================================
// LANGUAGE PROGRESS
// =====================================================

function updateLanguageProgress() {

    const container =
        document.getElementById(
            "languageProgress"
        );

    if (!container) return;

    container.innerHTML = "";


    for (const language in exercises) {

        const total =
            exercises[language].length;


        const done =
            completed.filter(
                id =>
                    id.startsWith(
                        language + "-"
                    )
            ).length;


        const percent =
            Math.round(
                (done / total) * 100
            );


        const box =
            document.createElement("div");


        box.innerHTML = `

            <strong>
                ${language}
            </strong>

            <span style="float:right">
                ${percent}%
            </span>

            <div class="lp-track">

                <div
                    style="width:${percent}%">
                </div>

            </div>

        `;


        container.appendChild(box);

    }

}


// =====================================================
// THEME
// =====================================================

document
    .getElementById("themeButton")
    .addEventListener("click", function () {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        this.textContent =
            dark ? "☀️" : "🌙";


        localStorage.setItem(
            "darkMode",
            dark
        );

    });


if (
    localStorage.getItem("darkMode") === "true"
) {

    document.body.classList.add(
        "dark"
    );

    document
        .getElementById("themeButton")
        .textContent =
        "☀️";

}


// =====================================================
// MENU
// =====================================================

document
    .getElementById("menuButton")
    .addEventListener("click", function () {

        document
            .getElementById("sidebar")
            .classList.toggle("open");

    });


// =====================================================
// BACK TO TOP
// =====================================================

document
    .getElementById("backTop")
    .addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


// =====================================================
// LANGUAGE CARDS
// =====================================================

document
    .querySelectorAll(".select-language")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                currentLanguage =
                    this.dataset.language;

                currentExercise = 0;

                loadExercise();

                document
                    .getElementById("practice")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    });


// =====================================================
// LEVEL BUTTONS
// =====================================================

document
    .querySelectorAll(".level-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                levelSelect.value =
                    this.dataset.level;

                currentExercise = 0;

                loadExercise();

                document
                    .getElementById("practice")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    });


// =====================================================
// MODAL
// =====================================================

document
    .getElementById("closeModal")
    .addEventListener("click", function () {

        document
            .getElementById("modal")
            .classList.add("hidden");

    });


document
    .getElementById("modalStart")
    .addEventListener("click", function () {

        document
            .getElementById("modal")
            .classList.add("hidden");

        xp += 10;

        saveState();

        updateProgress();

        showToast(
            "🚀 Lesson started! +10 XP"
        );

    });


// =====================================================
// TOAST
// =====================================================

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.textContent =
        message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2200);

}


// =====================================================
// LOADER
// =====================================================

window.addEventListener(
    "load",
    function () {

        setTimeout(() => {

            const loader =
                document.getElementById("loader");

            loader.style.opacity = "0";


            setTimeout(() => {

                loader.style.display =
                    "none";

            }, 500);

        }, 1800);

    }
);


// =====================================================
// START APPLICATION
// =====================================================

loadExercise();

updateProgress();

console.log(
    "Code Learning Hub loaded successfully! 🚀"
);