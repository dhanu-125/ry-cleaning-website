// Save Order
function saveOrder() {
  let order = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    service: document.getElementById("service").value
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Order Placed!");
}

// Payment
function payNow() {
  var options = {
    "key": "rzp_test_123456", // Replace later
    "amount": 50000,
    "currency": "INR",
    "name": "Premium Dry Cleaners",
    "description": "Service Payment",
    "handler": function () {
      alert("Payment Successful!");
    }
  };

  var rzp = new Razorpay(options);
  rzp.open();
}