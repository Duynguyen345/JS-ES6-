

// 3 cách khai báo biến trong javascript var - let - const

// -----------------Var-------------------
// Hoisting: biến khai báo bằng var sẽ được hoisted (di chuyển lên đầu phạm vi khối (scope) của nó)
//  và đồng thời biến nó được khởi tạo giá trị mặc định ban đầu là underfined.
// Cho nên chúng ta có thể sử dụng biến trước khi khai báo nó mà không gặp lỗi

// Khai báo biến

//Tái khai báo: Có thể tái khai báo cùng một biến var nhiều lần trong cùng một phạm vi mà không gặp lỗi

// Gán lại: có thể gán lại giá trị của biến var 

// khi khai báo nó mà không gặp lỗi
console.log('nameVar: ',nameVar)

// Khai báo biến 
var nameVar = 'DuyNguyenDEv'
console.log('nameVar: ',nameVar)

// gán lại: có thể gán lại giá trị của biến var 
var nameVar = 'DuyNguyenDev - Một lập trình viên'
console.log('nameVar: ',nameVar)

// Gán lại: có thể gán lại giá trị của biến var
nameVar = 'DuyNguyenDev - website'
console.log('nameVar: ',nameVar)
