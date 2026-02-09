const crypto = require('crypto');


const password = "mysecretpassword";
// Hash the password using SHA-256
const hash = crypto.createHash('sha256').update(password).digest('hex');
console.log("Hashed Password: ", hash); 
console.log("Original password: ", password);


//create ("sha256") algorithm use karke password ko hash karna #create hash engine
//update() method se password ko hash object me add karna  #put data into engine
//digest() method se hash ko hexadecimal format me convert karna  # get final hashed result in hex format


// Generate a random 16-byte key
const token = crypto.randomBytes(16).toString('hex'); // Convert to hexadecimal string
console.log("Reset link: ", token);


//modern ,secure way to generate random bytes for cryptographic 
crypto.scrypt("password123", "salt", 64, (err, derivedkey) => {
    if(!err){
        console.log("Derived Key: ", derivedkey.toString('hex'));   
    }
});



// console.log("Generated Key: ", key.toString('hex'));
// // Generate a random 16-byte initialization vector (IV)
// const iv = crypto.randomBytes(16);
// console.log("Generated IV: ", iv.toString('hex'));

// // Create a cipher using the AES-256-CBC algorithm
// const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

// // Encrypt some data
// const plaintext = "Hello, World!";
// let encrypted = cipher.update(plaintext, 'utf8', 'hex');
// encrypted += cipher.final('hex');
// console.log("Encrypted Data: ", encrypted);
