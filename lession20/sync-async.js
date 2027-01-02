/**
 * Synchronous (Đồng bộ) và Asynchronous (Bất đồng bộ) trong JavaScript
 */

// 1. Synchronous (Đồng bộ): Chạy tuần tự từng dòng một
console.log('=== SYNCHRONOUS ===')
console.log('1. Bắt đầu')
console.log('2. Đang xử lý...')
console.log('3. Kết thúc')

// 2. Asynchronous (Bất đồng bộ): Không chờ tác vụ mất thời gian, chạy tiếp các dòng sau
console.log('\n=== ASYNCHRONOUS ===')
console.log('1. Bắt đầu')

const readFile = ()=> {
  setTimeout(() => {
    console.log('2. hello bat dong bo')
  }, 3000);
}
readFile()
console.log('3. Kết thúc')
