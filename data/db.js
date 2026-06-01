'use strict';

const fs   = require('fs');
const path = require('path');
const crypto = require('crypto');

const PROJECTS_FILE   = path.join(__dirname, 'projects.json');
const RECYCLE_FILE    = path.join(__dirname, 'recycle-bin.json');

function read(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [];
  }
}

function write(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = {
  readProjects:    () => read(PROJECTS_FILE),
  writeProjects:   (arr) => write(PROJECTS_FILE, arr),
  readRecycleBin:  () => read(RECYCLE_FILE),
  writeRecycleBin: (arr) => write(RECYCLE_FILE, arr),
  generateId:      () => crypto.randomUUID()
};
