const dotenv = require('dotenv');
const fs = require('fs');

// Загружаем .env с указанием кодировки UTF-8
const envPath = './.env';
const envConfig = dotenv.parse(fs.readFileSync(envPath, 'utf8'));

// Вручную добавляем переменные в process.env
for (const key in envConfig) {
    process.env[key] = envConfig[key];
}

console.log('✅ .env файл загружен с правильной кодировкой!');
console.log('');

console.log('=== ИНФОРМАЦИЯ О СТУДЕНТЕ ===');
console.log(`Имя: ${process.env.FIRST_NAME}`);
console.log(`Фамилия: ${process.env.LAST_NAME}`);
console.log(`Группа: ${process.env.GROUP_NUMBER}`);
console.log(`Номер в списке: ${process.env.STUDENT_ID}`);
console.log(`Порт: ${process.env.PORT}`);
console.log(`Режим разработки: ${process.env.DEV_MODE}`);