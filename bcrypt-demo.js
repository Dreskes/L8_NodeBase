const bcrypt = require('bcrypt');

console.log('=== DEMO BCRYPT ===');
console.log('Heshirovanie 13 paroley...\n');

async function demo() {
  const passwords = [
    'simple123',
    'MyPassword!',
    'VeryLongPasswordWithSpecialChars@123',
    'admin',
    'qwerty123456',
    'P@ssw0rd!',
    'SuperSecretPassword2024!',
    'test',
    '1234567890',
    'Complex!Pass#Word$2024',
    'another_password',
    'HelloWorld123!',
    'FinalTestPassword@999'
  ];

  console.log('№  | Vremya (ms) | Parol');
  console.log('---|-------------|-------------------');

  for (let i = 0; i < passwords.length; i++) {
    const password = passwords[i];
    const start = Date.now();
    const hash = await bcrypt.hash(password, 12);
    const end = Date.now();
    const duration = end - start;
    
    console.log(`${(i + 1).toString().padStart(2)} | ${duration.toString().padStart(11)} | ${password}`);
  }

  console.log('\n=== ANALIZ VREMENT ===');
  console.log('1. Bcrypt specialno medlennyy dlya zashchity ot bruteforce');
  console.log('2. Salt rounds = 12 oznachaet 2^12 iteraciy algoritma');
  console.log('3. Raznoe vremya vypolneniya - eto norma');
  console.log('4. Medlennoe heshirovanie povyshaet bezopasnost');
}

demo().catch(console.error);