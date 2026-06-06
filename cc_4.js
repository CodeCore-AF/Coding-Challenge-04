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
        name:"Parmsean Cheese",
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

//Initialize customerType variable
let customerType = "student"

//function to determine addtional discounts depending on the customer type.
function csTypeDiscount(subtotal, csType){
    if (csType === "senior"){
        subtotal *= (1 - 0.07);
        return subtotal;
    } if (csType === "student") {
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
        name: "",
        type:"",
        customerNum: 2,
        cart:[["Blouse", 0],
            ["Tablet", 0],
            ["Apple Juice", 0],
            ["Parmsean", 0],
            ["Pillow", 0]],
        checkoutTotal: 0
    },{
        name: "",
        type:"",
        customerNum: 3,
        cart:[["Blouse", 0],
            ["Tablet", 0],
            ["Apple Juice", 0],
            ["Parmsean", 0],
            ["Pillow", 0]],
        checkoutTotal: 0
    }
];

//For of loop to calculate and log customer totals
for (entry of customers){
    entry.checkoutTotal = inventory
}