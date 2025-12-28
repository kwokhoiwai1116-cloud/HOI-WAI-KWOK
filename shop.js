
let lang='zh';
let products=[
 {id:1, zh:'產品A', en:'Product A', price:100},
 {id:2, zh:'產品B', en:'Product B', price:200}
];
let cart=[];

function switchLang(){
 lang = lang==='zh'?'en':'zh';
 document.getElementById('title').innerText = lang==='zh'?'我的商店':'My Shop';
 document.getElementById('cartTitle').innerText = lang==='zh'?'購物車':'Cart';
 render();
}

function render(){
 const pDiv=document.getElementById('products');
 pDiv.innerHTML='';
 products.forEach(p=>{
  pDiv.innerHTML+=`<div class='product'>
   <h3>${lang==='zh'?p.zh:p.en}</h3>
   <p>$${p.price}</p>
   <button onclick='addCart(${p.id})'>${lang==='zh'?'加入購物車':'Add to cart'}</button>
  </div>`;
 });
 renderCart();
}

function addCart(id){
 const p=products.find(x=>x.id===id);
 cart.push(p);
 renderCart();
}

function renderCart(){
 const ul=document.getElementById('cart');
 ul.innerHTML='';
 cart.forEach(i=>ul.innerHTML+=`<li>${lang==='zh'?i.zh:i.en} - $${i.price}</li>`);
}

function checkout(){
 alert('模擬下單成功，這裡可接 Stripe / PayPal + Telegram 通知');
}

window.onload=render;
