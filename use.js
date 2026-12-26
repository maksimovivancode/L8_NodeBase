const { loadData } = require('./loader');
const { sortStrings } = require('./sorting');
const { writeAsync } = require('./files');

async function main() {
  const result = await loadData(
    'https://jsonplaceholder.typicode.com/users'
  );
  if (result.error) {
  console.error(result.error);
  return;
  }
  const names = result.data.map(user => user.name);
  const sortedNames = sortStrings(names);
  const emails = sortedNames.map(name =>
  result.data.find(user => user.name === name).email
);
  await writeAsync('users/names.txt', sortedNames.join('\n'), __dirname);
  await writeAsync('users/emails.txt', emails.join('\n'), __dirname);
  console.log(emails);  
  console.log(sortedNames);
}

main();