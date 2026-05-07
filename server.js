let http = require('http');
let server =  http.createServer(function(req, res){    //api here
    if (req.url === '/'){
        res.end('Hello, World!');
    }else if (req.url === '/students'){
        let students = [
            {id: 1, name: 'Alice'},
            {id: 2, name: 'Bob'},
        ];
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(students));
    }
});
server.listen(6009);
console.log("Application is running on port 6009");