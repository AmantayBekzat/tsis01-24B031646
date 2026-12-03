import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const file of ['check-core.mjs', 'check-static.mjs', 'check-controller.mjs', 'check-refactor.mjs', 'check-bindings.mjs']) {
  const result = spawnSync(process.execPath, [join(root, 'tools', file)], {cwd: root, stdio: 'inherit'});
  if (result.status !== 0) process.exit(result.status || 1);
}
