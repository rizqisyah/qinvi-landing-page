// Build lalu upload website ke VPS: node deploy.mjs
// Butuh ssh/scp/tar (sudah ada di Windows 10+). Isi `deploy` di config.mjs dulu.
// Hanya file landing page yang ditimpa; folder lain di server (mis. /TemaJawa/) tidak disentuh.
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deploy } from './config.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(SRC, '../landingpage');
const ARCHIVE = join(tmpdir(), 'qinvi-site.tar.gz');
const REMOTE_ARCHIVE = '/tmp/qinvi-site.tar.gz';
const TAR = process.platform === 'win32' && existsSync('C:\\Windows\\System32\\tar.exe') ? 'C:\\Windows\\System32\\tar.exe' : 'tar';

if (!deploy.host || !deploy.dir) {
  console.error('Isi dulu `deploy.host` dan `deploy.dir` di config.mjs, contoh host: root@103.123.45.67');
  process.exit(1);
}

const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });
const step = (msg) => console.log(`\n▸ ${msg}`);

step('Build');
run(process.execPath, [join(SRC, 'build.mjs')]);

step('Membungkus file');
rmSync(ARCHIVE, { force: true });
// Laporan keamanan server tersimpan di folder build; jangan sampai ikut publik.
const PRIVATE = ['cek-keamanan.txt', 'cek-lanjut.txt', 'malware-induk.txt', 'scan-keamanan.txt', 'tentang/scan-keamanan.txt'];
run(TAR, ['-czf', ARCHIVE, '-C', OUT, '--exclude', './assets/index-*', '--exclude', './__*', ...PRIVATE.flatMap((f) => ['--exclude', `./${f}`]), '.']);

step(`Upload ke ${deploy.host}`);
run('scp', ['-P', String(deploy.port), ARCHIVE, `${deploy.host}:${REMOTE_ARCHIVE}`]);

step(`Backup landing page lama & ekstrak ke ${deploy.dir}`);
const files = 'index.html 404.html assets harga demo tentang kontak kebijakan-privasi syarat-ketentuan sitemap.xml robots.txt';
const remote = [
  'B=~/qinvi-landing-backup-$(date +%Y%m%d-%H%M%S).tar.gz',
  `mkdir -p '${deploy.dir}'`,
  `cd '${deploy.dir}'`,
  `{ ls -d ${files} 2>/dev/null | xargs -r tar -czf "$B" || true; }`,
  `tar -xzf ${REMOTE_ARCHIVE} -C '${deploy.dir}'`,
  `rm -f ${REMOTE_ARCHIVE}`,
  'echo "Backup versi lama: $B"',
].join(' && ');
run('ssh', ['-p', String(deploy.port), deploy.host, remote]);

console.log('\n✓ Website sudah ter-upload. Buka https://qinvi.id lalu tekan Ctrl+F5.');
