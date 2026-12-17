const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 10000;
const server = http.createServer((req,res)=>{
  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Access-Control-Allow-Methods","GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers","Content-Type");
  if(req.method==="OPTIONS"){res.writeHead(204);return res.end();}
  if(req.url==="/health"){res.writeHead(200,{"Content-Type":"application/json; charset=utf-8"});return res.end(JSON.stringify({service:"GAME OF ROOMS — THE NEWS LEGENDS",status:"online",version:"0.3.0"}));}
  if(req.url==="/sessions"){res.writeHead(200,{"Content-Type":"application/json; charset=utf-8"});return res.end(JSON.stringify({sessions:[],message:"Aucune session disponible pour le moment."}));}
  if(req.url==="/"||req.url==="/index.html"){fs.readFile(path.join(__dirname,"index.html"),(err,data)=>{if(err){res.writeHead(500);return res.end("index.html introuvable");}res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(data);});return;}
  res.writeHead(404,{"Content-Type":"application/json"});res.end(JSON.stringify({error:"Route introuvable"}));
});
server.listen(PORT,"0.0.0.0",()=>console.log("GAME OF ROOMS server on "+PORT));
