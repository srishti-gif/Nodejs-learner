/*
node provide a run time environment to the js that helps it run outside the browser.
All the ui elements like window objects and dom features has been removed from nodejs
*/

// requiring the module.
const math = require("./Math");

console.log("Hello world");

const sum = math.add(2, 3);
const sub = math.subtract(9, 8);
console.log(`sum of the two numbers is ${sum}`);
console.log(`subtracting two number results in ${sub}`);
