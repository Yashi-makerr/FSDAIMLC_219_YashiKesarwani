const os=require('os');

console.log("OS Architecture: ",os.arch()); // 'x64'
console.log("Os platform: ",os.platform());
console.log(os.cpus());
console.log("CPU cores: ",os.cpus().length);
console.log("Free memory: ",os.freemem());
console.log("Total memory: ",os.totalmem());
console.log("Hostname: ",os.hostname());
console.log("OS uptime: ",os.uptime());
console.log(os.homedir());
console.log(os.tmpdir());