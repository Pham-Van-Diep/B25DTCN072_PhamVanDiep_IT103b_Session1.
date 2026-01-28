let bookOld = prompt("Số sách cũ");
bookOld = Number(bookOld);

let bookNew = prompt("Số sách mới nhập");
bookNew = Number(bookNew);

let bookSum = bookNew + bookOld;

console.log(`Tổng số sách hiện tại: ${bookSum} - BTVN3.js:9`);
document.write(`Tổng số sách hiện tại: ${bookSum}`);
