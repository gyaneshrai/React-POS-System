import { existsIDInCart } from "../cart/cart.motor";
import { CATEGORIES, PRODUCTS, PRODUCT_VARIANTS } from "./products.model";

export const filterProducts = (productList, category) => {
	if (category === CATEGORIES.ALL) {
		return productList;
	}

	const productsFiltered = productList.filter((product) => {
		return product.category === category;
	});
	return productsFiltered;
};

export const returnCategoryName = (filter) => {
	switch (filter) {
		case "all":
			return "All Products";
		case "hot_drinks":
			return "Hot Drinks";
		case "pastries":
			return "Pastries";
		default:
			return "All Products";
	}
};

export const searchProductById = (id) => {
	return PRODUCTS.find((product) => product.id === id);
};

export const searchVariantById = (id) => {
	return PRODUCT_VARIANTS.find((product) => product.id === id);
};

export const generateCustomID = (productsInCart) => {
	let newCustomId;
	do {
		newCustomId = 1000 + Math.floor(Math.random() * 1000);
		console.log(newCustomId);
	} while (existsIDInCart(newCustomId, productsInCart));
	return newCustomId;
};
