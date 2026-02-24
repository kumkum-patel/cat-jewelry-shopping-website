document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  // Get values
  const firstName = document.querySelector('input[placeholder="First Name"]').value.trim();
  const lastName = document.querySelector('input[placeholder="Last Name"]').value.trim();
  const email = document.querySelector('input[type="email"]').value.trim();
  const service = document.querySelector("select").value;
  const description = document.querySelector("textarea").value.trim();

  // Basic validation
  if (firstName === "" || lastName === "" || email === "") {
    alert("Please fill all required fields.");
    return;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Success message
  alert(
    "Thank you " + firstName + "!\nYour message has been submitted successfully."
  );

  // Clear form after submit
  document.getElementById("contactForm").reset();
});
