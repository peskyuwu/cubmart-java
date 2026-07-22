const products = [ 
    {
        name:"classic jacket",
        category:"t-shirt",
        price: 1400,
        stock: 10
    },
    {
        name:"high quality jeans",
        category:"pants",
        price: 800,
        stock: 3
    },
    {
        name:"modern watch",
        category:"watches",
        price: 2000,
        stock: 2
    },
    {
        name:"shoe1",
        category:"shoes",
        price: 2500,
        stock: 6
    },
    {
        name:"t-shirt",
        category:"t-shirt",
        price: 300,
        stock: 9
    },
    {
        name:"watch",
        category:"watches",
        price: 2800,
        stock: 2
    },
    {
        name:"perfume 1",
        category:"perfumes",
        price: 3500,
        stock: 7
    },
    {
        name:"perfume 2",
        category:"perfumes",
        price: 4000,
        stock: 8
    },
    {
        name:"shoe2",
        category:"shoes",
        price: 5000,
        stock: 4
    },
];
 const promocodes = [
    {
        code: "SAVE100",
        discount: 100
    },
    {
        code: "SAVE200",
        discount: 200
    },
    {
        code: "SAVE300",
        discount: 300
    }
 ];
do{
let Cart = []
while(true){
let cateType = prompt("which category would you like to buy? T-Shirt,Pants,Shoes,Watches,Perfumes (or say done)")
if(cateType === "done"){
    alert("shopping is done")
    break;
}
let selectedCat = products.filter(function(product){
    return product.category === cateType;
})
let productchoose = [];
for(let i = 0; i < selectedCat.length; i++ ){
    productchoose.push(`${i + 1}. ${selectedCat[i].name} : ${selectedCat[i].price} EGP ,  stock : ${selectedCat[i].stock} \n`)
}

let choose = prompt(`choose a product:\n ${productchoose} `)
let product = selectedCat.find(function(item) {
    return item.name === choose;
});
if (product) {
 let quantity = Number(prompt(`whats the quanity of ${product.name}`))
 if(isNaN(quantity)){
    alert("please enter a valid number")
 }
 else if(quantity > product.stock){
    alert(`there isnt enough stock for ${product.name} , the stock is ${product.stock}, please write a suitable quantity to the stock`)
 }
 else{
    Cart.push({
        product: product.name,
        price: product.price,
        quantity: quantity,
        total : product.price * quantity
 });
  product.stock -= quantity;
  alert("product added to the cart")
  console.log(Cart)
  console.log(product.stock)
 }
}
else {
    alert("Please choose a valid product.");
}
}
if (Cart.length === 0) {
    alert("Your cart is empty.");
    continue;

}
else{    
function calculateSubtotal(Cart){
    let subtotal = 0;
    for(let i = 0; i < Cart.length; i++){
        subtotal += Cart[i].price * Cart[i].quantity
    }
    return subtotal;
 }
 let subtotal = calculateSubtotal(Cart);
 function getDiscountRate(subtotal){
    let discountrate = 0;
    if(subtotal >= 10000){
        discountrate += 30
    }
    else if(subtotal >= 7000 ){
        discountrate += 20
    }
    else if (subtotal >= 5000) {
       discountrate += 10
    }
    else if (subtotal >= 3000) {
       discountrate += 5
    }
    return discountrate;
 }
 let discountrate = getDiscountRate(subtotal);
 let discountAmount = subtotal * (discountrate / 100);
let afterdiscounttotal = subtotal - discountAmount;

let askcode = prompt("do you have a promo code?(HINT: SAVE100,SAVE200,SAVE300)")
function applyPromoCode(askcode){
    let promo = promocodes.find(function(code){
        return code.code === askcode;
    });

    if(promo){
        alert("Promo code applied.");
        return promo.discount;
    }
    else{
        alert("You didn't use a valid promo code.");
        return 0;
    }
}

let promoDiscount = applyPromoCode(askcode);

let afterpromototal = afterdiscounttotal - promoDiscount;
function calculateTax(afterpromototal){
    let finaltotal = afterpromototal;
    finaltotal += afterpromototal * 0.14
    return finaltotal
}
let finaltotal = calculateTax(afterpromototal)
function generateReceipt(Cart){
    let receipt = "========== RECEIPT ==========\n\n";

for(let i = 0; i < Cart.length; i++){
receipt += `
\n----------------------------
${Cart[i].product}
Quantity: ${Cart[i].quantity}
Price: ${Cart[i].price} EGP
Total: ${Cart[i].total} EGP`;}
receipt += `\n----------------------------
Discount Rate: ${discountrate}%
Discount Amount: ${discountAmount} EGP
After Discount: ${afterdiscounttotal} EGP
Promo Discount: ${promoDiscount} EGP
After Promo: ${afterpromototal} EGP
VAT (14%): ${(finaltotal - afterpromototal).toFixed(2)} EGP
Grand Total(after TAX): ${finaltotal.toFixed(2)} EGP
============================`;
alert(receipt);
}
generateReceipt(Cart);}}
while(confirm("would you like to place another order?"))