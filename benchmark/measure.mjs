import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { performance } from 'node:perf_hooks';
import { execFileSync } from 'node:child_process';

const root = import.meta.dirname;
const nativeDir = path.join(root, 'native');
const reactDir = path.join(root, 'react');

async function walkFiles(dir) {
  const out = [];
  async function visit(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await visit(full);
      } else if (entry.isFile()) {
        out.push(full);
      }
    }
  }
  await visit(dir);
  return out.sort();
}

async function measureFiles(files, baseDir) {
  const details = [];
  let rawBytes = 0;
  let gzipBytes = 0;
  let lines = 0;
  for (const file of files) {
    const buf = await fs.readFile(file);
    const gz = zlib.gzipSync(buf, { level: 9 });
    const lineCount = buf.toString('utf8').split(/\r?\n/).length;
    rawBytes += buf.length;
    gzipBytes += gz.length;
    lines += lineCount;
    details.push({
      file: path.relative(baseDir, file),
      rawBytes: buf.length,
      gzipBytes: gz.length,
      lines: lineCount
    });
  }
  return { count: files.length, rawBytes, gzipBytes, lines, details };
}

async function dirStats(dir) {
  let bytes = 0;
  let files = 0;
  async function visit(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await visit(full);
      } else if (entry.isFile()) {
        const st = await fs.stat(full);
        bytes += st.size;
        files += 1;
      }
    }
  }
  await visit(dir);
  return { bytes, files };
}

async function main() {
  // Clean React artifacts so install and build timings are real
  await fs.rm(path.join(reactDir, 'node_modules'), { recursive: true, force: true });
  await fs.rm(path.join(reactDir, 'dist'), { recursive: true, force: true });
  await fs.rm(path.join(reactDir, 'package-lock.json'), { force: true });

  const tInstall0 = performance.now();
  execFileSync('npm', ['install', '--no-audit', '--no-fund'], {
    cwd: reactDir,
    stdio: 'pipe'
  });
  const installMs = Math.round(performance.now() - tInstall0);

  const lockRaw = JSON.parse(await fs.readFile(path.join(reactDir, 'package-lock.json'), 'utf8'));
  const installedPackages = Object.keys(lockRaw.packages || {}).filter((k) => k !== '').length;
  const reactPkg = JSON.parse(await fs.readFile(path.join(reactDir, 'node_modules/react/package.json'), 'utf8'));
  const vitePkg = JSON.parse(await fs.readFile(path.join(reactDir, 'node_modules/vite/package.json'), 'utf8'));

  const nodeModulesStats = await dirStats(path.join(reactDir, 'node_modules'));

  const tBuild0 = performance.now();
  execFileSync('npm', ['run', 'build'], {
    cwd: reactDir,
    stdio: 'pipe'
  });
  const buildMs = Math.round(performance.now() - tBuild0);

  const nativeFiles = await walkFiles(nativeDir);
  const nativeMetrics = await measureFiles(nativeFiles, nativeDir);

  const reactSourceFiles = [
    path.join(reactDir, 'package.json'),
    path.join(reactDir, 'vite.config.js'),
    path.join(reactDir, 'index.html'),
    ...(await walkFiles(path.join(reactDir, 'src')))
  ];
  const reactSourceMetrics = await measureFiles(reactSourceFiles, reactDir);

  const reactDistFiles = await walkFiles(path.join(reactDir, 'dist'));
  const reactDistMetrics = await measureFiles(reactDistFiles, path.join(reactDir, 'dist'));

  const result = {
    environment: {
      node: process.version,
      react: reactPkg.version,
      vite: vitePkg.version,
      platform: `${process.platform}-${process.arch}`
    },
    native: {
      installMs: 0,
      buildMs: 0,
      installedPackages: 0,
      nodeModulesBytes: 0,
      nodeModulesFiles: 0,
      source: nativeMetrics,
      deployed: nativeMetrics
    },
    react: {
      installMs,
      buildMs,
      installedPackages,
      nodeModulesBytes: nodeModulesStats.bytes,
      nodeModulesFiles: nodeModulesStats.files,
      source: reactSourceMetrics,
      deployed: reactDistMetrics
    }
  };

  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
