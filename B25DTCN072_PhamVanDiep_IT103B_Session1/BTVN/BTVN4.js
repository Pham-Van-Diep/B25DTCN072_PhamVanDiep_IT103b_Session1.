let book = prompt("Nhập vào tên của một cuốn sách");
console.log(`Tên gốc: ${book} - BTVN4.js:2`);
document.write(`Tên gốc: ${book} <br>`);

let capitalLetters = book.toUpperCase();
console.log(`Tên viết hoa: ${capitalLetters} - BTVN4.js:6`);
document.write(`Tên viết hoa: ${capitalLetters} <br>`);

let lowercase = book.toLocaleLowerCase();
console.log(`Tên viết thường: ${lowercase} - BTVN4.js:10`);
document.write(`Tên viết thường: ${lowercase}`);
