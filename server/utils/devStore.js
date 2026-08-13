const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function readCollection(name) {
  ensureDataDir();
  const filePath = path.join(dataDir, `${name}.json`);
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}

function writeCollection(name, items) {
  ensureDataDir();
  const filePath = path.join(dataDir, `${name}.json`);
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf8');
}

function addItem(name, item) {
  const items = readCollection(name);
  const record = { _id: Date.now().toString(), ...item, createdAt: new Date().toISOString() };
  items.unshift(record);
  writeCollection(name, items);
  return record;
}

module.exports = { readCollection, addItem };
