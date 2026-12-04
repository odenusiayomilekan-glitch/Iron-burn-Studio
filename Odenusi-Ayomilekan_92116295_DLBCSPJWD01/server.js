const http = require('http');
const fs = require('fs');

const PORT = 5000;
const FILE = 'glows.json';

if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, '[]');

http.createServer((req, res) => {

	res.setHeader('Access-Control-Allow-Origin', '*');
	res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

	if (req.method === 'OPTIONS') return res.end();

	if (req.url === '/api/glows' && req.method === 'GET') {
		const data = fs.readFileSync(FILE, 'utf8');
		res.writeHead(200, { 'Content-Type': 'application/json' });
		res.end(data);
		}

	else if (req.url === '/api/glows' && req.method === 'POST') {
		let body = '';
		req.on('data', chunk => body += chunk);
		req.on('end', () => {
			const list = JSON.parse(fs.readFileSync(FILE, 'utf8') || '[]');
			list.push(JSON.parse(body));
			fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
			res.end(JSON.stringify({ ok: true}));
			});
		}
}).listen(PORT, () => console.log('Server on port ' + PORT));