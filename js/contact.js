document.getElementById("contact-form").addEventListener("submit", function(e){

    e.preventDefault();

    showToast("📩 Message sent successfully!");

    this.reset();

});