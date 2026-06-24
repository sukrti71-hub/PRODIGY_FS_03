let defaultProducts = [
  {name:"Rice Bag",price:1200,img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80"},
  {name:"Fresh Apples",price:180,img:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80"},
  {name:"Milk Pack",price:60,img:"https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80"},
  {name:"Bread",price:45,img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80"},
  {name:"Cooking Oil",price:160,img:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80"},
  {name:"Tomatoes",price:40,img:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=500&q=80"},
  {name:"Eggs",price:90,img:"https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=500&q=80"},
  {name:"Chocolate",price:120,img:"https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=500&q=80"}
];

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveProducts(){localStorage.setItem("products",JSON.stringify(products))}
function saveCart(){localStorage.setItem("cart",JSON.stringify(cart))}

function displayProducts(){
  let list=document.getElementById("productList");
  if(!list)return;
  list.innerHTML="";
  products.forEach((p,i)=>{
    list.innerHTML+=`
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${i})">Add to Cart</button>
    </div>`;
  });
}

function addToCart(i){
  cart.push(products[i]);
  saveCart();
  alert("Added to cart");
}

function displayCart(){
  let box=document.getElementById("cartItems");
  let total=document.getElementById("total");
  if(!box)return;
  box.innerHTML="";
  let amount=0;
  if(cart.length===0){
    box.innerHTML="<h2>Your cart is empty</h2>";
    total.innerText="";
    return;
  }
  cart.forEach((p,i)=>{
    amount+=Number(p.price);
    box.innerHTML+=`
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="removeCart(${i})">Remove</button>
    </div>`;
  });
  total.innerText="Total Amount: ₹"+amount;
}

function removeCart(i){
  cart.splice(i,1);
  saveCart();
  displayCart();
}

function addProduct(){
  let name=document.getElementById("pName").value;
  let price=document.getElementById("pPrice").value;
  let img=document.getElementById("pImage").value;
  if(!name||!price||!img){alert("Fill all fields");return}
  products.push({name,price:Number(price),img});
  saveProducts();
  alert("Product added");
  displayAdminProducts();
}

function displayAdminProducts(){
  let box=document.getElementById("adminProducts");
  if(!box)return;
  box.innerHTML="";
  products.forEach((p,i)=>{
    box.innerHTML+=`
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="deleteProduct(${i})">Delete</button>
    </div>`;
  });
}

function deleteProduct(i){
  products.splice(i,1);
  saveProducts();
  displayAdminProducts();
}

displayProducts();
displayCart();
displayAdminProducts();