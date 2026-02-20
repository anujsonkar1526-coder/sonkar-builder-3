// Ensure the script runs after the HTML is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // 1. Automatically update the copyright year in the footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Add visual feedback when the contact form is submitted
    const form = document.getElementById('inquiryForm');
    const submitBtn = document.getElementById('submitBtn');

    if (form) {
        form.addEventListener('submit', () => {
            // Change button text to indicate the request is processing
            submitBtn.textContent = 'Sending Request...';
            submitBtn.style.backgroundColor = '#27ae60'; // Changes button to green
        });
    }

});