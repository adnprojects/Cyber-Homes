// Replace with your deployed Google Apps Script Web App URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbypDjcx2i4fATBrLvwUzrGz1OhTm5iE3FTqznz052bJuia63TTxKGAnaZGdzUjhFccFZg/exec';

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });
}

// Floor plan tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const planPanels = document.querySelectorAll('.plan-panel');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => b.classList.remove('active'));
    planPanels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) activePanel.classList.add('active');
  });
});

// Lead form submission to Google Sheets via Apps Script
const leadForm = document.getElementById('leadForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (leadForm) {
  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!SCRIPT_URL || SCRIPT_URL.includes('PASTE_YOUR_WEB_APP_URL')) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please add your Google Apps Script Web App URL in script.js.';
      return;
    }

    const name = leadForm.name.value.trim();
    const phone = leadForm.phone.value.trim();
    const email = leadForm.email.value.trim();

    if (!name || !phone || !email) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please fill in your name, phone number, and email.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    formStatus.textContent = '';

    const formData = new FormData(leadForm);
    formData.append('source', 'Cyber Homes Landing Page');

    try {
      // mode: 'no-cors' avoids CORS errors from Google Apps Script redirects
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });

      formStatus.className = 'form-status success';
      formStatus.textContent = 'Thank you! Your enquiry has been saved. Our team will contact you shortly.';
      leadForm.reset();
    } catch (error) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Could not submit right now. Please try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Enquiry';
    }
  });
}