import {products} from "./products.js";

let welcomeCode = document.querySelector(".welcome_code")

document.getElementById("offer-close").addEventListener("click",

function(){
    welcomeCode.style.display="none"
}
)

let sideNavMenu=document.querySelector(".navbar-menu-toggle")
let sidenavbar = document.querySelector(".side-navbar")
sideNavMenu.addEventListener("click",function(){
   
    sidenavbar.style.marginLeft="0px"
})

document.getElementById("side-navbar-close").addEventListener("click",()=>{
    document.querySelector(".side-navbar").style.marginLeft = "-60%"
})

let container=document.querySelector(".products")
products.forEach((product)=>{
    let createItem = document.createElement("div")
    createItem.classList.add("product")
    createItem.innerHTML=` <img style="width: 20vw;" src="images/${product.src}">
    <h1>${product.name}</h1>
    <p>₹${product.price}</p>
    <p class="filter" style="visibility:hidden;">${product.tags}</p>`
    container.append(createItem)
})

let filterList =[]
let tags = document.getElementsByName("tags")
tags.forEach((tag)=>{
    tag.addEventListener("change",(e)=>{

        if(e.target.checked)
        {
        filterList.push(e.target.value)
        console.log(filterList)
        update()
        
        }
        else{
            filterList = filterList.filter(item => item !== e.target.value);
            update()

        }

        
       
    })
})

let searchInput = document.querySelector(".navbar-search input");
searchInput.addEventListener("input", () => {
    update();
});

function update() {

    let productList = document.querySelectorAll(".product");
    let searchValue = searchInput.value.trim().toLowerCase();
    for (let i = 0; i < productList.length; i++) {
        let product = productList[i];
        let temp = product.querySelector(".filter").innerHTML.trim();
        const tempFilterArray = temp.split(',').map(t => t.trim().toLowerCase());
        let productName = product.querySelector("h1").innerText.toLowerCase();
        let matchesFilter = false;
        let matchesSearch = false;
        if (filterList.length === 0) {
            matchesFilter = true;   
        } else {
            filterList.forEach((selectedTag) => {
                if (tempFilterArray.includes(selectedTag.toLowerCase())) {
                    matchesFilter = true;
                }
            });
        }
        if (searchValue === "") {
            matchesSearch = true;
        } else {
            if (productName.includes(searchValue)) {
                matchesSearch = true;
            }
        }
        if (matchesFilter && matchesSearch) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    }
}
