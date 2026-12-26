const dotenv = require('dotenv');
const path = require('node:path');

const mode = process.argv[2] || 'development';

dotenv.config({
  path: path.resolve(__dirname, `.env.${mode}`)
});

console.log('Текущий режим:', process.env.MODE);