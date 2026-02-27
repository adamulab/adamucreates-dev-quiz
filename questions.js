const questions = [
  // HTML Questions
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

  // CSS Questions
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
    question: "Which property controls content overflow?",
    category: "css",
    answers: [
      { text: "overflow", correct: true },
      { text: "content-overflow", correct: false },
      { text: "scroll", correct: false },
      { text: "hidden", correct: false },
    ],
  },
  {
    question: "Which property creates a border?",
    category: "css",
    answers: [
      { text: "border", correct: true },
      { text: "outline", correct: false },
      { text: "border-style", correct: false },
      { text: "border-width", correct: false },
    ],
  },
  {
    question: "Which property controls letter spacing?",
    category: "css",
    answers: [
      { text: "letter-spacing", correct: true },
      { text: "word-spacing", correct: false },
      { text: "line-height", correct: false },
      { text: "text-spacing", correct: false },
    ],
  },
  {
    question: "Which property controls word spacing?",
    category: "css",
    answers: [
      { text: "word-spacing", correct: true },
      { text: "letter-spacing", correct: false },
      { text: "line-height", correct: false },
      { text: "text-spacing", correct: false },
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
  {
    question: "Which selector targets elements by ID?",
    category: "css",
    answers: [
      { text: "#id", correct: true },
      { text: ".id", correct: false },
      { text: "id", correct: false },
      { text: "*id", correct: false },
    ],
  },

  // JavaScript Questions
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
    question: "What is 2 - '2'?",
    category: "javascript",
    answers: [
      { text: "0", correct: true },
      { text: "'22'", correct: false },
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
    question: "What does 'hoisting' refer to in JavaScript?",
    category: "javascript",
    answers: [
      { text: "Moving declarations to top", correct: true },
      { text: "Lifting DOM elements", correct: false },
      { text: "Optimizing loops", correct: false },
      { text: "Event bubbling", correct: false },
    ],
  },
  {
    question: "What is a Promise in JavaScript?",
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
    question: "What is the difference between let and const?",
    category: "javascript",
    answers: [
      { text: "const cannot be reassigned", correct: true },
      { text: "let is block scoped", correct: false },
      { text: "const is function scoped", correct: false },
      { text: "No difference", correct: false },
    ],
  },
  {
    question: "What is a closure in JavaScript?",
    category: "javascript",
    answers: [
      { text: "Function with preserved scope", correct: true },
      { text: "A loop structure", correct: false },
      { text: "An object method", correct: false },
      { text: "A type of variable", correct: false },
    ],
  },
  {
    question: "What does the 'this' keyword refer to?",
    category: "javascript",
    answers: [
      { text: "Context depends on invocation", correct: true },
      { text: "Global object always", correct: false },
      { text: "Current function", correct: false },
      { text: "Parent object", correct: false },
    ],
  },
  {
    question: "What is event delegation?",
    category: "javascript",
    answers: [
      { text: "Parent handles child events", correct: true },
      { text: "Multiple event listeners", correct: false },
      { text: "Event bubbling prevention", correct: false },
      { text: "Async event handling", correct: false },
    ],
  },
  {
    question: "What does preventDefault() do?",
    category: "javascript",
    answers: [
      { text: "Stops default browser action", correct: true },
      { text: "Prevents event bubbling", correct: false },
      { text: "Stops script execution", correct: false },
      { text: "Prevents form submission", correct: false },
    ],
  },
  {
    question: "What is the purpose of use strict?",
    category: "javascript",
    answers: [
      { text: "Enable strict mode", correct: true },
      { text: "Optimize code", correct: false },
      { text: "Enable ES6 features", correct: false },
      { text: "Disable warnings", correct: false },
    ],
  },
];
