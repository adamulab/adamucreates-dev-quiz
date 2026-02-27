const questions = [
  // HTML Questions (20)
  {
    question: "What does HTML stand for?",
    category: "html",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyper Text Machine Language", correct: false },
    ],
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    category: "html",
    answers: [
      { text: "<a>", correct: true },
      { text: "<link>", correct: false },
      { text: "<href>", correct: false },
      { text: "<hyperlink>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML element for the largest heading?",
    category: "html",
    answers: [
      { text: "<h1>", correct: true },
      { text: "<h6>", correct: false },
      { text: "<head>", correct: false },
      { text: "<header>", correct: false },
    ],
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    category: "html",
    answers: [
      { text: "style", correct: true },
      { text: "class", correct: false },
      { text: "font", correct: false },
      { text: "styles", correct: false },
    ],
  },
  {
    question: "Which tag is used to create an unordered list in HTML?",
    category: "html",
    answers: [
      { text: "<ul>", correct: true },
      { text: "<ol>", correct: false },
      { text: "<li>", correct: false },
      { text: "<list>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for inserting an image?",
    category: "html",
    answers: [
      { text: '<img src="image.jpg" alt="My Image">', correct: true },
      { text: '<image src="image.jpg" alt="My Image">', correct: false },
      { text: '<img href="image.jpg" alt="My Image">', correct: false },
      { text: '<img alt="My Image">image.jpg</img>', correct: false },
    ],
  },
  {
    question: "Which HTML element defines the document's structure?",
    category: "html",
    answers: [
      { text: "<html>", correct: true },
      { text: "<head>", correct: false },
      { text: "<body>", correct: false },
      { text: "<structure>", correct: false },
    ],
  },
  {
    question: "What is the purpose of the <head> element?",
    category: "html",
    answers: [
      { text: "Contains metadata and external resources", correct: true },
      { text: "Displays main content", correct: false },
      { text: "Defines the footer", correct: false },
      { text: "Creates a header section", correct: false },
    ],
  },
  {
    question: "Which element is used to define a paragraph?",
    category: "html",
    answers: [
      { text: "<p>", correct: true },
      { text: "<para>", correct: false },
      { text: "<paragraph>", correct: false },
      { text: "<pg>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for creating a checkbox?",
    category: "html",
    answers: [
      { text: '<input type="checkbox">', correct: true },
      { text: "<checkbox>", correct: false },
      { text: '<input type="check">', correct: false },
      { text: "<check>", correct: false },
    ],
  },
  {
    question: "Which element defines a table row?",
    category: "html",
    answers: [
      { text: "<tr>", correct: true },
      { text: "<td>", correct: false },
      { text: "<th>", correct: false },
      { text: "<table-row>", correct: false },
    ],
  },
  {
    question: "How do you add a background color in HTML?",
    category: "html",
    answers: [
      { text: '<body style="background-color:yellow;">', correct: true },
      { text: "<background>yellow</background>", correct: false },
      { text: '<body bg="yellow">', correct: false },
      { text: '<body color="yellow">', correct: false },
    ],
  },
  {
    question: "Which element defines a list item?",
    category: "html",
    answers: [
      { text: "<li>", correct: true },
      { text: "<ul>", correct: false },
      { text: "<ol>", correct: false },
      { text: "<list>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for a drop-down list?",
    category: "html",
    answers: [
      { text: "<select>", correct: true },
      { text: "<list>", correct: false },
      { text: "<dropdown>", correct: false },
      { text: '<input type="dropdown">', correct: false },
    ],
  },
  {
    question: "Which element defines the footer?",
    category: "html",
    answers: [
      { text: "<footer>", correct: true },
      { text: "<bottom>", correct: false },
      { text: "<foot>", correct: false },
      { text: "<end>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for a line break?",
    category: "html",
    answers: [
      { text: "<br>", correct: true },
      { text: "<lb>", correct: false },
      { text: "<break>", correct: false },
      { text: "<linebreak>", correct: false },
    ],
  },
  {
    question: "Which element defines emphasized text?",
    category: "html",
    answers: [
      { text: "<em>", correct: true },
      { text: "<italic>", correct: false },
      { text: "<strong>", correct: false },
      { text: "<emphasis>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for a text input field?",
    category: "html",
    answers: [
      { text: '<input type="text">', correct: true },
      { text: "<textfield>", correct: false },
      { text: '<input type="textfield">', correct: false },
      { text: "<text>", correct: false },
    ],
  },
  {
    question: "Which element defines a table header cell?",
    category: "html",
    answers: [
      { text: "<th>", correct: true },
      { text: "<thead>", correct: false },
      { text: "<header>", correct: false },
      { text: "<td>", correct: false },
    ],
  },
  {
    question: "What does the 'alt' attribute in <img> provide?",
    category: "html",
    answers: [
      { text: "Alternative text for accessibility", correct: true },
      { text: "Image alignment", correct: false },
      { text: "Image animation", correct: false },
      { text: "Alternative image source", correct: false },
    ],
  },

  // CSS Questions (25)
  {
    question: "What does CSS stand for?",
    category: "css",
    answers: [
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Colorful Style Sheets", correct: false },
      { text: "Creative Style Sheets", correct: false },
    ],
  },
  {
    question: "Which property changes text color?",
    category: "css",
    answers: [
      { text: "color", correct: true },
      { text: "text-color", correct: false },
      { text: "font-color", correct: false },
      { text: "background-color", correct: false },
    ],
  },
  {
    question: "Which property sets background color?",
    category: "css",
    answers: [
      { text: "background-color", correct: true },
      { text: "color", correct: false },
      { text: "bgcolor", correct: false },
      { text: "background", correct: false },
    ],
  },
  {
    question: "Which property controls line spacing?",
    category: "css",
    answers: [
      { text: "line-height", correct: true },
      { text: "letter-spacing", correct: false },
      { text: "word-spacing", correct: false },
      { text: "text-spacing", correct: false },
    ],
  },
  {
    question: "Which property makes text bold?",
    category: "css",
    answers: [
      { text: "font-weight", correct: true },
      { text: "font-style", correct: false },
      { text: "text-bold", correct: false },
      { text: "bold", correct: false },
    ],
  },
  {
    question: "Which property adds text shadows?",
    category: "css",
    answers: [
      { text: "text-shadow", correct: true },
      { text: "box-shadow", correct: false },
      { text: "shadow", correct: false },
      { text: "text-effect", correct: false },
    ],
  },
  {
    question: "Which property aligns text horizontally?",
    category: "css",
    answers: [
      { text: "text-align", correct: true },
      { text: "align-text", correct: false },
      { text: "horizontal-align", correct: false },
      { text: "text-position", correct: false },
    ],
  },
  {
    question: "Which property controls font size?",
    category: "css",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-size", correct: false },
      { text: "size", correct: false },
      { text: "font", correct: false },
    ],
  },
  {
    question: "Which property adds space outside an element?",
    category: "css",
    answers: [
      { text: "margin", correct: true },
      { text: "padding", correct: false },
      { text: "spacing", correct: false },
      { text: "border-spacing", correct: false },
    ],
  },
  {
    question: "Which property adds space inside an element?",
    category: "css",
    answers: [
      { text: "padding", correct: true },
      { text: "margin", correct: false },
      { text: "spacing", correct: false },
      { text: "inner-spacing", correct: false },
    ],
  },
  {
    question: "Which property creates rounded borders?",
    category: "css",
    answers: [
      { text: "border-radius", correct: true },
      { text: "border-style", correct: false },
      { text: "border-round", correct: false },
      { text: "border-curve", correct: false },
    ],
  },
  {
    question: "Which property hides an element completely?",
    category: "css",
    answers: [
      { text: "display: none", correct: true },
      { text: "visibility: hidden", correct: false },
      { text: "opacity: 0", correct: false },
      { text: "hidden: true", correct: false },
    ],
  },
  {
    question: "Which property creates a flexbox layout?",
    category: "css",
    answers: [
      { text: "display: flex", correct: true },
      { text: "display: grid", correct: false },
      { text: "display: block", correct: false },
      { text: "display: inline", correct: false },
    ],
  },
  {
    question: "Which property creates a grid layout?",
    category: "css",
    answers: [
      { text: "display: grid", correct: true },
      { text: "display: flex", correct: false },
      { text: "display: block", correct: false },
      { text: "display: inline", correct: false },
    ],
  },
  {
    question: "Which property controls flex item order?",
    category: "css",
    answers: [
      { text: "order", correct: true },
      { text: "flex-order", correct: false },
      { text: "item-order", correct: false },
      { text: "flex-item-order", correct: false },
    ],
  },
  {
    question: "Which property aligns items vertically in flex?",
    category: "css",
    answers: [
      { text: "align-items", correct: true },
      { text: "justify-content", correct: false },
      { text: "vertical-align", correct: false },
      { text: "align-content", correct: false },
    ],
  },
  {
    question: "Which property aligns items horizontally in flex?",
    category: "css",
    answers: [
      { text: "justify-content", correct: true },
      { text: "align-items", correct: false },
      { text: "horizontal-align", correct: false },
      { text: "align-content", correct: false },
    ],
  },
  {
    question: "Which property adds box shadows?",
    category: "css",
    answers: [
      { text: "box-shadow", correct: true },
      { text: "text-shadow", correct: false },
      { text: "shadow", correct: false },
      { text: "element-shadow", correct: false },
    ],
  },
  {
    question: "Which property controls transparency?",
    category: "css",
    answers: [
      { text: "opacity", correct: true },
      { text: "transparency", correct: false },
      { text: "visibility", correct: false },
      { text: "alpha", correct: false },
    ],
  },
  {
    question: "Which property creates transitions?",
    category: "css",
    answers: [
      { text: "transition", correct: true },
      { text: "animation", correct: false },
      { text: "transform", correct: false },
      { text: "effect", correct: false },
    ],
  },
  {
    question: "Which property rotates an element?",
    category: "css",
    answers: [
      { text: "transform: rotate", correct: true },
      { text: "rotate", correct: false },
      { text: "transform: skew", correct: false },
      { text: "transform: translate", correct: false },
    ],
  },
  {
    question: "Which property creates gradient backgrounds?",
    category: "css",
    answers: [
      { text: "background-image", correct: true },
      { text: "gradient", correct: false },
      { text: "background-gradient", correct: false },
      { text: "linear-gradient", correct: false },
    ],
  },
  {
    question: "Which property controls stacking order?",
    category: "css",
    answers: [
      { text: "z-index", correct: true },
      { text: "stack-order", correct: false },
      { text: "order", correct: false },
      { text: "layer", correct: false },
    ],
  },
  {
    question: "Which position value creates a sticky element?",
    category: "css",
    answers: [
      { text: "position: sticky", correct: true },
      { text: "position: fixed", correct: false },
      { text: "position: relative", correct: false },
      { text: "position: absolute", correct: false },
    ],
  },
  {
    question: "What does the 'rem' unit stand for?",
    category: "css",
    answers: [
      { text: "Root em", correct: true },
      { text: "Relative em", correct: false },
      { text: "Responsive em", correct: false },
      { text: "Real em", correct: false },
    ],
  },

  // JavaScript Questions (35)
  {
    question: "How do you include an external JS file?",
    category: "javascript",
    answers: [
      { text: '<script src="script.js">', correct: true },
      { text: '<script href="script.js">', correct: false },
      { text: '<script name="script.js">', correct: false },
      { text: '<script file="script.js">', correct: false },
    ],
  },
  {
    question: "How do you write 'Hello World' in an alert?",
    category: "javascript",
    answers: [
      { text: 'alert("Hello World");', correct: true },
      { text: 'msg("Hello World");', correct: false },
      { text: 'alertBox("Hello World");', correct: false },
      { text: 'msgBox("Hello World");', correct: false },
    ],
  },
  {
    question: "How do you create a function in JavaScript?",
    category: "javascript",
    answers: [
      { text: "function myFunction() {}", correct: true },
      { text: "create myFunction() {}", correct: false },
      { text: "function = myFunction() {}", correct: false },
      { text: "function: myFunction() {}", correct: false },
    ],
  },
  {
    question: "How do you call a function named 'myFunction'?",
    category: "javascript",
    answers: [
      { text: "myFunction();", correct: true },
      { text: "call myFunction();", correct: false },
      { text: "call function myFunction();", correct: false },
      { text: "myFunction.call();", correct: false },
    ],
  },
  {
    question: "What is the correct way to write an array?",
    category: "javascript",
    answers: [
      { text: 'let colors = ["red", "green", "blue"];', correct: true },
      { text: 'let colors = "red", "green", "blue";', correct: false },
      { text: 'let colors = (1:"red", 2:"green", 3:"blue");', correct: false },
      { text: 'let colors = "red", "green", "blue";', correct: false },
    ],
  },
  {
    question: "How do you round 7.25 to the nearest integer?",
    category: "javascript",
    answers: [
      { text: "Math.round(7.25);", correct: true },
      { text: "Math.rnd(7.25);", correct: false },
      { text: "round(7.25);", correct: false },
      { text: "rnd(7.25);", correct: false },
    ],
  },
  {
    question: "How do you find the maximum of x and y?",
    category: "javascript",
    answers: [
      { text: "Math.max(x, y);", correct: true },
      { text: "Math.highest(x, y);", correct: false },
      { text: "ceil(x, y);", correct: false },
      { text: "top(x, y);", correct: false },
    ],
  },
  {
    question: "What is the correct way to write an object?",
    category: "javascript",
    answers: [
      { text: 'let person = {name: "John", age: 25};', correct: true },
      { text: 'let person = {name = "John", age = 25};', correct: false },
      { text: 'let person = (name: "John", age: 25);', correct: false },
      { text: 'let person = [name: "John", age: 25];', correct: false },
    ],
  },
  {
    question: "How do you declare a variable?",
    category: "javascript",
    answers: [
      { text: "let x;", correct: true },
      { text: "variable x;", correct: false },
      { text: "v x;", correct: false },
      { text: "var x;", correct: false },
    ],
  },
  {
    question: "Which operator assigns a value?",
    category: "javascript",
    answers: [
      { text: "=", correct: true },
      { text: "-", correct: false },
      { text: "*", correct: false },
      { text: "x", correct: false },
    ],
  },
  {
    question: "What does Boolean(10 > 9) return?",
    category: "javascript",
    answers: [
      { text: "true", correct: true },
      { text: "false", correct: false },
      { text: "NaN", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "Which method removes the last array element?",
    category: "javascript",
    answers: [
      { text: "pop()", correct: true },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false },
      { text: "splice()", correct: false },
    ],
  },
  {
    question: "Which method adds an element to array end?",
    category: "javascript",
    answers: [
      { text: "push()", correct: true },
      { text: "unshift()", correct: false },
      { text: "concat()", correct: false },
      { text: "join()", correct: false },
    ],
  },
  {
    question: "What is typeof 42?",
    category: "javascript",
    answers: [
      { text: "number", correct: true },
      { text: "string", correct: false },
      { text: "boolean", correct: false },
      { text: "object", correct: false },
    ],
  },
  {
    question: "What is typeof 'Hello'?",
    category: "javascript",
    answers: [
      { text: "string", correct: true },
      { text: "number", correct: false },
      { text: "boolean", correct: false },
      { text: "object", correct: false },
    ],
  },
  {
    question: "What is typeof true?",
    category: "javascript",
    answers: [
      { text: "boolean", correct: true },
      { text: "string", correct: false },
      { text: "number", correct: false },
      { text: "object", correct: false },
    ],
  },
  {
    question: "What is typeof {}?",
    category: "javascript",
    answers: [
      { text: "object", correct: true },
      { text: "array", correct: false },
      { text: "null", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "What is typeof []?",
    category: "javascript",
    answers: [
      { text: "object", correct: true },
      { text: "array", correct: false },
      { text: "null", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "What is typeof null?",
    category: "javascript",
    answers: [
      { text: "object", correct: true },
      { text: "null", correct: false },
      { text: "undefined", correct: false },
      { text: "boolean", correct: false },
    ],
  },
  {
    question: "What is 2 + '2'?",
    category: "javascript",
    answers: [
      { text: "'22'", correct: true },
      { text: "4", correct: false },
      { text: "NaN", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "What is 2 === '2'?",
    category: "javascript",
    answers: [
      { text: "false", correct: true },
      { text: "true", correct: false },
      { text: "NaN", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "What is 2 == '2'?",
    category: "javascript",
    answers: [
      { text: "true", correct: true },
      { text: "false", correct: false },
      { text: "NaN", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "What does 'use strict' do?",
    category: "javascript",
    answers: [
      { text: "Enables strict mode", correct: true },
      { text: "Optimizes performance", correct: false },
      { text: "Enables new features", correct: false },
      { text: "Prevents variable declaration", correct: false },
    ],
  },
  {
    question: "What is the output of: [1,2,3].map(x => x * 2)?",
    category: "javascript",
    answers: [
      { text: "[2,4,6]", correct: true },
      { text: "[1,2,3]", correct: false },
      { text: "undefined", correct: false },
      { text: "Error", correct: false },
    ],
  },
  {
    question: "What is 'hoisting' in JavaScript?",
    category: "javascript",
    answers: [
      { text: "Moving declarations to top", correct: true },
      { text: "Lifting DOM elements", correct: false },
      { text: "Optimizing loops", correct: false },
      { text: "Event bubbling", correct: false },
    ],
  },
  {
    question: "What is a Promise?",
    category: "javascript",
    answers: [
      { text: "An object representing future value", correct: true },
      { text: "A callback function", correct: false },
      { text: "A synchronous operation", correct: false },
      { text: "An error handler", correct: false },
    ],
  },
  {
    question: "What does async/await do?",
    category: "javascript",
    answers: [
      { text: "Handles asynchronous operations", correct: true },
      { text: "Makes code run faster", correct: false },
      { text: "Creates new threads", correct: false },
      { text: "Prevents errors", correct: false },
    ],
  },
  {
    question: "What is the event loop?",
    category: "javascript",
    answers: [
      { text: "Handles async callbacks", correct: true },
      { text: "Loops through events", correct: false },
      { text: "A type of for loop", correct: false },
      { text: "DOM event handler", correct: false },
    ],
  },
  {
    question: "What does destructuring do?",
    category: "javascript",
    answers: [
      { text: "Unpacks values from objects/arrays", correct: true },
      { text: "Deletes object properties", correct: false },
      { text: "Creates copies", correct: false },
      { text: "Merges objects", correct: false },
    ],
  },
  {
    question: "What is the spread operator?",
    category: "javascript",
    answers: [
      { text: "...", correct: true },
      { text: "=>", correct: false },
      { text: "??", correct: false },
      { text: "?.", correct: false },
    ],
  },
  {
    question: "What is the nullish coalescing operator?",
    category: "javascript",
    answers: [
      { text: "??", correct: true },
      { text: "||", correct: false },
      { text: "&&", correct: false },
      { text: "?.", correct: false },
    ],
  },
  {
    question: "What does Array.isArray([]) return?",
    category: "javascript",
    answers: [
      { text: "true", correct: true },
      { text: "false", correct: false },
      { text: "object", correct: false },
      { text: "array", correct: false },
    ],
  },
  {
    question: "What is the purpose of localStorage?",
    category: "javascript",
    answers: [
      { text: "Store data persistently", correct: true },
      { text: "Store session data", correct: false },
      { text: "Cache images", correct: false },
      { text: "Store cookies", correct: false },
    ],
  },
  {
    question: "What does JSON.stringify() do?",
    category: "javascript",
    answers: [
      { text: "Converts object to JSON string", correct: true },
      { text: "Parses JSON", correct: false },
      { text: "Validates JSON", correct: false },
      { text: "Formats JSON", correct: false },
    ],
  },
  {
    question: "What is a closure?",
    category: "javascript",
    answers: [
      { text: "Function with preserved scope", correct: true },
      { text: "A loop structure", correct: false },
      { text: "An object method", correct: false },
      { text: "A type of variable", correct: false },
    ],
  },

  // Command Line Questions (25)
  {
    question: "What does the command `ls` do in Unix/Linux?",
    category: "cli",
    answers: [
      { text: "Lists directory contents", correct: true },
      { text: "Changes directory", correct: false },
      { text: "Shows file size", correct: false },
      { text: "Creates a new file", correct: false },
    ],
  },
  {
    question: "Which command changes the current directory?",
    category: "cli",
    answers: [
      { text: "cd", correct: true },
      { text: "ls", correct: false },
      { text: "pwd", correct: false },
      { text: "dir", correct: false },
    ],
  },
  {
    question: "What does `pwd` stand for and do?",
    category: "cli",
    answers: [
      { text: "Print Working Directory", correct: true },
      { text: "Print Working Document", correct: false },
      { text: "Process Working Directory", correct: false },
      { text: "Program Working Directory", correct: false },
    ],
  },
  {
    question: "Which command creates a new directory?",
    category: "cli",
    answers: [
      { text: "mkdir", correct: true },
      { text: "mkfile", correct: false },
      { text: "newdir", correct: false },
      { text: "createdir", correct: false },
    ],
  },
  {
    question: "What does `touch filename.txt` do?",
    category: "cli",
    answers: [
      { text: "Creates an empty file", correct: true },
      { text: "Opens the file", correct: false },
      { text: "Deletes the file", correct: false },
      { text: "Copies the file", correct: false },
    ],
  },
  {
    question: "Which command removes a file?",
    category: "cli",
    answers: [
      { text: "rm", correct: true },
      { text: "del", correct: false },
      { text: "remove", correct: false },
      { text: "erase", correct: false },
    ],
  },
  {
    question: "How do you remove a directory and its contents recursively?",
    category: "cli",
    answers: [
      { text: "rm -r directory", correct: true },
      { text: "rm directory", correct: false },
      { text: "rmdir directory", correct: false },
      { text: "delete directory", correct: false },
    ],
  },
  {
    question: "What does `cat file.txt` do?",
    category: "cli",
    answers: [
      { text: "Displays file contents", correct: true },
      { text: "Creates a cat image", correct: false },
      { text: "Concatenates files", correct: false },
      { text: "Copies the file", correct: false },
    ],
  },
  {
    question: "Which command copies files or directories?",
    category: "cli",
    answers: [
      { text: "cp", correct: true },
      { text: "mv", correct: false },
      { text: "copy", correct: false },
      { text: "duplicate", correct: false },
    ],
  },
  {
    question: "Which command moves or renames files?",
    category: "cli",
    answers: [
      { text: "mv", correct: true },
      { text: "cp", correct: false },
      { text: "move", correct: false },
      { text: "rename", correct: false },
    ],
  },
  {
    question: "What does `grep` stand for?",
    category: "cli",
    answers: [
      { text: "Global Regular Expression Print", correct: true },
      { text: "Global Replace Expression Print", correct: false },
      { text: "General Regular Expression Parser", correct: false },
      { text: "Global Regular Expression Parser", correct: false },
    ],
  },
  {
    question: "Which command searches for text in files?",
    category: "cli",
    answers: [
      { text: "grep", correct: true },
      { text: "find", correct: false },
      { text: "search", correct: false },
      { text: "locate", correct: false },
    ],
  },
  {
    question: "What does `chmod +x script.sh` do?",
    category: "cli",
    answers: [
      { text: "Makes the file executable", correct: true },
      { text: "Changes file owner", correct: false },
      { text: "Compresses the file", correct: false },
      { text: "Copies the file", correct: false },
    ],
  },
  {
    question: "Which command displays running processes?",
    category: "cli",
    answers: [
      { text: "ps", correct: true },
      { text: "proc", correct: false },
      { text: "top", correct: false },
      { text: "list", correct: false },
    ],
  },
  {
    question: "What does `kill PID` do?",
    category: "cli",
    answers: [
      { text: "Terminates a process", correct: true },
      { text: "Deletes a file", correct: false },
      { text: "Stops the computer", correct: false },
      { text: "Removes a user", correct: false },
    ],
  },
  {
    question: "Which command shows disk usage?",
    category: "cli",
    answers: [
      { text: "du", correct: true },
      { text: "df", correct: false },
      { text: "disk", correct: false },
      { text: "size", correct: false },
    ],
  },
  {
    question: "What does `echo $PATH` display?",
    category: "cli",
    answers: [
      { text: "Environment variable PATH", correct: true },
      { text: "Current directory path", correct: false },
      { text: "File path", correct: false },
      { text: "Network path", correct: false },
    ],
  },
  {
    question: "Which command creates a symbolic link?",
    category: "cli",
    answers: [
      { text: "ln -s", correct: true },
      { text: "link", correct: false },
      { text: "symlink", correct: false },
      { text: "mklink", correct: false },
    ],
  },
  {
    question: "What does `tar -czvf archive.tar.gz files` do?",
    category: "cli",
    answers: [
      { text: "Creates a compressed archive", correct: true },
      { text: "Extracts an archive", correct: false },
      { text: "Lists archive contents", correct: false },
      { text: "Deletes files", correct: false },
    ],
  },
  {
    question: "Which command displays network configuration?",
    category: "cli",
    answers: [
      { text: "ifconfig", correct: true },
      { text: "netconfig", correct: false },
      { text: "network", correct: false },
      { text: "ipconfig", correct: false },
    ],
  },
  {
    question: "What does `sudo` stand for?",
    category: "cli",
    answers: [
      { text: "Superuser Do", correct: true },
      { text: "System User Do", correct: false },
      { text: "Super User Directory Operation", correct: false },
      { text: "System Universal Directory Operation", correct: false },
    ],
  },
  {
    question: "Which command shows command history?",
    category: "cli",
    answers: [
      { text: "history", correct: true },
      { text: "past", correct: false },
      { text: "log", correct: false },
      { text: "previous", correct: false },
    ],
  },
  {
    question: "What does `man command` do?",
    category: "cli",
    answers: [
      { text: "Shows manual page for command", correct: true },
      { text: "Runs command as manager", correct: false },
      { text: "Manually executes command", correct: false },
      { text: "Shows command manifest", correct: false },
    ],
  },
  {
    question: "Which command finds files by name?",
    category: "cli",
    answers: [
      { text: "find", correct: true },
      { text: "locate", correct: false },
      { text: "search", correct: false },
      { text: "where", correct: false },
    ],
  },
  {
    question: "What does `curl` do?",
    category: "cli",
    answers: [
      { text: "Transfers data from/to a server", correct: true },
      { text: "Curls text files", correct: false },
      { text: "Creates URLs", correct: false },
      { text: "Compresses URLs", correct: false },
    ],
  },
  {
    question: "Which command downloads files from the internet?",
    category: "cli",
    answers: [
      { text: "wget", correct: true },
      { text: "download", correct: false },
      { text: "get", correct: false },
      { text: "fetch", correct: false },
    ],
  },

  // Git & GitHub Questions (30)
  {
    question: "What is Git?",
    category: "git",
    answers: [
      { text: "A distributed version control system", correct: true },
      { text: "A programming language", correct: false },
      { text: "A web hosting service", correct: false },
      { text: "A text editor", correct: false },
    ],
  },
  {
    question: "What is the purpose of `git init`?",
    category: "git",
    answers: [
      { text: "Initialize a new Git repository", correct: true },
      { text: "Install Git", correct: false },
      { text: "Initialize GitHub account", correct: false },
      { text: "Start Git server", correct: false },
    ],
  },
  {
    question: "Which command stages files for commit?",
    category: "git",
    answers: [
      { text: "git add", correct: true },
      { text: "git stage", correct: false },
      { text: "git commit", correct: false },
      { text: "git push", correct: false },
    ],
  },
  {
    question: "What does `git commit -m 'message'` do?",
    category: "git",
    answers: [
      { text: "Saves staged changes with a message", correct: true },
      { text: "Sends message to other developers", correct: false },
      { text: "Adds a message to the repository", correct: false },
      { text: "Commits without saving", correct: false },
    ],
  },
  {
    question: "Which command shows the working tree status?",
    category: "git",
    answers: [
      { text: "git status", correct: true },
      { text: "git check", correct: false },
      { text: "git info", correct: false },
      { text: "git show", correct: false },
    ],
  },
  {
    question: "What does `git push` do?",
    category: "git",
    answers: [
      { text: "Uploads local commits to remote", correct: true },
      { text: "Downloads from remote", correct: false },
      { text: "Pushes files to staging", correct: false },
      { text: "Forces commit", correct: false },
    ],
  },
  {
    question: "Which command downloads changes from remote?",
    category: "git",
    answers: [
      { text: "git pull", correct: true },
      { text: "git push", correct: false },
      { text: "git fetch", correct: false },
      { text: "git download", correct: false },
    ],
  },
  {
    question: "What is the purpose of `git clone`?",
    category: "git",
    answers: [
      { text: "Copies a remote repository locally", correct: true },
      { text: "Creates a new branch", correct: false },
      { text: "Duplicates a file", correct: false },
      { text: "Clones the Git installation", correct: false },
    ],
  },
  {
    question: "Which command creates a new branch?",
    category: "git",
    answers: [
      { text: "git branch branch-name", correct: true },
      { text: "git create branch-name", correct: false },
      { text: "git new branch-name", correct: false },
      { text: "git checkout branch-name", correct: false },
    ],
  },
  {
    question: "How do you switch to a different branch?",
    category: "git",
    answers: [
      { text: "git checkout branch-name", correct: true },
      { text: "git switch branch-name", correct: false },
      { text: "git change branch-name", correct: false },
      { text: "git move branch-name", correct: false },
    ],
  },
  {
    question: "What does `git merge` do?",
    category: "git",
    answers: [
      { text: "Joins two branches together", correct: true },
      { text: "Deletes a branch", correct: false },
      { text: "Creates a copy", correct: false },
      { text: "Splits a branch", correct: false },
    ],
  },
  {
    question: "Which command shows commit history?",
    category: "git",
    answers: [
      { text: "git log", correct: true },
      { text: "git history", correct: false },
      { text: "git commits", correct: false },
      { text: "git show", correct: false },
    ],
  },
  {
    question: "What is a merge conflict?",
    category: "git",
    answers: [
      { text: "When Git can't automatically merge changes", correct: true },
      { text: "When two developers argue", correct: false },
      { text: "When the server crashes", correct: false },
      { text: "When a branch is deleted", correct: false },
    ],
  },
  {
    question: "Which command temporarily saves changes?",
    category: "git",
    answers: [
      { text: "git stash", correct: true },
      { text: "git save", correct: false },
      { text: "git store", correct: false },
      { text: "git temp", correct: false },
    ],
  },
  {
    question: "What does `git remote -v` show?",
    category: "git",
    answers: [
      { text: "Remote repository URLs", correct: true },
      { text: "Version of Git", correct: false },
      { text: "Verbose log", correct: false },
      { text: "Virtual branches", correct: false },
    ],
  },
  {
    question: "Which command undoes the last commit?",
    category: "git",
    answers: [
      { text: "git reset --soft HEAD~1", correct: true },
      { text: "git undo", correct: false },
      { text: "git revert", correct: false },
      { text: "git delete", correct: false },
    ],
  },
  {
    question: "What is GitHub?",
    category: "git",
    answers: [
      { text: "A web-based Git repository hosting service", correct: true },
      { text: "A Git command", correct: false },
      { text: "A version of Git", correct: false },
      { text: "A text editor", correct: false },
    ],
  },
  {
    question: "What is a Pull Request on GitHub?",
    category: "git",
    answers: [
      { text: "A request to merge code into a branch", correct: true },
      { text: "A request to download code", correct: false },
      { text: "A bug report", correct: false },
      { text: "A feature request", correct: false },
    ],
  },
  {
    question: "What is the default branch name in Git?",
    category: "git",
    answers: [
      { text: "main or master", correct: true },
      { text: "default", correct: false },
      { text: "primary", correct: false },
      { text: "trunk", correct: false },
    ],
  },
  {
    question: "Which command adds a remote repository?",
    category: "git",
    answers: [
      { text: "git remote add origin URL", correct: true },
      { text: "git add remote URL", correct: false },
      { text: "git remote URL", correct: false },
      { text: "git set remote URL", correct: false },
    ],
  },
  {
    question: "What does `git fetch` do?",
    category: "git",
    answers: [
      { text: "Downloads objects from remote without merging", correct: true },
      { text: "Downloads and merges immediately", correct: false },
      { text: "Uploads to remote", correct: false },
      { text: "Fetches file content only", correct: false },
    ],
  },
  {
    question: "What is a fork on GitHub?",
    category: "git",
    answers: [
      { text: "A copy of someone else's repository", correct: true },
      { text: "A Git command", correct: false },
      { text: "A type of branch", correct: false },
      { text: "A merge strategy", correct: false },
    ],
  },
  {
    question: "Which command shows differences between files?",
    category: "git",
    answers: [
      { text: "git diff", correct: true },
      { text: "git compare", correct: false },
      { text: "git changes", correct: false },
      { text: "git show", correct: false },
    ],
  },
  {
    question: "What does `git rm` do?",
    category: "git",
    answers: [
      { text: "Removes files from working tree and index", correct: true },
      { text: "Renames files", correct: false },
      { text: "Remote management", correct: false },
      { text: "Resets repository", correct: false },
    ],
  },
  {
    question: "What is the purpose of `.gitignore`?",
    category: "git",
    answers: [
      { text: "Specifies files Git should ignore", correct: true },
      { text: "Ignores Git commands", correct: false },
      { text: "Hides the Git folder", correct: false },
      { text: "Prevents commits", correct: false },
    ],
  },
  {
    question: "Which command creates and switches to a new branch?",
    category: "git",
    answers: [
      { text: "git checkout -b branch-name", correct: true },
      { text: "git branch -c branch-name", correct: false },
      { text: "git new-branch branch-name", correct: false },
      { text: "git switch -c branch-name", correct: false },
    ],
  },
  {
    question: "What does `git rebase` do?",
    category: "git",
    answers: [
      { text: "Reapplies commits on top of another base tip", correct: true },
      { text: "Resets the repository", correct: false },
      { text: "Removes the last commit", correct: false },
      { text: "Renames a branch", correct: false },
    ],
  },
  {
    question: "What is a GitHub Gist?",
    category: "git",
    answers: [
      { text: "A way to share code snippets", correct: true },
      { text: "A type of repository", correct: false },
      { text: "A Git command", correct: false },
      { text: "A bug tracking tool", correct: false },
    ],
  },
  {
    question: "Which command shows who modified each line?",
    category: "git",
    answers: [
      { text: "git blame", correct: true },
      { text: "git who", correct: false },
      { text: "git author", correct: false },
      { text: "git modify", correct: false },
    ],
  },
  {
    question: "What does `git tag` do?",
    category: "git",
    answers: [
      { text: "Creates a reference to a specific commit", correct: true },
      { text: "Labels a branch", correct: false },
      { text: "Tags a user", correct: false },
      { text: "Marks files for deletion", correct: false },
    ],
  },
];
