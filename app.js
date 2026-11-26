const port = process.env.PORT || process.env.SERVER_PORT || 3000;
const http = require('http');
const { spawn } = require('child_process');
const DEBUG = (process.env.DEBUG || 'false') === 'true';

function log(level, msg) {
  if (!DEBUG && level === 'DEBUG') return;
  const timestamp = new Date().toISOString().replace(/T/, ' ').replace(/\..+/, '');
  console.log(`[${timestamp}] [${level}] ${msg}`);
}
const info = (msg) => log('INFO', msg);
const debug = (msg) => log('DEBUG', msg);

const startScript = spawn('bash', ['/app/start.sh'], {
  stdio: ['pipe', 'pipe', 'pipe']
});

startScript.stdout.on('data', (data) => {
  debug(`[start.sh] ${data.toString().trim()}`);
});
startScript.stderr.on('data', (data) => {
  debug(`[start.sh ERROR] ${data.toString().trim()}`);
});
startScript.on('error', (error) => {
  debug(`Failed to start script: ${error.message}`);
});

process.on('SIGINT', () => {
  debug('Received SIGINT, cleaning up...');
  startScript.kill();
  process.exit(0);
});
process.on('SIGTERM', () => {
  debug('Received SIGTERM, cleaning up...');
  startScript.kill();
  process.exit(0);
});

info("Starting Server...");

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(port, () => {
  info(`server is listening on port ${port}`);
});
