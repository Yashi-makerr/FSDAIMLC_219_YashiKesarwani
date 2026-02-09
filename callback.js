//without callback
// function getBook(){
//     setTimeout(function(){
//         return "Book!";
//     }, 1000);
// }

// let book=getBook();
// console.log(book); //undefined

//with callback
// function getBook(callback){
//     setTimeout(function(){
//         callback("Book!");
//     }, 1000);   
// }
// getBook(function(book){
//     console.log(book); //Book!
// });

//callback hell example
function getBook(callback){
    setTimeout(function(){
        callback("Math Book!");
    }, 1000);   
}
function getAuthor(book, callback){
    setTimeout(function(){
        callback("Author of " + book + " is John Doe.");
    }, 1000);   
}
function getPublisher(author, callback){
    setTimeout(function(){
        callback("Publisher of " + author + " is ABC Publishing.");
    }, 1000);
}
getBook(function(book){
    console.log(book);  
    getAuthor(book, function(author){
        console.log(author);
        getPublisher(author, function(publisher){
            console.log(publisher);
        }
        );
    });
});
