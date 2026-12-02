import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendDir = path.resolve(__dirname, '../frontend');
const frontendPkg = path.join(frontendDir, 'package.json');
const frontendDistIndex = path.join(frontendDir, 'dist', 'index.html');

const forceBuild = process.argv.includes('--force');
const isRender = process.env.RENDER === 'true';

if (!fs.existsSync(frontendPkg)) {
  console.log('[Build] frontend/package.json not found — skipping frontend build.');
  process.exit(0);
}

if (!forceBuild && !isRender && fs.existsSync(frontendDistIndex)) {
  console.log('[Build] frontend/dist already exists — skipping build.');
  process.exit(0);
}

try {
  console.log('[Build] Installing frontend dependencies (including devDependencies)...');
  const buildEnv = { ...process.env, NODE_ENV: 'development' };

  execSync('npm install --include=dev', {
    cwd: frontendDir,
    stdio: 'inherit',
    env: buildEnv,
  });

  console.log('[Build] Building React frontend for production...');
  execSync('npm run build', {
    cwd: frontendDir,
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'production' },
  });

  console.log('[Build] ✅ Frontend build ready at frontend/dist');
} catch (err) {
  console.warn(`[Build] ⚠️ Frontend build skipped/failed: ${err.message}`);
  // Do not crash backend install if frontend build fails unexpectedly
  process.exit(0);
}
