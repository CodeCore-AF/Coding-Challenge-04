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
    }
}