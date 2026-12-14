interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type ProductPreview = Pick<Product, "id" | "name">;

const preview: ProductPreview = {
  id: 101,
  name: "Desk Lamp",
};

console.log("Product preview:", preview);

type ProductUpdate = Partial<Product>;

function applyUpdate(product: Product, update: ProductUpdate): Product {
  return { ...product, ...update };
}

const originalProduct: Product = {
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

type ProductCatalog = Record<string, Product>;

const catalog: ProductCatalog = {
  "101": originalProduct,
  "202": {
    id: 202,
    name: "Notebook",
    price: 5.5,
    description: "A lined paper notebook.",
  },
};

console.log(`Catalog product: ${catalog["202"].name}`);
