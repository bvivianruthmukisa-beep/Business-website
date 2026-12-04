// Vera Traders interactive features.
 // Prepared with AI assistance for the Web Development practical project.
 // Review and customise this code so you can explain how it works.

// Set the current year automatically in every page footer.
document.querySelectorAll(".year").forEach(function (yearElement) {
  yearElement.textContent = new Date().getFullYear();
});

// Mobile navigation: clicking the menu button shows or hides the links.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// Interactive feature 1: filter the product cards by category.
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach(function (item) {
      item.classList.remove("selected");
    });
    button.classList.add("selected");

    productCards.forEach(function (card) {
      const cardCategory = card.dataset.category;
      if (selectedCategory === "all" || selectedCategory === cardCategory) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }
    });
  });
});

// Interactive feature 2: create a product enquiry from a category card.
const enquiryButtons = document.querySelectorAll(".ask-product");
enquiryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productName = button.dataset.product;
    const contactPage = "contact.html?product=" + encodeURIComponent(productName);
    window.location.href = contactPage;
  });
});

// Read the selected product from the URL and prefill the contact message.
const contactMessage = document.querySelector("#message");
const queryParameters = new URLSearchParams(window.location.search);
const requestedProduct = queryParameters.get("product");
if (contactMessage && requestedProduct) {
  contactMessage.value = "Hello Vera Traders, please tell me whether you have " + requestedProduct + " available.";
}

// Contact form draft: opens the visitor's email program.
// IMPORTANT: replace the placeholder address with the client's real email.
// For a guaranteed website form delivery, connect a form service or server-side handler.
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.querySelector("#customerName").value.trim();
    const customerEmail = document.querySelector("#customerEmail").value.trim();
    const topic = document.querySelector("#topic").value;
    const message = document.querySelector("#message").value.trim();
    const status = document.querySelector("#formStatus");

    if (customerName === "" || customerEmail === "" || message === "") {
      status.textContent = "Please complete your name, email and message.";
      status.classList.remove("success");
    } else {
      const shopEmail = "REPLACE-WITH-VERIFIED-SHOP-EMAIL@example.com";
      const subject = encodeURIComponent("Vera Traders enquiry: " + topic);
      const body = encodeURIComponent(
        "Name: " + customerName + "\nEmail: " + customerEmail +
        "\nEnquiry: " + topic + "\n\nMessage:\n" + message
      );

      if (shopEmail.includes("REPLACE-WITH")) {
        status.textContent = "The form is working, but the shop email is still a placeholder. Add the real email address in js/script.js before launch.";
        status.classList.remove("success");
      } else {
        status.textContent = "Your email application should open with the enquiry ready to send.";
        status.classList.add("success");
        window.location.href = "mailto:" + shopEmail + "?subject=" + subject + "&body=" + body;
      }
    }
  });
}
