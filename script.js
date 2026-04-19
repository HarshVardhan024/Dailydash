
let menu = document.querySelector('#menu-icon');
let navlist = document.querySelector('.navlist');

menu.onclick = () => {
  navlist.classList.toggle('active');
  menu.classList.toggle('bx-x'); 
};

document.querySelectorAll('.navlist li a').forEach(link => {
  link.addEventListener('click', () => {
    navlist.classList.remove('active');
    menu.classList.remove('bx-x');
  });
});

function readMore() {
  let dots = document.getElementById("dots");
  let moreText = document.getElementById("more");
  let btnText = document.getElementById("myBtn");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btnText.innerHTML = "Read More"; 
    moreText.style.display = "none";
  } else {
    dots.style.display = "none";
    btnText.innerHTML = "Read Less"; 
    moreText.style.display = "inline";
  }
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach((slide, i) => {
    slide.style.display = (i === index) ? "block" : "none";
  });
  index = (index + 1) % slides.length;
}

showSlide(); 
setInterval(showSlide, 4000); 


let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.getAttribute("data-name");
        const price = parseFloat(button.getAttribute("data-price"));
        const image = button.getAttribute("data-image");

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert(name + " added to cart!");
    });
});

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
}


let productPrices = {}; // Excel se aayega

function loadExcel() {
    const fileInput = document.getElementById("excelFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select an Excel file first!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json(sheet);

        // Convert Excel data into productPrices object
        jsonData.forEach(row => {
            const key = row.product.trim();
            productPrices[key] = row.price;
        });

        updatePricesOnPage();
        alert("Prices updated successfully from Excel!");
    };

    reader.readAsArrayBuffer(file);
}

function updatePricesOnPage() {
    for (const product in productPrices) {
        const priceElement = document.getElementById("price-" + product);
        if (priceElement) {
            priceElement.textContent = productPrices[product];
        }
    }
}


document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.getAttribute("data-name");
        const key = name.replace(/\s/g, '');

        const price = productPrices[key];

        if (!price) {
            alert("Price not loaded yet. Please upload Excel file.");
            return;
        }

        button.setAttribute("data-price", price);

        alert(name + " added to cart - ₹" + price);
    });
});
