// js/order-calculator.js
let price = 50000;      // đơn giá (đồng)
let quantity = 3;       // số lượng
let subtotal = price * quantity;

const resultElement = document.getElementById("result");
resultElement.textContent = "Tạm tính: " + subtotal + " đ";

console.log("order-calculator.js đã được tải");