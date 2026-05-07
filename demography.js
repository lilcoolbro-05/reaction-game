function greeting(name,callback) {
    setTimeout(() => {
        callback(null, 'Good afternoon '+name)},3000);
    
}
greeting("John", (error, greetMessage) => {
    if (error) {
        console.error(err);
    } 
        console.log(greetMmessage);
    
});
