const scriptURL = 'https://script.google.com/macros/s/AKfycby1k7KN5hksyLEvPNPGZwv8fhDpxpq93gYDP4Gz5PXL4iFfG85Gcn2K00HJKrRgx4ML/exec';
const form = document.forms['contact-form'];
const submitBtn = document.getElementById('submit');

form.addEventListener('submit', e => {
  e.preventDefault();

  // Validate phone number
  const phoneNo = form['phoneNo'].value;
  const phoneRegex = /^\d{10}$/;

  if (!phoneNo) {
    alert("Please provide your mobile number.");
    return;
  }
  
  if (!phoneRegex.test(phoneNo)) {
    alert('Please enter a valid 10-digit phone number!');
    return;
  }

  if (phoneNo === '0000000000') {
    alert("Invalid mobile number. Please enter a valid number.");
    return;
  }

  const firstDigit = phoneNo.charAt(0);
  if (phoneNo.split('').every(char => char === firstDigit)) {
    alert("Invalid mobile number. Please enter a valid number.");
    return;
  }

  // 5. Specific Indian mobile number prefix validation
  // Indian mobile numbers typically start with 6, 7, 8, or 9
  const validPrefixes = ['6', '7', '8', '9'];
  if (!validPrefixes.includes(phoneNo.charAt(0))) {
    alert("Mobile number must start with 6, 7, 8, or 9.");
    return;
  }

  // Disable button & show "Submitting..."
  submitBtn.disabled = true;
  submitBtn.value = 'Submitting...';

  fetch(scriptURL, { method: 'POST', body: new FormData(form) })
    .then(response => {
      if (response.ok) {
        localStorage.setItem('userData', JSON.stringify({
          fullName: form['fullname'].value,
        }));
        alert("Thank you! Form is submitted 😊");
        form.reset();
        console.log("Data sent to Google Sheets successfully:", response);
        
        // Reset button
        submitBtn.value = 'Submit';
        submitBtn.disabled = false;

        // Redirect after alert
        window.location.href = 'searchbar.html';
      } else {
        throw new Error('Failed to submit');
      }
    })
    .catch(error => {
      console.error('Error!', error.message);
      alert('Something went wrong. Please try again!');
      
      // Reset button
      submitBtn.value = 'Submit';
      submitBtn.disabled = false;
    });
});
