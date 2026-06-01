#!/usr/bin/env node
/**
 * Validation script — checks project integrity before merge.
 * Run via: npm test
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

let passed = 0;
let failed = 0;

function check(label, fn) {
  try {
    fn();
    console.log(`  ✓ ${label}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${label}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

function fileExists(rel) {
  const abs = path.join(__dirname, rel);
  if (!fs.existsSync(abs)) throw new Error(`Missing: ${rel}`);
}

function syntaxCheck(rel) {
  execFileSync(process.execPath, ['--check', path.join(__dirname, rel)], { stdio: 'pipe' });
}

function notTracked(rel) {
  try {
    execFileSync('git', ['ls-files', '--error-unmatch', rel], { stdio: 'pipe', cwd: __dirname });
    throw new Error(`${rel} is tracked by git — it must stay out of version control`);
  } catch (err) {
    if (err.message.includes('tracked by git')) throw err;
    // git ls-files exits non-zero when file is not tracked — that's what we want
  }
}

console.log('\n=== Vincent Akajiaku Portfolio — Validation ===\n');

console.log('Required files:');
check('index.html', () => fileExists('index.html'));
check('server.js', () => fileExists('server.js'));
check('package.json', () => fileExists('package.json'));
check('css/style.css', () => fileExists('css/style.css'));
check('js/main.js', () => fileExists('js/main.js'));
check('js/projects-loader.js', () => fileExists('js/projects-loader.js'));
check('data/db.js', () => fileExists('data/db.js'));
check('.env.example', () => fileExists('.env.example'));
check('.gitignore', () => fileExists('.gitignore'));

console.log('\nAdmin panel files:');
['login.html', 'dashboard.html', 'add-project.html', 'edit-project.html', 'recycle-bin.html', 'admin.css', 'admin.js']
  .forEach(f => check(`admin/${f}`, () => fileExists(`admin/${f}`)));

console.log('\nJS syntax:');
check('server.js', () => syntaxCheck('server.js'));
check('js/main.js', () => syntaxCheck('js/main.js'));
check('js/projects-loader.js', () => syntaxCheck('js/projects-loader.js'));
check('data/db.js', () => syntaxCheck('data/db.js'));

console.log('\nSecurity — sensitive files must NOT be in git:');
check('.env not committed', () => notTracked('.env'));

console.log(`\n${'─'.repeat(48)}`);
console.log(`  ${passed} passed, ${failed} failed`);
console.log(`${'─'.repeat(48)}\n`);

if (failed > 0) {
  console.error('Validation FAILED — fix errors above before merging.\n');
  process.exit(1);
} else {
  console.log('Validation PASSED — safe to merge.\n');
}
