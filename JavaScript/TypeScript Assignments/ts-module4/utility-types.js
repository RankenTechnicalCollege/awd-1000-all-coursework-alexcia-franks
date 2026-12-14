"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const preview = {
    id: 101,
    name: "Desk Lamp",
};
console.log("Product preview:", preview);
function applyUpdate(product, update) {
    return { ...product, ...update };
}
const originalProduct = {
    id: 101,
    name: "Desk Lamp",
    price: 39.99,
    description: "A compact adjustable desk lamp.",
};
const updatedProduct = applyUpdate(originalProduct, {
    price: 34.99,
    description: "An adjustable LED desk lamp.",
});
console.log("Updated product:", updatedProduct);
const catalog = {
    "101": originalProduct,
    "202": {
        id: 202,
        name: "Notebook",
        price: 5.5,
        description: "A lined paper notebook.",
    },
};
console.log(`Catalog product: ${catalog["202"].name}`);
