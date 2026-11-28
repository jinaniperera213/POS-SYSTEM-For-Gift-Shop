const sampleProducts = [
    {
        id:1,
        name:"Flower Bouquet with HelloKitty",
        category:"Flowers",
        cost:2250,
        selling: 2850,
        qty:3,
        image:"Images/Flower1.jpeg"
    },
    {
        id: 2,
        name:"Purple Flower Bouquet",
        category:"Flowers",
        cost:1450,
        selling: 1950,
        qty:5,
        image:"Images/flower 3.jpeg"
    },
     {
        id: 3,
        name:"Pink Rose Bouquet",
        category:"Flowers",
        cost:550,
        selling: 850,
        qty:5,
        image:"Images/FLower5.jpeg"
    },
     {
        id: 4,
        name:"Teddy Bear no.1",
        category:"Soft Toys",
        cost:1450,
        selling: 1950,
        qty:6,
        image:"Images/SoftToy3.jpg"
    },
    {
        id: 5,
        name:"Pink Birthday Cake (500g)",
        category:"Cakes",
        cost:1500,
        selling: 2200,
        qty:2,
        image:"Images/Cake3.jpeg"
    },
     {
        id: 6,
        name:"Gift Pack No.1",
        category:"Gift Boxes",
        cost:3000,
        selling: 3800,
        qty:2,
        image:"Images/Cake3.jpeg"
    },
    
    
];

let products = JSON.parse(localStorage.getItem("petalPromiseProducts"));

if(!products) {
    products= sampleProducts;
    saveProducts();
}
const imageFix = {
    1: "Images/Flower1.jpeg",
    2: "Images/flower 3.jpeg",
    3: "Images/Flower5.jpeg",
    4: "Images/SoftToy3.jpg",
    5: "Images/Cake3.jpeg",
    6: "Images/Giftpack.jpg"
};

products.forEach(product => {
    if (imageFix[product.id]) {
        product.image = imageFix[product.id];
    }
});

saveProducts();

let cart = [];
let sales = JSON.parse(localStorage.getItem("petalPromiseSales")) || [];

let selectedCategory = "All";

function saveSales(){
    localStorage.setItem("petalPromiseSales", JSON.stringify(sales));
}

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page=>{
        page.classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");

    if(pageName === "dashboard"){
        updateDashboard();
    }
    if(pageName === "pos"){
        displayPOSProducts();
        displayCart();
    }
    if(pageName === "products"){
         displayManageProducts();
    }
    if(pageName === "inventory"){
        displayInventory();
    }
    if(pageName === "reports"){
        displayReports();
    }
}

function displayPOSProducts(){
    const grid = document.getElementById("productGrid");

    const search = document.getElementById("searchInput").value.toLowerCase();
    grid.innerHTML = "";

    const filteredProduts = products.filter(produt => {
        const matchesCategory = selectedCategory === "All" || produt.category === selectedCategory;
        const matchesSearch = produt.name.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    if(filteredProduts.length === 0){
        grid.innerHTML = "<p>No Products found.<p>";
        return;
    }

    filteredProduts.forEach(product =>{
        grid.innerHTML += `
        <div class ="product-card">
            <img src="${product.image}" alt ="${product.name}">

            <div class ="product-info">
                <h3> ${product.name}</h3>

                    <p>${product.category}</p>

                    <p><b>Rs. ${product.selling}</b></p>

                    <p>Stock: ${product.qty}</p>

                    <button onclick="addToCart(${product.id})"
                    ${product.qty <= 0 ? "disabled" : ""}>
                        ${product.qty <= 0 ? "Out of Stock" : "Add to Cart"}
                    </button>
                    
                    
            </div>
        </div>    

        `;
    });
}
function filterCategory(category) {

    selectedCategory = category;

    displayPOSProducts();
}
function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product || product.qty <= 0) {
        alert("Product is out of stock!");
        return;
    }

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        if (existingItem.quantity >= product.qty) {
            alert("Not enough stock!");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.selling,
            quantity: 1
        });
    }

    displayCart();
}
function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <b>${item.name}</b>
                    <p>Rs. ${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button onclick="removeFromCart(${item.id})">×</button>
                </div>

            </div>
        `;
    });

    document.getElementById("cartTotal").innerText =
        total.toLocaleString("en-US");
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);
   const product = products.find(p => p.id === id);

    if (!item || !product) return;

    if (amount > 0 && item.quantity >= product.qty) {
        alert("Not enough stock!");
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}
function clearCart() {
    cart = [];
    displayCart();
}
function checkout() {
     if (cart.length === 0) {
        alert("Please select products first!");
        return;
    }
    const customer = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const delivery = document.getElementById("deliveryType").value;
    const payment = document.getElementById("paymentMethod").value;

    if (!customer || !phone) {
        alert("Please enter customer details!");
        return;
    }

    for (let item of cart) {
        const product = products.find(p => p.id === item.id);

        if (!product || product.qty < item.quantity) {
            alert("Insufficient stock for " + item.name);
            return;
        }
    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    const sale = {
        id: Date.now(),
        customer: customer,
        phone: phone,
        delivery: delivery,
        payment: payment,
        items: [...cart],
        total: total,
        date: new Date().toLocaleDateString()
    };
     cart.forEach(item => {
         const product = products.find(p => p.id === item.id);
         product.qty -= item.quantity;
    });

    sales.push(sale);
    saveProducts();
    saveSales();

    alert( "Sale Completed Successfully!\n" + "Customer: " + customer + "\nTotal: Rs. " + total.toLocaleString("en-US"));

    cart = [];

    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";

    displayCart();
    displayPOSProducts();
    updateDashboard();
}
document.getElementById("productForm").addEventListener("submit", function(e) {
     e.preventDefault();

    const editId = document.getElementById("editId").value;
    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const cost = Number(document.getElementById("costPrice").value);
    const selling = Number(document.getElementById("sellingPrice").value);
    const qty = Number(document.getElementById("productQty").value);
    const image = document.getElementById("productImage").value.trim();

    if (cost < 0 || selling < 0 || qty < 0) {
        alert("Please enter valid prices and quantity.");
        return;
    }

    const product = {
        id: editId ? Number(editId) : Date.now(),
        name,
        category,
        cost,
        selling,
        qty,
        image
    };

    if (editId) {
        products = products.map(p =>
            p.id === Number(editId) ? product : p
        );
        alert("Product Updated!");
    } else {
        products.push(product);
        alert("Product Added Successfully!");
    }

    saveProducts();
    this.reset();

    document.getElementById("editId").value = "";
    document.getElementById("saveButton").innerText = "Add Product";

    displayManageProducts();
    updateDashboard();
});
function saveProducts() {
    localStorage.setItem("petalPromiseProducts", JSON.stringify(products));
}

function displayManageProducts() {
    const container = document.getElementById("manageProducts");
    container.innerHTML = "";
    products.forEach(product => {

        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/300x200/f5d8ed/713b83?text=Product'">

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.category}</p>
                    <p>Buying: Rs. ${product.cost}</p>
                    <p>Selling: Rs. ${product.selling}</p>
                    <p>Quantity: ${product.qty}</p>

                    <button class="edit-btn" onclick="editProduct(${product.id})"> Edit </button>
                    <button class="delete-btn" onclick="deleteProduct(${product.id})"> Delete </button>
                     </div>
            </div>
        `;
    });
}

function editProduct(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("editId").value = product.id;
    document.getElementById("productName").value = product.name;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("costPrice").value = product.cost;
    document.getElementById("sellingPrice").value = product.selling;
    document.getElementById("productQty").value = product.qty;
    document.getElementById("productImage").value = product.image;

    document.getElementById("saveButton").innerText = "Update Product";
    window.scrollTo(0, 0);
}

function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }
    products = products.filter(p => p.id !== id);
    cart = cart.filter(item => item.id !== id);

    saveProducts();
    displayManageProducts();
    displayCart();
    updateDashboard();
}
function displayInventory() {
    const container = document.getElementById("inventoryList");
    container.innerHTML = "";
    products.forEach(product => {
        container.innerHTML += `
            <div class="inventory-item">
                <b>${product.name}</b>

                <p>Category: ${product.category}</p>

                <p>Available Stock: ${product.qty}</p>

                <p>${product.qty <= 5 ? "⚠️ Low Stock": "✅ Stock Available"}</p>

            </div>
        `;
    });
}
function displayReports() {
    const container = document.getElementById("salesReports");

    container.innerHTML = "";

    if (sales.length === 0) {
        container.innerHTML = "<p>No sales yet.</p>";
        return;
    }

    sales.slice().reverse().forEach(sale => {

        container.innerHTML += `
            <div class="report-item">

                <h3>Order #${sale.id}</h3>
                <p>Customer: ${sale.customer}</p>
                <p>Phone: ${sale.phone}</p>
                <p>Date: ${sale.date}</p>
                <p>Delivery: ${sale.delivery}</p>
                <p>Payment: ${sale.payment}</p>
                <p>Total: Rs. ${sale.total.toLocaleString("en-US")}</p>

            </div>
        `;
    });
}
function updateDashboard() {
    document.getElementById("totalProducts").innerText =
        products.length;

    const today = new Date().toLocaleDateString();

    const todaySales = sales
        .filter(sale => sale.date === today)
        .reduce((sum, sale) => sum + sale.total, 0);

    document.getElementById("todaySales").innerText =
        "Rs. " + todaySales.toLocaleString("en-US");

    document.getElementById("totalOrders").innerText =
        sales.length;

    const lowStockCount = products.filter(p => p.qty <= 5).length;

    document.getElementById("lowStock").innerText =
        lowStockCount;
}

updateDashboard();
displayManageProducts();
displayManageProducts();
displayInventory();
displayReports();