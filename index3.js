const dotenv = require('dotenv');
const path = require('path');

console.log('=== NPM МОДУЛИ - ДЕМОНСТРАЦИЯ ===');

// Загружаем соответствующий .env файл
function loadEnv() {
    const env = process.env.NODE_ENV || 'development';
    let envFile;
    
    switch (env) {
        case 'production':
            envFile = '.env.production';
            break;
        case 'domain':
            envFile = '.env.domain';
            break;
        default:
            envFile = '.env.development';
    }
    
    console.log(`🔧 Режим работы: ${env}`);
    console.log(`📁 Файл конфигурации: ${envFile}`);
    
    const result = dotenv.config({ path: path.resolve(process.cwd(), envFile) });
    
    if (result.error) {
        console.log('❌ Ошибка загрузки .env файла:', result.error);
        return null;
    } else {
        console.log('✅ Конфигурация загружена успешно');
        return env;
    }
}

// Главная функция
function main() {
    const currentEnv = loadEnv();
    
    if (!currentEnv) {
        console.log('🚫 Не удалось загрузить конфигурацию');
        return;
    }
    
    console.log('\n=== ИНФОРМАЦИЯ О ПРИЛОЖЕНИИ ===');
    console.log(`🎯 Текущий режим: ${process.env.MODE}`);
    console.log(`🌐 Порт: ${process.env.PORT}`);
    console.log(`🗄️ Хост БД: ${process.env.DB_HOST}`);
    console.log(`🔑 API ключ: ${process.env.API_KEY}`);
    console.log(`📧 Email администратора: ${process.env.ADMIN_EMAIL}`);
    
    // Дополнительные поля для разных режимов
    if (process.env.MODE === 'development' && process.env.DEBUG_MODE) {
        console.log(`🐛 Режим отладки: ${process.env.DEBUG_MODE}`);
    }
    
    if (process.env.MODE === 'domain' && process.env.DOMAIN_NAME) {
        console.log(`🌍 Доменное имя: ${process.env.DOMAIN_NAME}`);
        console.log(`🔒 SSL включен: ${process.env.SSL_ENABLED}`);
    }
    
    console.log(`📊 Уровень логирования: ${process.env.LOG_LEVEL}`);
    console.log(`🕒 Время запуска: ${new Date().toLocaleString()}`);
    
    console.log('\n=== СЕРВЕР ЗАПУЩЕН ===');
    console.log(`🚀 Используйте Ctrl+C для остановки`);
    
    // Имитация работы сервера
    let counter = 0;
    const interval = setInterval(() => {
        counter++;
        const timestamp = new Date().toLocaleTimeString();
        console.log(`[${timestamp}] Запрос #${counter} - Режим: ${process.env.MODE}`);
        
        if (counter >= 10) {
            console.log('\n✅ Демонстрация завершена!');
            clearInterval(interval);
        }
    }, 2000);
}

// Обработка graceful shutdown
process.on('SIGINT', () => {
    console.log('\n⚠️ Получен сигнал завершения...');
    console.log('👋 Сервер остановлен');
    process.exit(0);
});

// Запускаем приложение
main();