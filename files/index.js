const fs = require('node:fs');
const path = require('node:path');

const TEST_DIR = path.resolve(__dirname, 'test-data');
const PROJECT_DIR = path.resolve(__dirname, '..');

const EXCLUDED = [
  'node_modules',
  '.git',
  '.env',
  '.env.development',
  '.env.production',
  '.env.domain',
  '.gitignore',
  'package.json',
  'package-lock.json'
]

function getTestPath(relativePath, baseDir = TEST_DIR) {
  if (
    typeof relativePath !== 'string' ||
    relativePath.trim() === '' ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error('Укажи относительный путь внутри test-data');
  }

  const targetPath = path.resolve(baseDir, relativePath);
  const fromTestDir = path.relative(baseDir, targetPath);

  if (
    !fromTestDir ||
    fromTestDir === '..' ||
    fromTestDir.startsWith(`..${path.sep}`) ||
    path.isAbsolute(fromTestDir)
  ) {
    throw new Error('Нельзя работать за пределами test-data');
  }

  return targetPath;
}

function writeSync(relativePath, content) {
  const filePath = getTestPath(relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

async function writeAsync(relativePath, content, baseDir = TEST_DIR) {
  const filePath = getTestPath(relativePath, baseDir);
  await fs.promises.mkdir(path.dirname(filePath), {
    recursive: true
  });
  await fs.promises.writeFile(filePath, content, 'utf8');
}

function readSync(relativePath) {
  return fs.readFileSync(getTestPath(relativePath), 'utf8');
}

async function readAsync(relativePath) {
  return fs.promises.readFile(getTestPath(relativePath), 'utf8');
}

// Запись нового содержимого полностью заменяет старое.
function replaceSync(relativePath, content) {
  writeSync(relativePath, content);
}

async function replaceAsync(relativePath, content) {
  await writeAsync(relativePath, content);
}

// Очистка оставляет файл на месте, но делает его пустым.
function clearSync(relativePath) {
  writeSync(relativePath, '');
}

async function clearAsync(relativePath) {
  await writeAsync(relativePath, '');
}

function removeNoiseSync(relativePath) {
  const cleaned = readSync(relativePath).replace(/\d/g, '').toLowerCase();
  writeSync(relativePath, cleaned);
  return cleaned;
}

async function removeNoiseAsync(relativePath) {
  const content = await readAsync(relativePath);
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  await writeAsync(relativePath, cleaned);
  return cleaned;
}

function copySync(sourcePath, destinationPath) {
  const source = getTestPath(sourcePath);
  const destination = getTestPath(destinationPath);

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

async function copyAsync(sourcePath, destinationPath) {
  const source = getTestPath(sourcePath);
  const destination = getTestPath(destinationPath);

  await fs.promises.mkdir(path.dirname(destination), { recursive: true });
  await fs.promises.copyFile(source, destination);
}

function createFolderSync(relativePath) {
  fs.mkdirSync(getTestPath(relativePath), { recursive: true });
}

async function createFolderAsync(relativePath) {
  await fs.promises.mkdir(getTestPath(relativePath), { recursive: true });
}

function removeFolderSync(relativePath) {
  fs.rmSync(getTestPath(relativePath), { recursive: true });
}

async function removeFolderAsync(relativePath) {
  await fs.promises.rm(getTestPath(relativePath), { recursive: true });
}
function printFilesSync(directory = PROJECT_DIR) {
  const entries = fs.readdirSync(directory, {
    withFileTypes: true
  });
  for (const entry of entries) {
    if (EXCLUDED.includes(entry.name)) {
      continue;
    }
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      printFilesSync(fullPath);
    } else if (entry.isFile()) {
      console.log(fullPath);
    }
  }
}
async function printFilesAsync(directory = PROJECT_DIR) {
  const entries = await fs.promises.readdir(directory, {
    withFileTypes: true
  });

  for (const entry of entries) {
    if (EXCLUDED.includes(entry.name)) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await printFilesAsync(fullPath);
    } else if (entry.isFile()) {
      console.log(fullPath);
    }
  }
}
function deleteAllSync(directory = TEST_DIR) {
  const entries = fs.readdirSync(directory, {
    withFileTypes: true
  });
  for(const entry of entries) {
    if (
      EXCLUDED.includes(entry.name) ||
      path.extname(entry.name) === ".js"
    ) {
      continue;
    }
    const fullPath = path.join(directory, entry.name);
    
    if(entry.isDirectory()) {
      deleteAllSync(fullPath);
      if(fs.readdirSync(fullPath).length === 0) {
        fs.rmdirSync(fullPath);
      }
    } else if (entry.isFile()) {
      fs.unlinkSync(fullPath);
    }
  }
}
async function deleteAllAsync(directory = TEST_DIR) {
  const entries = await fs.promises.readdir(directory, {
    withFileTypes: true
  });

  for (const entry of entries) {
    if (
      EXCLUDED.includes(entry.name) ||
      path.extname(entry.name) === '.js'
    ) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await deleteAllAsync(fullPath);

      const remaining = await fs.promises.readdir(fullPath);

      if (remaining.length === 0) {
        await fs.promises.rmdir(fullPath);
      }

    } else if (entry.isFile()) {
      await fs.promises.unlink(fullPath);
    }
  }
}
module.exports = {
  writeSync,
  writeAsync,
  readSync,
  readAsync,
  replaceSync,
  replaceAsync,
  clearSync,
  clearAsync,
  removeNoiseSync,
  removeNoiseAsync,
  copySync,
  copyAsync,
  createFolderSync,
  createFolderAsync,
  removeFolderSync,
  removeFolderAsync,
  printFilesSync,
  printFilesAsync,
  deleteAllSync,
  deleteAllAsync
};
