const quizQuestions = [
    {
        question: "What keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/*", "#", "--"],
        answer: "//"
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["Number", "Float", "String", "Boolean"],
        answer: "Float"
    },
    {
        question: "What is the correct way to declare a constant in JavaScript?",
        options: ["var x = 10;", "let x = 10;", "const x = 10;", "constant x = 10;"],
        answer: "const x = 10;"
    },
    {
        question: "Which method is used to find the length of a string in JavaScript?",
        options: [".length", ".size()", ".count()", ".charCount()"],
        answer: ".length"
    },
    {
        question: "What will `console.log(typeof 'Hello')` output?",
        options: ["string", "object", "undefined", "char"],
        answer: "string"
    },
    {
        question: "What is the default value of an uninitialized variable in JavaScript?",
        options: ["null", "0", "undefined", "NaN"],
        answer: "undefined"
    },
    {
        question: "Which function is used to convert a string into an integer?",
        options: ["parseInt()", "parseFloat()", "Number()", "toInteger()"],
        answer: "parseInt()"
    },
    {
        question: "Which keyword is used to exit a loop in JavaScript?",
        options: ["stop", "break", "exit", "end"],
        answer: "break"
    },
    {
        question: "What is the output of `console.log(typeof [])`?",
        options: ["array", "object", "list", "undefined"],
        answer: "object"
    },
    {
        question: "Which operator is used to compare both value and type in JavaScript?",
        options: ["==", "===", "!=", "<>"],
        answer: "==="
    },
    {
        question: "Which function is used to display an alert box in JavaScript?",
        options: ["prompt()", "console.log()", "alert()", "display()"],
        answer: "alert()"
    },
    {
        question: "What is the output of `console.log(5 % 2)`?",
        options: ["2", "2.5", "0", "1"],
        answer: "1"
    },
    {
        question: "Which built-in method removes the last element from an array?",
        options: ["pop()", "shift()", "splice()", "removeLast()"],
        answer: "pop()"
    },
    {
        question: "Which of the following is a JavaScript data type?",
        options: ["Number", "String", "Boolean", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What does `typeof null` return?",
        options: ["null", "undefined", "object", "function"],
        answer: "object"
    },
    {
        question: "Which function is used to print something in JavaScript?",
        options: ["print()", "echo()", "console.log()", "display()"],
        answer: "console.log()"
    },
    {
        question: "Which of the following is NOT a valid way to define a function in JavaScript?",
        options: [
            "function myFunc() {}",
            "const myFunc = function() {}",
            "const myFunc = () => {}",
            "new function myFunc() {}"
        ],
        answer: "new function myFunc() {}"
    },
    {
        question: "What will `Boolean('false')` return?",
        options: ["true", "false"],
        answer: "true"
    },
    {
        question: "What will `console.log(2 + '2')` output?",
        options: ["4", "22", "'4'", "NaN"],
        answer: "22"
    },
    {
        question: "How do you write an IF statement in JavaScript?",
        options: ["if x == 5 then", "if (x == 5) {}", "if x = 5 then {}", "if x == 5 {}"],
        answer: "if (x == 5) {}"
    },
    {
        question: "What is the output of `console.log(typeof NaN)`?",
        options: ["NaN", "undefined", "number", "null"],
        answer: "number"
    },
    {
        question: "Which loop is guaranteed to execute at least once?",
        options: ["for", "while", "do...while", "none of the above"],
        answer: "do...while"
    },
    {
        question: "What will be the output of `console.log([] == ![])`?",
        options: ["true", "false"],
        answer: "true"
    },
    {
        question: "Which of the following is not a valid way to declare an array in JavaScript?",
        options: ["let arr = [];", "let arr = new Array();", "let arr = {}", "let arr = Array.of();"],
        answer: "let arr = {}"
    },
    {
        question: "What does `'5' - 3` return?",
        options: ["2", "'53'", "NaN", "Error"],
        answer: "2"
    },
    {
        question: "What does `setTimeout()` return?",
        options: ["The time delay value", "An interval ID", "A function reference", "undefined"],
        answer: "An interval ID"
    },
    {
        question: "How can you check if a variable `x` is an array?",
        options: ["x.isArray()", "Array.isArray(x)", "typeof x == 'array'", "x instanceof array"],
        answer: "Array.isArray(x)"
    },
    {
        question: "What will `console.log(typeof function() {})` print?",
        options: ["object", "function", "undefined", "null"],
        answer: "function"
    },
    {
        question: "What does `Promise.resolve(5).then(console.log)` output?",
        options: ["5", "undefined", "Promise {<fulfilled>: 5}", "Error"],
        answer: "5"
    },
    {
        question: "What will be the output of `console.log('5' + 5 - 5)`?",
        options: ["'505'", "50", "NaN", "Error"],
        answer: "50"
    },
    {
        question: "How can you prevent an event from bubbling up?",
        options: ["event.preventDefault()", "event.stopPropagation()", "event.stopBubbling()", "return false;"],
        answer: "event.stopPropagation()"
    },
    {
        question: "What will `[1, 2, 3] + [4, 5, 6]` output?",
        options: ["[1,2,3,4,5,6]", "'1,2,34,5,6'", "Error", "undefined"],
        answer: "'1,2,34,5,6'"
    },
    {
        question: "Which operator can be used to clone an object?",
        options: ["=", "Object.assign({}, obj)", "...obj", "Both b and c"],
        answer: "Both b and c"
    },
    {
        question: "Which method is used to remove the last element of an array?",
        options: ["pop()", "shift()", "splice()", "removeLast()"],
        answer: "pop()"
    },
    {
        question: "What will `console.log(1 == '1' && 1 === '1')` output?",
        options: ["true", "false"],
        answer: "false"
    },
    {
        question: "What does `console.log([] + [])` return?",
        options: ["[]", "''", "undefined", "'undefined'"],
        answer: "''"
    },
    {
        question: "What will `console.log(!!'false' == !!'true')` output?",
        options: ["true", "false"],
        answer: "true"
    },
    {
        question: "How to deep clone an object?",
        options: ["Object.assign({}, obj)", "JSON.parse(JSON.stringify(obj))", "obj.clone()", "obj.copy()"],
        answer: "JSON.parse(JSON.stringify(obj))"
    },
    {
        question: "What will `console.log(1 + -'1' + '2')` output?",
        options: ["'12'", "'02'", "NaN", "2"],
        answer: "'02'"
    }
];

export default quizQuestions;