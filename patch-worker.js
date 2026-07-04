const fs = require('fs');
const path = require('path');

const base = __dirname;
const src = path.join(base, '.open-next');
const dist = path.join(base, 'dist');

// Limpa e recria dist
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

// Copia estrutura necessária
for (const dir of ['cloudflare', 'middleware', '.build', 'server-functions']) {
  fs.cpSync(path.join(src, dir), path.join(dist, dir), { recursive: true });
}

// Copia todos os assets públicos gerados pelo OpenNext para a raiz publicada.
// Isso inclui _next, images, brands, favicon e novas pastas adicionadas em public/.
const assetsDir = path.join(src, 'assets');
for (const entry of fs.readdirSync(assetsDir)) {
  fs.cpSync(path.join(assetsDir, entry), path.join(dist, entry), { recursive: true });
}

// Aplica fix do ASSETS binding no worker
const workerSrc = fs.readFileSync(path.join(src, 'worker.js'), 'utf8');
const needle = '// - `Request`s are handled by the Next server';
if (!workerSrc.includes(needle)) {
  throw new Error('Ponto de inserção do worker não encontrado. Revise o patch para a versão atual do OpenNext.');
}

const fix = `// Serve static assets via ASSETS binding
            if ((request.method === 'GET' || request.method === 'HEAD') && env.ASSETS) {
                const assetResp = await env.ASSETS.fetch(request);
                if (assetResp.status !== 404) return assetResp;
            }
            // - \`Request\`s are handled by the Next server`;

const patched = workerSrc.replace(needle, fix);
fs.writeFileSync(path.join(dist, '_worker.js'), patched, 'utf8');

console.log('dist/ montado e worker patcheado com sucesso.');
