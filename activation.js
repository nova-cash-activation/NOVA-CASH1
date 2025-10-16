document.getElementById('activationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const formData = {
        accountNumber: document.getElementById('accountNumber').value,
        fullName: document.getElementById('fullName').value,
        bank: document.getElementById('bank').value,
        email: document.getElementById('email').value,
        phoneNumber: document.getElementById('phoneNumber').value
    };

    // Here you would typically send the data to your backend
    console.log('Form submitted with data:', formData);

    // For demo purposes, show an alert
    alert('Account activation submitted successfully! You will be redirected to payment.');

    // You can redirect to a payment page here
    // window.location.href = 'payment.html';
});