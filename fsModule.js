//asynchronous file read
// const fs=require("fs");

// fs.readFile("data.txt","utf8",(err,data)=>{
//     if(err){
//         console.error("Error reading file:",err);
//         return;
//     }   
//     console.log("File contents:",data);
// });
// console.log("request 2nd data from file");
// console.log("request 3rd data from file");


//synchronous file read
// const fs=require("fs");
// try{
//     const data=fs.readFileSync("data.txt","utf8");
//     console.log("Synchronous file contents:",data);
// }catch(err){
//     console.error("Error reading file synchronously:",err);

// }
// console.log("This is after the synchronous read operation.");
// console.log("request 2nd data from file");
// console.log("request 3rd data from file");

//writing file(async/non-blocking)
// const fs=require("fs");
// fs.writeFile("output.txt","This is some output data.",(err)=>{
//     if(err){
//         console.error("Error writing file:",err);
//         return;
//     }   
//     console.log("File written successfully.");
// });

// const fs=require("fs");
// fs.appendFile("output.txt","\nAppending new data to the file.",(err)=>{
//     if(err){
//         console.error("Error appending to file:",err);
//         return;
//     }   
//     console.log("Data appended successfully.");
// });

// const fs=require("fs");
// fs.unlink("output.txt",(err)=>{
//     if(err){
//         console.error("Error deleting file:",err);
//         return;
//     }
//     console.log("File deleted successfully.");
// });

// const fs=require("fs");
// fs.rename("data.txt","renamedData.txt",(err)=>{
//     if(err){
//         console.error("Error renaming file:",err);
//         return;
//     }
//     console.log("File renamed successfully.");
// });

//making folder
const fs=require("fs");
fs.mkdir("newFolder",(err)=>{
    if(err){
        console.error("Error creating folder:",err);
        return;
    }
    console.log("Folder created successfully.");
});