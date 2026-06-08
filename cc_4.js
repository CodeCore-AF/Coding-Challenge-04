//Initialize array of Objects representing five products
let inventory = [
    {
        name:"Blouse",
        category:"apparel",
        price:29.99,
        inventoryCT:10
    }, {
        name:"Tablet",
        category:"electronics",
        price:299.99,
        inventoryCT:4

    }, {
        name:"Apple Juice",
        category:"groceries",
        price:5.99,
        inventoryCT:20

    }, {
        name:"Parmsean",
        category:"groceries",
        price:3.49,
        inventoryCT:15

    }, {
        name:"Pillow",
        category:"household",
        price:9.99,
        inventoryCT:5

    }
];
//
//Negative inventory that is updated with customer purchases
//t inventorySold = [
//  {
//      name:"Blouse",
//      soldCT:0
//  }, {
//      name:"Tablet",
//      soldCT:0
//  }, {
//      name:"Apple Juice",
//      soldCT:0
//  }, {
//      name:"Parmsean",
//      soldCT:0
//  }, {
//      name:"Pillow",
//      soldCT:0
//  }
//



//for... of loop to dynamically apply discount based on category.
for (item of inventory){
    switch (item.category){
        case "electronics":
            item.price *= (1 - 0.20);
            break;
        case "apparel":
            item.price *= (1 - 0.15);
            break;
        case ("groceries"):
            item.price *= (1 - 0.10);
            break;
        case ("household"):
            item.price *= (1 - 0.10);
            break;
        default:
            //no change in price.
            break;
    };
};


//function to determine addtional discounts depending on the customer type.
function csTypeDiscount(subtotal, csType){
    if (csType == "senior"){
        subtotal *= (1 - 0.07);
        return subtotal;
    } if (csType == "student"){
        subtotal *= (1 - 0.05);
        return subtotal;
    } else {
        return subtotal;
        //no extra discount
    };
};

//Initalize 3 customers as array of objects
let customers = [
    {
        name: "Louise",
        type:"student",
        customerNum: 1,
        cart:[["Blouse", 1],
            ["Tablet", 0],
            ["Apple Juice", 1],
            ["Parmsean", 2],
            ["Pillow", 3]],
        checkoutTotal: 0
    },{
        name: "Sarah",
        type:"",
        customerNum: 2,
        cart:[["Blouse", 2],
            ["Tablet", 1],
            ["Apple Juice", 1],
            ["Parmsean", 5],
            ["Pillow", 0]],
        checkoutTotal: 0
    },{
        name: "Mary",
        type:"senior",
        customerNum: 3,
        cart:[["Blouse", 3],
            ["Tablet", 1],
            ["Apple Juice", 2],
            ["Parmsean", 5],
            ["Pillow", 1]],
        checkoutTotal:0
    }
];


//For of loop to calculate and log customer totals
for (entry of customers){
    //entry is the customer object
    //loop to run through each item in the customer cart
    for (cartItem of entry.cart){
        //loop to run through inventory and compare to cart item
        for (inventoryItem of inventory){
            if (cartItem[0] === inventoryItem.name){
                let priceXVolume = (inventoryItem.price * cartItem[1])
                entry.checkoutTotal += priceXVolume
                console.log(`${entry.name} has ${cartItem[1]} of ${cartItem[0]}, priced at $${inventoryItem.price.toFixed(2)}\n ${entry.name}'s current total is: $${entry.checkoutTotal.toFixed(2)}`);
                if (entry.csType == ""){
                    console.log("No customer type discounts are applicable");
                }else{
                    console.log(`After ${entry.type} discount: $${csTypeDiscount(priceXVolume, entry.type).toFixed(2)}`)
                }
                //Update count in inventory
                inventoryItem.inventoryCT -=cartItem[1];
                    
            }
        }
    }
    //Final discount depending on customer type
    entry.checkoutTotal = csTypeDiscount(entry.checkoutTotal, entry.type);
    console.log(`After all applicable discounts, ${entry.name}'s final checkout total: ${entry.checkoutTotal.toFixed(2)}\n`);
}

//Use object.entries log final inventories.
console.log('\nEnd of Day Inventory:');
for (product of inventory){
    for (const [key, value] of Object.entries(product)){
        if (key == "inventoryCT"){
            console.log(`${product.name} : ${value}`);
        }
    }
}