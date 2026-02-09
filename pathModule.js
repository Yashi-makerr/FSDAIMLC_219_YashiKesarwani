const path =require('path');

const filePath=path.join(__dirname,"files","abcd.txt");
console.log(filePath);  

const filePath2=path.join(
__dirname,
"..",
"..",
"files",
"abcd.txt");
console.log(filePath2);  // C:\Users\Dell\Desktop\backend\files\abcd.txt

console.log(path.basename(filePath)); // abcd.txt
console.log(path.dirname(filePath)); // C:\Users\Dell\Desktop\backend\files
console.log(path.extname("employee.pdf")); // .pdf
console.log(path.resolve("files","abcd.txt")); // C:\Users\Dell\Desktop\backend\files\abcd.txt


const filepath3=path.join("files","abcd.txt");
console.log(filepath3); //files\abcd.txt