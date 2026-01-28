/*


*/

const fs = require("fs");

//returns nothings
// fs.writeFileSync("./test.txt", "hello world");

//overwrite the pervious file  ->asyn file
fs.writeFile("./test.txt", "hey i am asyn file", (err) => {});

//sync file reading
const result = fs.readFileSync("./contacts.txt", "utf-8");
console.log(result);

//async file reading..
fs.readFile("./contacts.txt", "utf-8", (err, res) => {
  if (err) {
    console.log("Error", err);
  } else {
    console.log(res);
  }
});
