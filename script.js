function calculateAmount(){
    var price = document.getElementById("menu").value;
    var demo = document.getElementById("demo");
    var type = document.querySelector('input[name="type"]:checked');
    
    var amount;
    switch(price){
        case "rice":
            amount = 10;
            break;
        case "viand":
            amount = 60 ;
            break;
        case "burger":
            amount = 45;
            break;
        case "juice":
            amount = 20;
            break;
        case "water":
            amount = 15;
            break;
        default:
            demo.innerHTML = "Item not found";
            return false;
    }

    if(type && type.value === "student"){
        amount = amount * 0.80;
        demo.innerHTML = "Discounted Price (Student): P" + amount;
    }
    else {
        demo.innerHTML = "Total Price: P" + amount;
    }

    
    return false;
}