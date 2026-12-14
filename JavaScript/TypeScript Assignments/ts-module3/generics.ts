// <T> lets this function work with arrays of different item types.
function getLastItem<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

console.log(`Last number: ${getLastItem([10, 20, 30])}`);
console.log(`Last word: ${getLastItem(["red", "green", "blue"])}`);

// This constraint allows any collection that has a numeric length property.
function describeCollection<T extends { length: number }>(collection: T): string {
  return `This collection has ${collection.length} items.`;
}

console.log(describeCollection("hello"));
console.log(describeCollection(["apples", "bananas", "oranges"]));

// describeCollection(42); // This would not compile because a number has no length property.
