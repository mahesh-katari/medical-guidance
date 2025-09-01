// Example JavaScript for form submission handling
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // Collect form data
    let formData = new FormData(this);
    // Example: Log form data to console
    console.log({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    });
    // You can add code here to send the form data to a backend server using fetch or XMLHttpRequest
    // For simplicity, this example only logs the form data
    alert('Message sent successfully!');
    this.reset();
});
