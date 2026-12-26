const bcrypt = require("bcrypt");
const passwords = [
  'password1',
  'password2',
  'password3',
  'password4',
  'password5',
  'password6',
  'password7',
  'password8',
  'password9',
  'password10',
  'password11',
  'password12',
  'password13'
];

async function hashPassword(password) {
  const start = performance.now();

  const hash = await bcrypt.hash(password, 10);

  const end = performance.now();

  console.log(`${password}: ${(end - start).toFixed(2)} ms`);

  return hash;
}
async function hashAllPasswords() {
  await Promise.all(
    passwords.map(password => hashPassword(password))
  );
}

hashAllPasswords().catch(console.error);
/*
При одновременном запуске 13 операций хеширования
пароли завершали обработку группами по четыре.

Это связано с тем, что пул рабочих потоков libuv
по умолчанию содержит четыре потока.

Оставшиеся операции ожидают освобождения потоков,
поэтому время их выполнения увеличивается.

Замеренное время включает время хеширования
и время ожидания задачи в очереди.
*/