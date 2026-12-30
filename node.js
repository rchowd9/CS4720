const http = require("http");

http.createServer(function(request, response) {
    response.writeHead(400, {"Content-Type":"text/html"})
    if (request.url === "/hello")
    {
        response.write("<h2> BAD GATEWAY <h2>")
    }

    else
    {
        response.write("<h1>Hello, Node.js!</h1>");
    }
    response.end();
}).listen(3000);
