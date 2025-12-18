const http = require("http");
const server = http.createServer((req,res) => {
    if(req.method === "Get") {
    res.writeHead(200, {"content-type" : "text/plane"});
    res.end("you sent a get request"); }
    else if(req.method === "Post") {
        res.writeHead(200, {"content-type" : "text/plane"});
        res.end("you sent a post request");}
    else {
        res.writeHead(405, {"content-type" : "text/plane"});
        res.end("method not exists");}
});
server.listen(3000, () => console.log("server running on port 3000"));