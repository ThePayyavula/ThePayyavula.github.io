// Copies a pinned version of Sveltia CMS into public/admin/cms so the editor
// never loads code from a third-party CDN. To upgrade:
//   node scripts/update-cms.mjs 5.8.0
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) {
  console.error('Usage: node scripts/update-cms.mjs <version>, for example 5.7.5');
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), 'sveltia-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const tgz = execFileSync(npm, ['pack', `@sveltia/cms@${version}`, '--pack-destination', tmp, '--silent'], {
  encoding: 'utf8',
  shell: process.platform === 'win32',
}).trim().split('\n').pop();
execFileSync('tar', ['-xzf', tgz], { cwd: tmp }); // relative path: GNU tar reads "C:" as a host

const out = 'public/admin/cms';
rmSync(out, { recursive: true, force: true });
cpSync(join(tmp, 'package', 'dist'), out, { recursive: true, filter: (src) => !src.endsWith('.map') });
writeFileSync(join(out, 'VERSION'), version + '\n');
rmSync(tmp, { recursive: true, force: true });
console.log(`Sveltia CMS ${version} copied to ${out} (${readdirSync(out).length} entries)`);
