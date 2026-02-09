const url=require('url');

const myurl= new URL("http://localhost:3000/login?user=admin&role=teacher");

console.log(myurl.hostname); // 'localhost'
console.log(myurl.pathname); // '/login'
console.log(myurl.searchParams.get("user")); // 'admin'
console.log(myurl.searchParams.get("role")); // 'teacher'
console.log(myurl.protocol); 
console.log(myurl.port);
console.log(myurl.search); //question mark ke baad ki credentials show hota h

console.log(myurl.toString())
console.log(myurl.href)