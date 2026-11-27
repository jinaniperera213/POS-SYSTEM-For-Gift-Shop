const sampleProducts = [
    {
        id:1,
        name:"Pink Rose Bouquet",
        category:"Flowers",
        cost:1800,
        selling: 2500,
        qty:3,
        image:
    },
    {
        id: 2,
        name:" Bouquet",
        category:"Flowers",
        cost:1800,
        selling: 2500,
        qty:3,
        image:
    },
];

let produts = JSON.parse(localStorage.getItem("petalPromiseProducts"));

if(!produts) {
    produts= sampleProducts;
    saveProducts();
}

let cart = [];
let sales = JSON.parse(localStorage.getItem("petalPromiseSales")) || [];

let selectedCategory = "All";

function saveSales(){
    localStorage.setItem("petalPromisSales",JSON.stringify(sales));
}

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page=>{
        page.classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");

    if(pageName === "dashboard"){
        updatedDashboard();
    }
    if(pageName === "pos"){
        displayPOSProduts();
        displyCart();
    }
    if(pageName === "produts"){
        displayManageProudts();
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

    const filteredProduts = produts.filter(produt =>{
        const matchesCategory = selectedCategory === "All" || produt.category === selectedCategory;
        const matchesSearch = produt.name.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    if(filteredProduts.length === 0){
        grid.innerHTML = "<p>No Products found.<p>";
        return;
    }

    filteredProduts.forEach(produt =>{
        grid.innerHTML += `
        <div class ="product-card">
            <img src="${produt.image}" alt ="${produt.name}" onerror="this.src='https://placehold.co/300x200/f5d8ed/713b83?text=Product'">

            <div class ="Product-info">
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
