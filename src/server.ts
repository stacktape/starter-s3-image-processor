import { createServer } from 'node:http';

// Test server for the pull-request preview receipt check. Not part of the starter.
const port = Number(process.env.PORT ?? 3000);
const server = createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('preview receipt test\n');
});
server.listen(port);
process.on('SIGTERM', () => server.close(() => process.exit(0)));
