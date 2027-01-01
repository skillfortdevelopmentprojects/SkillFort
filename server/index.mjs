import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { createApi } from './api.mjs';

/** The accounts and orders server on its own, for hosting beside the site. */
if (existsSync('.env')) process.loadEnvFile('.env');
const api = createApi();
const port = Number(process.env.PORT ?? 8787);

createServer((request, response) => {
  if (request.url.startsWith('/api/')) {
    request.url = request.url.slice(4);
    api(request, response);
  } else {
    response.writeHead(404).end();
  }
}).listen(port, () => console.log(`SkillFort accounts and orders on port ${port}`));
