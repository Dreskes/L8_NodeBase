

const os = require('os');
const dotenv = require('dotenv');

// Загружаем переменные окружения
dotenv.config();

// Функция 1: Основная информация о ОС
function getOSInfo() {
    console.log('=== ОСНОВНАЯ ИНФОРМАЦИЯ О ОПЕРАЦИОННОЙ СИСТЕМЕ ===');
    console.log(`📱 Платформа: ${os.platform()}`);
    console.log(`📊 Архитектура: ${os.arch()}`);
    console.log(`💾 Свободная память: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    console.log(`💽 Всего памяти: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    console.log(`🏠 Главная директория: ${os.homedir()}`);
    console.log(`🖥️ Имя хоста: ${os.hostname()}`);
    console.log(`⚡ Процессор: ${os.cpus()[0].model}`);
    console.log(`🔄 Время работы: ${(os.uptime() / 3600).toFixed(2)} часов`);
    
    // Информация о сети
    console.log('\n=== СЕТЕВЫЕ ИНТЕРФЕЙСЫ ===');
    const networkInterfaces = os.networkInterfaces();
    Object.keys(networkInterfaces).forEach(interfaceName => {
        console.log(`🔗 ${interfaceName}:`);
        networkInterfaces[interfaceName].forEach(interface => {
            if (interface.family === 'IPv4' && !interface.internal) {
                console.log(`   📍 IPv4: ${interface.address}`);
            }
        });
    });
}

// Функция 2: Проверка свободной памяти
function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    const requiredMemoryGB = 4;
    
    console.log('\n=== ПРОВЕРКА СВОБОДНОЙ ПАМЯТИ ===');
    console.log(`💾 Свободно памяти: ${freeMemoryGB.toFixed(2)} GB`);
    console.log(`🎯 Требуется: ${requiredMemoryGB} GB`);
    
    if (freeMemoryGB > requiredMemoryGB) {
        console.log('✅ Памяти достаточно (больше 4GB)');
        return true;
    } else {
        console.log('❌ Памяти недостаточно (меньше 4GB)');
        return false;
    }
}

// Функция 3: Проверка режима доступа
function checkAccessMode() {
    const mode = process.env.MODE;
    console.log('\n=== ПРОВЕРКА РЕЖИМА ДОСТУПА ===');
    console.log(`🔐 Текущий режим: ${mode}`);
    
    return mode === 'admin';
}

// Функция для вызова getOSInfo с проверкой прав
function getOSInfoWithPermission() {
    if (checkAccessMode()) {
        console.log('\n✅ Доступ разрешен! Выводим информацию об ОС:');
        getOSInfo();
    } else {
        console.log('\n❌ Доступ запрещен! Функция getOSInfo доступна только в режиме admin');
        console.log('💡 Измените MODE=admin в файле .env для получения доступа');
    }
}

// Главная функция
function main() {
    console.log('=== СИСТЕМНЫЙ МОНИТОР ===');
    console.log(`👤 Пользователь: ${process.env.FIRST_NAME} ${process.env.LAST_NAME}`);
    console.log(`🎓 Группа: ${process.env.GROUP_NUMBER}`);
    console.log(`🔢 Номер в списке: ${process.env.STUDENT_ID}`);
    
    // Вызываем все функции
    getOSInfoWithPermission();
    checkFreeMemory();
    
    // Дополнительная информация
    console.log('\n=== ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ ===');
    console.log(`📂 Текущая директория: ${process.cwd()}`);
    console.log(`🖥️  Пользователь ОС: ${os.userInfo().username}`);
    console.log(`📦 Версия Node.js: ${process.version}`);
}

// Запускаем программу
main();
