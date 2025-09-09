// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Handle form submission
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});