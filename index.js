console.log('Backend server is starting...');
const express = require('express');
const http = require('http');

const server = http.createServer((req,res)=> {
    //res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello from the backend server!\n');
});

const PORT =2000;
server.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});