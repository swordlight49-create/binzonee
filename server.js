// server.js - minimal BinZone demo server
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const DATA_FILE = path.join(__dirname, 'data.json');
const PORT = process.env.PORT || 3000;
function loadData(){ if(!fs.existsSync(DATA_FILE)){ const init={ users: { 'Nhat1901': { password:'19012015', points:0, gems:0, pending:[], history:[], role:'admin' } }, requests:[], nextRequestId:1, sessions:{}, logs:[] }; fs.writeFileSync(DATA_FILE, JSON.stringify(init,null,2)); return init; } return JSON.parse(fs.readFileSync(DATA_FILE,'utf8')); }
function saveData(d){ fs.writeFileSync(DATA_FILE, JSON.stringify(d,null,2)); }
const app = express();
app.use(bodyParser.json());
app.get('/', (req,res)=> res.send('<h3>BinZone server running. Use the API endpoints.</h3>'));
app.listen(PORT, ()=> console.log('BinZone server on http://localhost:'+PORT));
// This minimal file is a placeholder. Replace with full server.js from the chat when ready.
