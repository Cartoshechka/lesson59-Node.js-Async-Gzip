import * as fs from 'node:fs'
const fsPromises = fs.promises
import * as path from 'node:path'
import * as zlib from 'node:zlib'
import { pipeline } from 'node:stream/promises'

console.log('#58. JavaScript homework example file')

/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "compressFile"
 *
 * Задача:
 * Розробити асинхронну функцію, що використовує алгоритм Gzip для компресії заданого файлу.
 * Функція має генерувати унікальне ім'я для компресованого файлу, якщо файл з таким іменем вже існує,
 * та забезпечувати високий рівень надійності та безпеки процесу компресії.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *    - `filePath`: Шлях до файлу, який потрібно компресувати.
 *
 * 2. Вихідні дані:
 *    - Функція повертає шлях до компресованого файлу як рядок.
 *
 * 3. Унікальність:
 *    - Перевірка наявності існуючих файлів з таким самим іменем і створення унікального імені файлу
 *      шляхом додавання номера до існуючого імені, якщо необхідно.
 *
 * 4. Обробка помилок:
 *    - Функція має ідентифікувати та коректно обробляти помилки читання, запису та доступу до файлів.
 *    - В разі помилок, функція має повертати відповідні повідомлення про помилку або коди помилок,
 *      що дозволяють користувачеві або іншим частинам програми адекватно реагувати на такі ситуації.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи асинхронні функції, стрімове API Node.js, та ESM
 *   для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб її можна було експортувати та використовувати в інших частинах програми
 *   або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи, виключень, які можуть бути сгенеровані,
 *   та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */

/**
 * Сжимает файл с использованием алгоритма Gzip.
 * Генерирует уникальное имя файла, если целевой файл уже существует.
 *
 * @param {string} filePath - Путь к исходному файлу для сжатия.
 * @returns {Promise<string>} - Путь к созданному сжатому файлу.
 * @throws {Error} - Выбрасывает ошибку при сбое чтения, записи или доступа.
 */
async function compressFile(filePath) {
  // 1. Формуємо початкове ім'я (додаємо .gz)
  let outputFilePath = `${filePath}.gz`

  try {
    // 2. Унікальність: перевіряємо, чи існує вже такий файл
    let counter = 1
    const { dir, name, ext } = path.parse(filePath)

    while (true) {
      try {
        await fsPromises.access(outputFilePath)
        // Якщо файл існує, додаємо лічильник (наприклад _1) перед розширенням
        outputFilePath = path.join(dir, `${name}_${counter}${ext}.gz`)
        counter++
      } catch (error) {
        // Ми продовжуємо тільки якщо файл НЕ знайдено (ENOENT).
        // Інші помилки (наприклад, права доступу) повинні бути оброблені як справжні помилки.
        if (error.code === 'ENOENT') break
        throw error
      }
    }

    // 3. Процес стиснення через Pipeline (Streams)
    await pipeline(fs.createReadStream(filePath), zlib.createGzip(), fs.createWriteStream(outputFilePath))

    return outputFilePath
  } catch (error) {
    // 4. Обробка помилок за ТЗ
    console.error(`Помилка при компресії файлу ${filePath}:`, error.message)
    throw new Error(`Compression failed: ${error.message}`)
  }
}

/*
 *
 * #2
 *
 * Технічне завдання для розробки функції "decompressFile"
 *
 * Задача:
 * Розробити асинхронну функцію, яка використовує алгоритм Gzip для розпакування заданого компресованого файлу у вказане місце збереження. Функція має генерувати унікальне ім'я для розпакованого файлу, якщо файл з таким іменем вже існує, та забезпечувати високий рівень надійності та безпеки процесу розпакування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `compressedFilePath`: Шлях до компресованого файлу, який потрібно розпакувати.
 *  - `destinationFilePath`: Шлях, де буде збережено розпакований файл.
 *
 * 2. Вихідні дані:
 *  - Функція повертає шлях до розпакованого файлу як рядок.
 *
 * 3. Унікальність:
 *  - Перевірка наявності існуючих файлів з таким самим іменем і створення унікального імені файлу шляхом додавання номера до існуючого імені, якщо необхідно.
 *
 * 4. Обробка помилок:
 *  - Функція має ідентифікувати та коректно обробляти помилки читання, запису та доступу до файлів.
 *  - В разі помилок, функція має повертати відповідні повідомлення про помилку або коди помилок,
 *    що дозволяють користувачеві або іншим частинам програми адекватно реагувати на такі ситуації.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи асинхронні функції, стрімове API Node.js, та ESM для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб її можна було експортувати та використовувати в інших частинах програми або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи, виключень, які можуть бути сгенеровані, та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */

/**
 * Распаковывает Gzip-архив в указанное место.
 * Генерирует уникальное имя файла, если целевой файл уже существует.
 *
 * @param {string} compressedFilePath - Путь к сжатому файлу (.gz).
 * @param {string} destinationFilePath - Путь, куда распаковать файл.
 * @returns {Promise<string>} - Путь к созданному распаковному файлу.
 * @throws {Error} - Выбрасывает ошибку при сбое доступа или процесса распаковки.
 */
async function decompressFile(compressedFilePath, destinationFilePath) {
  // 1. Початковий шлях для розпакування
  let outputFilePath = destinationFilePath

  try {
    // 2. Унікальність: перевіряємо наявність існуючого файлу
    let counter = 1
    const { dir, name, ext } = path.parse(destinationFilePath)

    while (true) {
      try {
        await fsPromises.access(outputFilePath)
        // Додаємо лічильник, якщо назва зайнята
        outputFilePath = path.join(dir, `${name}_${counter}${ext}`)
        counter++
      } catch (error) {
        // Якщо помилка ENOENT — шлях вільний
        if (error.code === 'ENOENT') break
        throw error
      }
    }

    // 3. Процес розпакування через Pipeline
    await pipeline(fs.createReadStream(compressedFilePath), zlib.createGunzip(), fs.createWriteStream(outputFilePath))

    return outputFilePath
  } catch (error) {
    // 4. Обробка помилок
    console.error(`Помилка при розпакуванні файлу ${compressedFilePath}:`, error.message)
    throw error
  }
}

// ! Перевірка роботи функцій стиснення та розпакування файлів
async function performCompressionAndDecompression() {
  try {
    const compressedResult = await compressFile('./files/source.txt')
    console.log('Сжатый файл создан:', compressedResult)
    const decompressedResult = await decompressFile(compressedResult, './files/source_decompressed.txt')
    console.log('Распакованный файл создан:', decompressedResult)
  } catch (error) {
    console.error('Ошибка в процессе проверки:', error)
  }
}
performCompressionAndDecompression()

export { compressFile, decompressFile, performCompressionAndDecompression }
