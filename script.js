const MAX_USERS = 1000;
const userInput = document.getElementById("userCount");
const userSlider = document.getElementById("userSlider");
const decreaseBtn = document.getElementById("decrease");
const increaseBtn = document.getElementById("increase");
const summaryUsers = document.getElementById("summaryUsers");
const basePriceEl = document.getElementById("basePrice");
const addonsEl = document.getElementById("addons");
const totalPriceEl = document.getElementById("totalPrice");
const pricingRadios = document.querySelectorAll('input[name="pricing"]');
const pdfButton = document.getElementById("generatePdf");
function calculatePrice(users, pricingType) {
  let basePrice = 0;
  switch (pricingType) {
    case "minimum":
      basePrice = users <= 10 ? 10 : users * 10;
      break;
    case "standard":
      basePrice = users * 10;
      break;
    case "highVolume":
      if (users <= 500) {
        basePrice = 500 * 10;
      } else {
        basePrice = 500 * 10 + (users - 500) * 12;
      }
      break;
    default:
      basePrice = 0;
  }

  return basePrice;
}

function updateUI() {
  const users = Number(userInput.value);
  const pricingType = document.querySelector(
    'input[name="pricing"]:checked'
  ).value;

  const basePrice = calculatePrice(users, pricingType);

  summaryUsers.textContent = users;
  basePriceEl.textContent = basePrice;
  addonsEl.textContent = 0;
  totalPriceEl.textContent = basePrice;
}

userInput.addEventListener("input", () => {
  if (userInput.value > MAX_USERS) {
    userInput.value = MAX_USERS;
  }
  userSlider.value = userInput.value;
  updateUI();
});

userSlider.addEventListener("input", () => {
  userInput.value = Math.min(userSlider.value, MAX_USERS);
  updateUI();
});

increaseBtn.addEventListener("click", () => {
  if (Number(userInput.value) < MAX_USERS) {
    userInput.value++;
    userSlider.value = userInput.value;
    updateUI();
  }
});

decreaseBtn.addEventListener("click", () => {
  if (Number(userInput.value) > 1) {
    userInput.value--;
    userSlider.value = userInput.value;
    updateUI();
  }
});

pricingRadios.forEach(radio =>
  radio.addEventListener("change", updateUI)
);

pdfButton.addEventListener("click", generatePDF);

function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const users = summaryUsers.textContent;
  const basePrice = basePriceEl.textContent;
  const totalPrice = totalPriceEl.textContent;
  const pricingType = document.querySelector(
    'input[name="pricing"]:checked'
  ).value;

  doc.setFontSize(18);
  doc.text("Quote Summary", 20, 20);

  doc.setFontSize(12);
  doc.text(`Number of Users: ${users}`, 20, 40);
  doc.text(`Pricing Model: ${formatPricing(pricingType)}`, 20, 50);
  doc.text(`Base Price: $${basePrice}`, 20, 60);
  doc.text(`Add-ons: $0`, 20, 70);
  doc.text(`Total Monthly Price: $${totalPrice}`, 20, 80);

  doc.setFontSize(10);
  doc.text(
    "This quote is system generated and valid for informational purposes only.",
    20,
    100
  );

  doc.save(`quote-${users}-users.pdf`);
}

function formatPricing(type) {
  switch (type) {
    case "minimum":
      return "Minimum Charge";
    case "standard":
      return "Standard Pricing";
    case "highVolume":
      return "High-Volume Pricing";
    default:
      return "N/A";
  }
}

updateUI();
