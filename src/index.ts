//const http = require("http");
import * as http  from "http"


const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.write("Hello World\n");
  response.write("Hola Mundo\n");
  response.end("goodbye World"); 
}); 

server.listen(3303);

