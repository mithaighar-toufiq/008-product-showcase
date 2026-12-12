"use strict";
// Product art is inline SVG per category — no external images.
const ART={
Audio:'<svg viewBox="0 0 100 100"><path d="M22 62V46a28 28 0 0 1 56 0v16" fill="none" stroke="#fff" stroke-width="7"/><rect x="14" y="58" width="18" height="28" rx="8" fill="#fff"/><rect x="68" y="58" width="18" height="28" rx="8" fill="#fff"/></svg>',
Home:'<svg viewBox="0 0 100 100"><path d="M18 52L50 22l32 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="30" y="50" width="40" height="32" fill="#fff"/><rect x="44" y="62" width="13" height="20" fill="#888"/></svg>',
Fitness:'<svg viewBox="0 0 100 100"><rect x="12" y="38" width="14" height="26" rx="4" fill="#fff"/><rect x="74" y="38" width="14" height="26" rx="4" fill="#fff"/><rect x="26" y="45" width="48" height="12" fill="#fff"/></svg>',
Kitchen:'<svg viewBox="0 0 100 100"><path d="M28 34h44l-5 48H33z" fill="#fff"/><path d="M28 34a22 12 0 0 1 44 0" fill="none" stroke="#fff" stroke-width="6"/></svg>',
Tech:'<svg viewBox="0 0 100 100"><rect x="30" y="14" width="40" height="72" rx="8" fill="#fff"/><rect x="37" y="24" width="26" height="44" fill="#888"/><circle cx="50" cy="78" r="4" fill="#888"/></svg>'};
const PRODUCTS=[
{id:1,name:"Wireless Headphones",cat:"Audio",price:2499,bg:"#31556e",desc:"Bluetooth over-ear headphones with 40-hour battery and soft ear cushions."},
{id:2,name:"Bluetooth Speaker",cat:"Audio",price:1799,bg:"#6e3a31",desc:"Compact room speaker with deep bass and splash resistance."},
{id:3,name:"Ceramic Table Lamp",cat:"Home",price:1299,bg:"#8a6d2f",desc:"Warm-glow bedside lamp with a handmade ceramic base."},
{id:4,name:"Cotton Bedsheet Set",cat:"Home",price:999,bg:"#4a6e4f",desc:"Double-bed cotton set, breathable weave, two pillow covers included."},
{id:5,name:"Adjustable Dumbbell 10kg",cat:"Fitness",price:2199,bg:"#444c56",desc:"One dumbbell, five weights. Switch load with a single dial."},
{id:6,name:"Anti-Skid Yoga Mat",cat:"Fitness",price:699,bg:"#5b4a7a",desc:"6 mm cushioned mat with alignment lines and carry strap."},
{id:7,name:"Steel Water Bottle 1L",cat:"Kitchen",price:549,bg:"#2f6e6a",desc:"Keeps water cold 18 hours. Leak-proof steel cap."},
{id:8,name:"Cast Iron Tawa",cat:"Kitchen",price:899,bg:"#6e4a2f",desc:"Pre-seasoned cast iron for dosa, roti and paratha."},
{id:9,name:"Mechanical Keyboard",cat:"Tech",price:3499,bg:"#333f6e",desc:"Hot-swappable switches, aluminium frame, wired + Bluetooth."},
{id:10,name:"USB-C Fast Charger 65W",cat:"Tech",price:1499,bg:"#6e3155",desc:"Charges a laptop and phone together. GaN, foldable pins."},
{id:11,name:"Noise-Cancel Earbuds",cat:"Audio",price:1999,bg:"#2f5b6e",desc:"ANC earbuds with wireless charging case and clear call mics."},
{id:12,name:"Desk Organiser Tray",cat:"Home",price:449,bg:"#7a5b3a",desc:"Bamboo tray for phone, keys, pens and cables."}
];
const KEY="tousi-showcase-cart-v1";
let cart={};try{cart=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){cart={};}
let activeCat="All";
const $=id=>document.getElementById(id);
const inr=n=>"₹"+n.toLocaleString("en-IN");
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}}
function cartQty(){return Object.values(cart).reduce((s,q)=>s+q,0);}
function cartSum(){return Object.entries(cart).reduce((s,[id,q])=>{const p=PRODUCTS.find(x=>x.id==id);return p?s+p.price*q:s;},0);}
function renderChips(){
  const cats=["All",...new Set(PRODUCTS.map(p=>p.cat))];
  $("chips").innerHTML=cats.map(c=>'<button class="chip'+(c===activeCat?" active":"")+'" data-cat="'+c+'">'+c+"</button>").join("");
}
function render(){
  renderChips();
  const q=$("search").value.trim().toLowerCase(),sort=$("sort").value;
  let list=PRODUCTS.filter(p=>(activeCat==="All"||p.cat===activeCat)&&(!q||p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)));
  list.sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:a.name.localeCompare(b.name));
  $("empty").hidden=list.length>0;
  $("grid").innerHTML=list.map(p=>
   '<article class="card"><div class="art" style="background:'+p.bg+'">'+ART[p.cat]+'</div><div class="info">'+
   '<span class="cat">'+p.cat+"</span><b>"+p.name+'</b><span class="price">'+inr(p.price)+'</span>'+
   '<span class="desc">'+p.desc+'</span><div class="row">'+
   '<button class="view" data-view="'+p.id+'">Details</button>'+
   '<button class="add" data-add="'+p.id+'">Add to cart</button></div></div></article>').join("");
  $("cartCount").textContent=cartQty();
  renderCart();
}
function renderCart(){
  const lines=Object.entries(cart).filter(([,q])=>q>0);
  $("cartLines").innerHTML=lines.length?lines.map(([id,q])=>{
    const p=PRODUCTS.find(x=>x.id==id);if(!p)return"";
    return '<div class="line"><b>'+p.name+'<br><small>'+inr(p.price)+" each</small></b>"+
    '<span class="qty"><button data-dec="'+id+'" aria-label="Decrease">-</button> '+q+
    ' <button data-inc="'+id+'" aria-label="Increase">+</button></span><b>'+inr(p.price*q)+"</b></div>";
  }).join(""):'<p style="color:#77806a">Cart is empty. Add something from the showcase.</p>';
  $("cartTotal").textContent=inr(cartSum());
}
function addToCart(id){
  cart[id]=Math.min(99,(cart[id]||0)+1);save();render();
  const p=PRODUCTS.find(x=>x.id==id);
  $("msg").textContent=p.name+" added to cart ("+cart[id]+" in cart).";
}
document.addEventListener("click",e=>{
  const chip=e.target.closest("[data-cat]"),add=e.target.closest("[data-add]"),
        view=e.target.closest("[data-view]"),inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]");
  if(chip){activeCat=chip.dataset.cat;render();}
  if(add)addToCart(Number(add.dataset.add));
  if(inc){cart[inc.dataset.inc]=Math.min(99,cart[inc.dataset.inc]+1);save();render();}
  if(dec){const id=dec.dataset.dec;cart[id]--;if(cart[id]<=0)delete cart[id];save();render();}
  if(view){
    const p=PRODUCTS.find(x=>x.id==view.dataset.view);
    $("modalBox").innerHTML='<div class="art" style="background:'+p.bg+';border-radius:12px">'+ART[p.cat]+'</div>'+
    '<p class="cat" style="margin-top:16px">'+p.cat+'</p><h2 style="margin:4px 0">'+p.name+'</h2>'+
    '<p class="price">'+inr(p.price)+'</p><p style="line-height:1.6;color:#4c5544">'+p.desc+'</p>'+
    '<p style="color:#77806a;font-size:13px">Free delivery in this demo. 7-day demo returns.</p>'+
    '<div class="row"><button class="add" id="modalAdd">Add to cart</button><button class="view" id="modalClose">Close</button></div>';
    $("modal").classList.add("open");
    $("modalAdd").onclick=()=>{addToCart(p.id);$("modal").classList.remove("open");};
    $("modalClose").onclick=()=>$("modal").classList.remove("open");
  }
});
$("modal").addEventListener("click",e=>{if(e.target===$("modal"))$("modal").classList.remove("open");});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("modal").classList.remove("open");$("drawer").classList.remove("open");}});
$("cartBtn").onclick=()=>$("drawer").classList.add("open");
$("closeDrawer").onclick=()=>$("drawer").classList.remove("open");
$("checkout").onclick=()=>{
  if(!cartQty()){$("cartMsg").textContent="Your cart is empty — add a product first.";return;}
  const total=inr(cartSum()),items=cartQty();
  cart={};save();render();
  $("cartMsg").textContent="Demo order placed: "+items+" item(s), "+total+". No real payment was taken.";
};
["search","sort"].forEach(id=>$(id).addEventListener("input",render));
render();
