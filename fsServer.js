// const http=require('http');
// const fs=require('fs');

// const server=http.createServer((req,res)=>{
//     if(req.url==='/readfile'){
//         fs.readFile('renamedData.txt','utf8',(err,data)=>{
//             if(err){        
//                 res.writeHead(500,{'Content-Type':'text/plain'});
//                 res.end('Error reading file');
//                 return;
//             }
//             res.writeHead(200,{'Content-Type':'text/plain'});
//             res.end(data);
//         });
//     }else{
//         res.writeHead(404,{'Content-Type':'text/plain'});
//         res.end('Route Not Found');
//     }
// });

// const PORT = 3000;
// server.listen(PORT, () => {
//    console.log(`Server is running on http://localhost:${PORT}`);
// });


//write data to empData.json file in JSON format
// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req, res) => {
//     if (req.url === '/writefile') {
//         //JSON data (JavaScript object)
//         const empData = {   
//             id:101,
//             name: "John Doe",
//             department: "Engineering"
//         };

//         //Convert JavaScript object to JSON string
//         fs.writeFile(
//             'empData.json',
//             JSON.stringify(empData, null, 2), (err) => {
//                 if (err) {
//                     res.writeHead(500, { 'Content-Type': 'text/plain' });
//                     res.end('Error writing file');
//                     return;
//                 }
//                 res.writeHead(200, { 'Content-Type': 'text/plain' });
//                 res.end(JSON.stringify({'message': 'File written successfully'}));
//             }
//         );
//     } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('Route Not Found');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// });


const http=require('http');
const fs=require('fs');

const server=http.createServer((req,res)=>{
    if(req.url==='/readfile'){
        fs.readFile('empData.json','utf8',(err,data)=>{
            if(err){        
                res.writeHead(500,{'Content-Type':'text/plain'});
                res.end('Error reading file');
                return;
            }
            //convert JSON string to JavaScript object
            const empData = JSON.parse(data);
            res.writeHead(200,{'Content-Type':'application/json'});
            res.end(JSON.stringify(empData));
        });
    }else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end('Route Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
