function purchaseAmount(){
let purchase =  Number(document.getElementById("purchase").value);
let haveCoupon = document.getElementById("haveCoupon").value === "true"

let disscount = 0

if (purchase > 100){
    disscount = .20
}else if (purchase > 50){
    disscount = .10
}else{
    disscount = 0
}

if (haveCoupon === true){
    disscount += .05
}

let finalPrice = purchase - (purchase * disscount)
document.getElementById("purchaseAmount").textContent = "The total is: $" + finalPrice.toFixed(2)


}