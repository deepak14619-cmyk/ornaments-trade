let selectedProduct = "";
let selectedPrice = "";

function selectProduct(name, price) {
    selectedProduct = name;
    selectedPrice = price;

    document.getElementById("product").value = name;
    document.getElementById("price").value = "₹" + price;
}

function placeOrder(e) {
    e.preventDefault();
    document.getElementById("msg").innerText =
        "✅ Order placed successfully!";
}

function sendWhatsApp() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const payment = document.getElementById("payment").value;

    if (!selectedProduct) {
        alert("Please select a product");
        return;
    }

    const message =
`Order Details:
Product: ${selectedProduct}
Price: ₹${selectedPrice}
Name: ${name}
Phone: ${phone}
Address: ${address}
Payment: ${payment}`;

    const whatsappNumber = "91XXXXXXXXXX"; // Replace with YOUR WhatsApp number
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}
