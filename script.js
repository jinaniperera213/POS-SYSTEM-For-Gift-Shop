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