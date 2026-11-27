// js/order-calculator.js – Máy tính hoá đơn mini

// 1. Lấy các phần tử HTML cần dùng
const greetingElement = document.getElementById("greeting");
const resultElement = document.getElementById("result");

// 2. Thông tin đơn hàng
const price = 50000;        // đơn giá (đồng)
const quantity = 3;         // số lượng
const shippingFee = 20000;  // phí giao hàng (đồng)
const discountRate = 0.1;   // giảm 10% trên (tiền hàng + phí giao)

// 3. Nhập: hỏi tên khách hàng
let customerName = prompt("Nhập tên khách hàng:", "Khách");
greetingElement.textContent = "Xin chào, " + customerName + "!";
console.log("Tên khách hàng:", customerName);

// 4. Nhập: hỏi xác nhận
let isConfirmed = confirm("Xác nhận tính hoá đơn cho " + customerName + "?");
console.log("Xác nhận:", isConfirmed);

// 5. Tính tiền
let subtotal = price * quantity;
let total = subtotal + shippingFee * (1 - discountRate);

// 6. Xuất: hiển thị kết quả
resultElement.textContent = "Tạm tính: " + subtotal + " đ | Tổng thanh toán (đã giảm 10%): " + total + " đ | Đã xác nhận: " + isConfirmed;
alert("Đã tính xong hoá đơn!");
