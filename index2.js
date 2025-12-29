
const fs = require('fs');
const path = require('path');

// ==================== СИНХРОННЫЕ ФУНКЦИИ ====================

// 1. Функция записи в файл (синхронная)
function writeFileSync(filePath, data) {
    try {
        fs.writeFileSync(filePath, data, 'utf8');
        console.log(`✅ Файл ${filePath} успешно записан (синхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка записи файла ${filePath}:`, error.message);
        return false;
    }
}

// 2. Функция чтения из файла (синхронная)
function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`✅ Файл ${filePath} успешно прочитан (синхронно)`);
        return data;
    } catch (error) {
        console.error(`❌ Ошибка чтения файла ${filePath}:`, error.message);
        return null;
    }
}

// 3. Функция изменения информации в файле (синхронная)
function updateFileSync(filePath, newData) {
    try {
        fs.writeFileSync(filePath, newData, 'utf8');
        console.log(`✅ Файл ${filePath} успешно обновлен (синхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка обновления файла ${filePath}:`, error.message);
        return false;
    }
}

// 4. Функция удаления информации из файла (синхронная)
function clearFileSync(filePath) {
    try {
        fs.writeFileSync(filePath, '', 'utf8');
        console.log(`✅ Файл ${filePath} успешно очищен (синхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка очистки файла ${filePath}:`, error.message);
        return false;
    }
}

// 5. Функция, удаляющая шум из файла (синхронная)
function removeNoiseSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Удаляем все цифры и преобразуем большие буквы в маленькие
        let cleanedContent = content
            .replace(/\d/g, '') // удаляем цифры
            .toLowerCase(); // преобразуем в нижний регистр
            
        fs.writeFileSync(filePath, cleanedContent, 'utf8');
        console.log(`✅ Шум удален из файла ${filePath} (синхронно)`);
        return cleanedContent;
    } catch (error) {
        console.error(`❌ Ошибка очистки шума из файла ${filePath}:`, error.message);
        return null;
    }
}

// 6. Функция копирования файла (синхронная)
function copyFileSync(sourcePath, targetPath) {
    try {
        const data = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(targetPath, data, 'utf8');
        console.log(`✅ Файл скопирован из ${sourcePath} в ${targetPath} (синхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка копирования файла:`, error.message);
        return false;
    }
}

// 7. Функция создания папки (синхронная)
function createDirectorySync(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`✅ Папка ${dirPath} создана (синхронно)`);
        } else {
            console.log(`ℹ️ Папка ${dirPath} уже существует`);
        }
        return true;
    } catch (error) {
        console.error(`❌ Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}

// 8. Функция удаления папки (синхронная)
function removeDirectorySync(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true, force: true });
            console.log(`✅ Папка ${dirPath} удалена (синхронно)`);
        } else {
            console.log(`ℹ️ Папка ${dirPath} не существует`);
        }
        return true;
    } catch (error) {
        console.error(`❌ Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}

// 9. Функция вывода путей ко всем файлам (синхронная)
function getAllFilesSync(rootPath = '.') {
    const excludedDirs = ['node_modules', '.git', '.vscode', '__pycache__'];
    const excludedFiles = ['.env', '.gitignore', 'package-lock.json'];
    
    function scanDirectory(currentPath) {
        let files = [];
        
        try {
            const items = fs.readdirSync(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    if (!excludedDirs.includes(item)) {
                        files = files.concat(scanDirectory(fullPath));
                    }
                } else {
                    if (!excludedFiles.includes(item)) {
                        files.push(fullPath);
                    }
                }
            }
        } catch (error) {
            console.error(`❌ Ошибка сканирования папки ${currentPath}:`, error.message);
        }
        
        return files;
    }
    
    const allFiles = scanDirectory(rootPath);
    console.log(`📁 Найдено ${allFiles.length} файлов (синхронно):`);
    allFiles.forEach(file => console.log(`   ${file}`));
    
    return allFiles;
}

// 10. Функция очистки проекта (синхронная)
function cleanProjectSync(rootPath = '.') {
    const excludedDirs = ['node_modules', '.git'];
    const excludedFiles = ['.env', '.gitignore', 'package.json', 'package-lock.json'];
    
    function cleanDirectory(currentPath) {
        try {
            const items = fs.readdirSync(currentPath);
            let deletedCount = 0;
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                
                if (excludedDirs.includes(item) || excludedFiles.includes(item)) {
                    continue;
                }
                
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    deletedCount += cleanDirectory(fullPath);
                    fs.rmSync(fullPath, { recursive: true, force: true });
                    console.log(`🗑️ Удалена папка: ${fullPath}`);
                    deletedCount++;
                } else {
                    fs.unlinkSync(fullPath);
                    console.log(`🗑️ Удален файл: ${fullPath}`);
                    deletedCount++;
                }
            }
            
            return deletedCount;
        } catch (error) {
            console.error(`❌ Ошибка очистки папки ${currentPath}:`, error.message);
            return 0;
        }
    }
    
    const deletedCount = cleanDirectory(rootPath);
    console.log(`✅ Очистка завершена. Удалено элементов: ${deletedCount} (синхронно)`);
    return deletedCount;
}

// ==================== АСИНХРОННЫЕ ФУНКЦИИ ====================

// 1. Функция записи в файл (асинхронная)
async function writeFileAsync(filePath, data) {
    try {
        await fs.promises.writeFile(filePath, data, 'utf8');
        console.log(`✅ Файл ${filePath} успешно записан (асинхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка записи файла ${filePath}:`, error.message);
        return false;
    }
}

// 2. Функция чтения из файла (асинхронная)
async function readFileAsync(filePath) {
    try {
        const data = await fs.promises.readFile(filePath, 'utf8');
        console.log(`✅ Файл ${filePath} успешно прочитан (асинхронно)`);
        return data;
    } catch (error) {
        console.error(`❌ Ошибка чтения файла ${filePath}:`, error.message);
        return null;
    }
}

// 3. Функция изменения информации в файле (асинхронная)
async function updateFileAsync(filePath, newData) {
    try {
        await fs.promises.writeFile(filePath, newData, 'utf8');
        console.log(`✅ Файл ${filePath} успешно обновлен (асинхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка обновления файла ${filePath}:`, error.message);
        return false;
    }
}

// 4. Функция удаления информации из файла (асинхронная)
async function clearFileAsync(filePath) {
    try {
        await fs.promises.writeFile(filePath, '', 'utf8');
        console.log(`✅ Файл ${filePath} успешно очищен (асинхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка очистки файла ${filePath}:`, error.message);
        return false;
    }
}

// 5. Функция, удаляющая шум из файла (асинхронная)
async function removeNoiseAsync(filePath) {
    try {
        const content = await fs.promises.readFile(filePath, 'utf8');
        
        // Удаляем все цифры и преобразуем большие буквы в маленькие
        let cleanedContent = content
            .replace(/\d/g, '') // удаляем цифры
            .toLowerCase(); // преобразуем в нижний регистр
            
        await fs.promises.writeFile(filePath, cleanedContent, 'utf8');
        console.log(`✅ Шум удален из файла ${filePath} (асинхронно)`);
        return cleanedContent;
    } catch (error) {
        console.error(`❌ Ошибка очистки шума из файла ${filePath}:`, error.message);
        return null;
    }
}

// 6. Функция копирования файла (асинхронная)
async function copyFileAsync(sourcePath, targetPath) {
    try {
        const data = await fs.promises.readFile(sourcePath, 'utf8');
        await fs.promises.writeFile(targetPath, data, 'utf8');
        console.log(`✅ Файл скопирован из ${sourcePath} в ${targetPath} (асинхронно)`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка копирования файла:`, error.message);
        return false;
    }
}

// 7. Функция создания папки (асинхронная)
async function createDirectoryAsync(dirPath) {
    try {
        await fs.promises.mkdir(dirPath, { recursive: true });
        console.log(`✅ Папка ${dirPath} создана (асинхронно)`);
        return true;
    } catch (error) {
        if (error.code === 'EEXIST') {
            console.log(`ℹ️ Папка ${dirPath} уже существует`);
            return true;
        } else {
            console.error(`❌ Ошибка создания папки ${dirPath}:`, error.message);
            return false;
        }
    }
}

// 8. Функция удаления папки (асинхронная)
async function removeDirectoryAsync(dirPath) {
    try {
        await fs.promises.rm(dirPath, { recursive: true, force: true });
        console.log(`✅ Папка ${dirPath} удалена (асинхронно)`);
        return true;
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`ℹ️ Папка ${dirPath} не существует`);
            return true;
        } else {
            console.error(`❌ Ошибка удаления папки ${dirPath}:`, error.message);
            return false;
        }
    }
}

// 9. Функция вывода путей ко всем файлам (асинхронная)
async function getAllFilesAsync(rootPath = '.') {
    const excludedDirs = ['node_modules', '.git', '.vscode', '__pycache__'];
    const excludedFiles = ['.env', '.gitignore', 'package-lock.json'];
    
    async function scanDirectory(currentPath) {
        let files = [];
        
        try {
            const items = await fs.promises.readdir(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                
                try {
                    const stat = await fs.promises.stat(fullPath);
                    
                    if (stat.isDirectory()) {
                        if (!excludedDirs.includes(item)) {
                            const subFiles = await scanDirectory(fullPath);
                            files = files.concat(subFiles);
                        }
                    } else {
                        if (!excludedFiles.includes(item)) {
                            files.push(fullPath);
                        }
                    }
                } catch (error) {
                    console.error(`❌ Ошибка доступа к ${fullPath}:`, error.message);
                }
            }
        } catch (error) {
            console.error(`❌ Ошибка сканирования папки ${currentPath}:`, error.message);
        }
        
        return files;
    }
    
    const allFiles = await scanDirectory(rootPath);
    console.log(`📁 Найдено ${allFiles.length} файлов (асинхронно):`);
    allFiles.forEach(file => console.log(`   ${file}`));
    
    return allFiles;
}

// 10. Функция очистки проекта (асинхронная)
async function cleanProjectAsync(rootPath = '.') {
    const excludedDirs = ['node_modules', '.git'];
    const excludedFiles = ['.env', '.gitignore', 'package.json', 'package-lock.json'];
    
    async function cleanDirectory(currentPath) {
        try {
            const items = await fs.promises.readdir(currentPath);
            let deletedCount = 0;
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                
                if (excludedDirs.includes(item) || excludedFiles.includes(item)) {
                    continue;
                }
                
                try {
                    const stat = await fs.promises.stat(fullPath);
                    
                    if (stat.isDirectory()) {
                        deletedCount += await cleanDirectory(fullPath);
                        await fs.promises.rm(fullPath, { recursive: true, force: true });
                        console.log(`🗑️ Удалена папка: ${fullPath}`);
                        deletedCount++;
                    } else {
                        await fs.promises.unlink(fullPath);
                        console.log(`🗑️ Удален файл: ${fullPath}`);
                        deletedCount++;
                    }
                } catch (error) {
                    console.error(`❌ Ошибка удаления ${fullPath}:`, error.message);
                }
            }
            
            return deletedCount;
        } catch (error) {
            console.error(`❌ Ошибка очистки папки ${currentPath}:`, error.message);
            return 0;
        }
    }
    
    const deletedCount = await cleanDirectory(rootPath);
    console.log(`✅ Очистка завершена. Удалено элементов: ${deletedCount} (асинхронно)`);
    return deletedCount;
}

// ==================== ДЕМОНСТРАЦИЯ РАБОТЫ ====================

async function demonstrateSyncFunctions() {
    console.log('\n🔷 === ДЕМОНСТРАЦИЯ СИНХРОННЫХ ФУНКЦИЙ ===\n');
    
    // Создаем тестовые файлы и папки
    createDirectorySync('test_sync');
    
    // Запись и чтение файлов
    writeFileSync('test_sync/example.txt', 'Hello WORLD 123! This is TEST 456.');
    writeFileSync('test_sync/data.json', '{"name": "John", "age": 25, "city": "MOSCOW"}');
    writeFileSync('test_sync/document.rtf', 'IMPORTANT DOCUMENT 789. Secret CODE: ABC123');
    
    // Чтение файла
    const content = readFileSync('test_sync/example.txt');
    console.log('📖 Прочитано:', content);
    
    // Обновление файла
    updateFileSync('test_sync/example.txt', 'Новое содержимое файла! 789');
    
    // Удаление шума
    removeNoiseSync('test_sync/example.txt');
    console.log('После удаления шума:', readFileSync('test_sync/example.txt'));
    
    // Копирование файла
    copyFileSync('test_sync/example.txt', 'test_sync/example_copy.txt');
    
    // Показать все файлы
    getAllFilesSync('test_sync');
}

async function demonstrateAsyncFunctions() {
    console.log('\n🔶 === ДЕМОНСТРАЦИЯ АСИНХРОННЫХ ФУНКЦИЙ ===\n');
    
    // Создаем тестовые файлы и папки
    await createDirectoryAsync('test_async');
    
    // Запись и чтение файлов
    await writeFileAsync('test_async/example.txt', 'Async HELLO 123! TEST 789.');
    await writeFileAsync('test_async/data.json', '{"user": "Alice", "level": "ADMIN", "id": 42}');
    
    // Чтение файла
    const content = await readFileAsync('test_async/example.txt');
    console.log('📖 Прочитано:', content);
    
    // Удаление шума
    await removeNoiseAsync('test_async/example.txt');
    const cleanedContent = await readFileAsync('test_async/example.txt');
    console.log('После удаления шума:', cleanedContent);
    
    // Копирование файла
    await copyFileAsync('test_async/example.txt', 'test_async/example_async_copy.txt');
    
    // Показать все файлы
    await getAllFilesAsync('test_async');
}

async function demonstrateCleanup() {
    console.log('\n🧹 === ДЕМОНСТРАЦИЯ ОЧИСТКИ ===\n');
    
    // Синхронная очистка
    console.log('Синхронная очистка test_sync:');
    cleanProjectSync('test_sync');
    
    // Асинхронная очистка
    console.log('\nАсинхронная очистка test_async:');
    await cleanProjectAsync('test_async');
}

// Главная функция
async function main() {
    console.log('=== РАБОТА С ФАЙЛОВОЙ СИСТЕМОЙ ===\n');
    
    await demonstrateSyncFunctions();
    await demonstrateAsyncFunctions();
    await demonstrateCleanup();
    
    console.log('\n=== РАЗНИЦА МЕЖДУ СИНХРОННЫМ И АСИНХРОННЫМ ПОДХОДОМ ===');
    console.log('🔷 СИНХРОННЫЙ:');
    console.log('   - Блокирует выполнение кода до завершения операции');
    console.log('   - Проще для понимания');
    console.log('   - Может привести к "зависанию" при больших операциях');
    
    console.log('\n🔶 АСИНХРОННЫЙ:');
    console.log('   - Не блокирует выполнение другого кода');
    console.log('   - Лучшая производительность для I/O операций');
    console.log('   - Требует использования async/await или промисов');
    console.log('   - Сложнее в отладке');
}

// Запускаем демонстрацию
main().catch(console.error);

// Экспортируем функции для использования в других модулях
module.exports = {
    // Синхронные функции
    writeFileSync,
    readFileSync,
    updateFileSync,
    clearFileSync,
    removeNoiseSync,
    copyFileSync,
    createDirectorySync,
    removeDirectorySync,
    getAllFilesSync,
    cleanProjectSync,
    
    // Асинхронные функции
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    clearFileAsync,
    removeNoiseAsync,
    copyFileAsync,
    createDirectoryAsync,
    removeDirectoryAsync,
    getAllFilesAsync,
    cleanProjectAsync
};