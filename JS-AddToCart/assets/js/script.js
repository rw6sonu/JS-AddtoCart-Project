let Product = [];

const defaultProducts = [
    { id: "101", name: "Scalp Moisturizing Cream", price: "29.00", qty: 1, stock: 10, color: "Black", img: "./images/Product-img1.jpg", description: "Complexion-perfecting natural foundation enriched with antioxidant-packed superfruits, vitamins, and other skin-nourishing nutrients. Creamy liquid formula sets with a pristine matte finish for soft," },
    { id: "102", name: "Enriched Hand & Body Wash", price: "23.00", qty: 1, stock: 10, color: "Magenta", img: "./images/Product-img2.jpg", description: "Complexion-perfecting natural foundation enriched with antioxidant-packed superfruits, vitamins, and other skin-nourishing nutrients. Creamy liquid formula sets with a pristine matte finish for soft," },
    { id: "103", name: "Enriched Hand Wash", price: "25.00", qty: 1, stock: 10, color: "Violet", img: "./images/Product-img3.jpg", description: "Complexion-perfecting natural foundation enriched with antioxidant-packed superfruits, vitamins, and other skin-nourishing nutrients. Creamy liquid formula sets with a pristine matte finish for soft," },
    { id: "104", name: "Enriched Duo", price: "31.00", qty: 1, stock: 10, color: "Black", img: "./images/Product-img4.jpg", description: "Complexion-perfecting natural foundation enriched with antioxidant-packed superfruits, vitamins, and other skin-nourishing nutrients. Creamy liquid formula sets with a pristine matte finish for soft," },
];


if (!localStorage.getItem("Product")) {
    localStorage.setItem("Product", JSON.stringify(defaultProducts));
}


document.getElementById("AddProductBtn").addEventListener("click", function () {
    const productid = document.getElementById("productId").value;
    const productname = document.getElementById("productName").value.trim();
    const productprice = document.getElementById("productPrice").value;
    const productqty = Number(document.getElementById("productQuantity").value);
    const productcolor = document.getElementById("productColor").value;
    const productimage = document.getElementById("productImage").value;
    const productdescription = document.getElementById("description").value;



    if (!productid || !productname || !productprice || !productqty || !productcolor || !productimage || !productdescription) {
        alert("Please Fill The Detail For Add Product");
        return;
    }
    const newProduct = {
        id: productid,
        name: productname,
        price: productprice,
        qty: productqty,
        stock: Number(productqty),
        color: productcolor,
        img: productimage,
        description: productdescription,
    };

    let storedproduct = JSON.parse(localStorage.getItem("Product")) || [];

    let duplicate = storedproduct.find(p => p.id === newProduct.id || p.name.toLowerCase() === newProduct.name.toLowerCase());
    if (duplicate) {
        alert("Product with same ID or Name already exists!");
        return;
    }
    else {

        storedproduct.push(newProduct);
        localStorage.setItem("Product", JSON.stringify(storedproduct));
        alert("Product added successfully!");
        displayProducts();
    }
});

function displayProducts() {
    let products = JSON.parse(localStorage.getItem("Product")) || [];
    let container = document.getElementById("productContainer");

    container.innerHTML = "";

    products.forEach(prod => {
        container.innerHTML += `
                <div class="col-md-3">
                        <div class="card p-0" style="width:300px;">
                            <img src="${prod.img}" class="card-img-top " alt="1-img">
                            <div class="card-body">
                                <h5 class="product-name"> ${prod.name}</h5>
                                <p class="product-price">$ ${prod.price}</p>
                                <h6 class="product-descrption text-center">${prod.description}</h6>

                            </div>
                            <div class="card-body">
                                <a href="#" onclick="addtoCart('${prod.id}')" class="card-link productBtn ">Add To Cart</a>
                                <a href="./viewproductDetail.html?id=${prod.id}" class="card-link productBtn">View Product Detail</a>
                            </div>
                        </div>
                        </div>`
    });


};


function addtoCart(id) {
    let products = JSON.parse(localStorage.getItem("Product")) || [];
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];

    let product = products.find(p => p.id === id);
    if (!product) {
        return;
    }
    let duplicate = cart.find(p => p.id === product.id);
    if (duplicate) {
        alert("This Product is Already in Cart!");
        return;
    }
    cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1,
        stock: Number(product.stock),
        color: product.color,
        img: product.img,
        description: product.description
    });
    localStorage.setItem("Cart", JSON.stringify(cart));
    alert("Product added to Cart successfully!");

}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    let cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

    cart.forEach(prod => {
        prod.qty = Number(prod.qty);
        prod.stock = Number(prod.stock);

        let row = `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.name}</td>
                <td>₹${prod.price}</td>
                <td> 
                <button onclick="increase('${prod.id}')"> + </button>
                    <span id="qty-${prod.id}">${prod.qty}</span>
                    <button onclick="decrease('${prod.id}')"> - </button>
                </td>
               <td id="total-${prod.id}">₹${(prod.price * prod.qty).toFixed(2)}</td>

                <td>${prod.color}</td>
                <td><img src="${prod.img}" alt="product-img" width="50"></td>
                
                <td>${prod.description.substring(0, 40)}...</td>
                <td><button onclick="removeFromCart('${prod.id}')"><i class="bi bi-x"></i></button></td>
            </tr>`;
        cartBody.innerHTML += row;

    });
     updateGrandTotal();
}
function updateGrandTotal() {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    let grandTotal = cart.reduce((sum, prod) => sum + prod.price * prod.qty, 0);
    document.getElementById("grandTotal").textContent = `₹${grandTotal.toFixed(2)}`;
}

function increase(id) {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    let prod = cart.find(p => p.id == id);
    if (!prod) return;

    if (prod.qty < prod.stock) {
        prod.qty++;
        document.getElementById(`qty-${id}`).textContent = prod.qty;
         document.getElementById(`total-${id}`).textContent = `₹${(prod.price * prod.qty).toFixed(2)}`;
    } else {
        alert("You cannot add more! Stock limit reached.");
    }

    localStorage.setItem("Cart", JSON.stringify(cart));
   updateGrandTotal();
}

function decrease(id) {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    let prod = cart.find(p => p.id == id);
    if (!prod) return;

    if (prod.qty > 1) {
        prod.qty--;
         document.getElementById(`qty-${id}`).textContent = prod.qty;
        document.getElementById(`total-${id}`).textContent = `₹${(prod.price * prod.qty).toFixed(2)}`;
    }
    localStorage.setItem("Cart", JSON.stringify(cart));
  updateGrandTotal();

}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    cart = cart.filter(p => p.id !== id);

    localStorage.setItem("Cart", JSON.stringify(cart));
    displayCart();
     updateGrandTotal();
}
function clearCart() {
    let confirmClear = confirm("Are you sure you want to clear the entire cart?");
    if (confirmClear) {
        localStorage.removeItem("Cart");
        displayCart();
        alert("Cart cleared successfully!");
         updateGrandTotal();
    }
}

// ✅ Call both on page load
window.onload = function () {
    displayProducts();
    displayCart();

};

