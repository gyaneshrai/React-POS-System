export const CATEGORIES = {
	HOT_DRINKS: "hot_drinks",
	PASTRIES: "pastries",
	ALL: "all",
};

export const PRODUCTS = [
	{ name: "Coffee with milk", price: 80.0, category: CATEGORIES.HOT_DRINKS, id: 1, variants: true },
	{ name: "Tea", price: 50.5, category: CATEGORIES.HOT_DRINKS, id: 2 },
	{ name: "Hot chocolate", price: 150.0, category: CATEGORIES.HOT_DRINKS, id: 3 },
	{ name: "Cappuccino", price: 170.0, category: CATEGORIES.HOT_DRINKS, id: 4, variants: true },
	{ name: "Espresso", price: 200.0, category: CATEGORIES.HOT_DRINKS, id: 5 },
	{ name: "Americano", price: 255.5, category: CATEGORIES.HOT_DRINKS, id: 6 },
	{ name: "Orange juice", price: 100.0, category: CATEGORIES.HOT_DRINKS, id: 7 },
	{ name: "Croissant", price: 90.0, category: CATEGORIES.PASTRIES, id: 8 },
	{ name: "Muffin", price: 80.5, category: CATEGORIES.PASTRIES, id: 9 },
	{ name: "Donut", price: 80.0, category: CATEGORIES.PASTRIES, id: 10 },
	{ name: "Bagel", price: 120.5, category: CATEGORIES.PASTRIES, id: 11 },
	{ name: "Toast", price: 150.0, category: CATEGORIES.PASTRIES, id: 12 },
	{ name: "Pancakes", price: 160.5, category: CATEGORIES.PASTRIES, id: 13 },
	{ name: "Cheesecake", price: 230.5, category: CATEGORIES.PASTRIES, id: 14 },
];

export const PRODUCT_VARIANTS = [
	{ name: "Coffee with milk M", variantName: "M", price: 80.0, category: CATEGORIES.HOT_DRINKS, id: 101, originalId: 1 },
	{ name: "Coffee with milk L", variantName: "L", price: 100.5, category: CATEGORIES.HOT_DRINKS, id: 102, originalId: 1 },
	{ name: "Coffee with milk XL", variantName: "XL", price: 120.0, category: CATEGORIES.HOT_DRINKS, id: 103, originalId: 1 },
	{ name: "Cappuccino L", variantName: "L", price: 170.0, category: CATEGORIES.HOT_DRINKS, id: 104, originalId: 4 },
	{ name: "Cappuccino XL", variantName: "XL", price: 225.5, category: CATEGORIES.HOT_DRINKS, id: 105, originalId: 4 },
];
