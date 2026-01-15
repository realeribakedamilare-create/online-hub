< script >
    // 1. When the page loads, check if we have a saved product
    window.onload = function() {
        const savedProduct = localStorage.getItem('selectedProduct');
        const savedPrice = localStorage.getItem('selectedPrice');

        if (savedProduct && savedPrice) {
            document.getElementById('product-name').innerText = savedProduct;
            document.getElementById('product-price').innerText = savedPrice;
        } else {
            document.getElementById('product-name').innerText = "No Product Selected";
        }
    }

// 2. Visual selection for payment methods
function selectMethod(element) {
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
    const radio = element.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
}

// 3. Send Order to your specific WhatsApp number
function sendToWhatsApp() {
    const selectedMethod = document.querySelector('input[name="payment"]:checked');

    if (!selectedMethod) {
        alert("Please select a payment method first!");
        return;
    }

    const phoneNumber = "2348122241066";
    const product = document.getElementById('product-name').innerText;
    const price = document.getElementById('product-price').innerText;
    const method = selectedMethod.value;

    const message = "Hello Giftify Support! 👋%0A%0A" +
        "I want to make a purchase:%0A" +
        "--------------------------%0A" +
        "*Product:* " + product + "%0A" +
        "*Amount:* " + price + "%0A" +
        "*Payment Method:* " + method + "%0A" +
        "--------------------------%0A" +
        "Please send me the payment details so I can pay.";

    // Using location.href is better for mobile redirection
    window.location.href = "https://wa.me/" + phoneNumber + "?text=" + message;
}

// 4. Fake Verification Effect
function handleVerify() {
    const btn = document.querySelector('.verify-btn');
    if (!btn) {
        // If there is no verify button, just send to WhatsApp immediately
        sendToWhatsApp();
        return;
    }

    btn.innerText = "Encrypting Data...";
    btn.style.opacity = "0.7";
    btn.style.cursor = "not-allowed";

    setTimeout(() => {
        btn.innerText = "Connecting to Server...";
        setTimeout(() => {
            sendToWhatsApp();
        }, 1500);
    }, 1500);
} <
/script>