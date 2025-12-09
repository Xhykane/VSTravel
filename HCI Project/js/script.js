document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("travelForm");
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const participants = parseInt(document.getElementById("participants").value);
    const departure = document.getElementById("departure").value;
    const returnDate = document.getElementById("return").value;

    let errors = [];

    
    if (name.length < 3) {
      errors.push("Full name must be at least 3 characters.");
    }

    
    if (phone.length < 8 || isNaN(phone)) {
      errors.push("Phone number must be at least 8 digits and numeric.");
    }

    
    if (isNaN(participants) || participants < 1) {
      errors.push("Participants must be at least 1.");
    }

    
    if (!departure) {
      errors.push("Please select a departure date.");
    }

    
    if (departure && returnDate && new Date(returnDate) <= new Date(departure)) {
      errors.push("Return date must be after departure date.");
    }

    
    if (errors.length > 0) {
      message.style.color = "red";
      message.innerHTML = errors.join("<br>");
    } else {
      message.style.color = "green";
      message.innerHTML = "Booking successful! We'll contact you soon.";
      form.reset();
    }
  });
});
