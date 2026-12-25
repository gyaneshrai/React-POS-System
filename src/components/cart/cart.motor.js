export function ccyFormat(num) {
	return `${num.toFixed(2)}`;
}

export function priceRow(qty, unit) {
	return qty * unit;
}

export const groupProducts = (products) => {
	const productsGrouped = products.reduce((acc, product) => {
		const found = acc.find((item) => item.id === product.id);
		if (found) {
			found.qty += 1;
		} else {
			acc.push({
				desc: product.name,
				qty: 1,
				unit: product.price,
				id: product.id,
				category: product.category,
				variantName: product?.variantName,
			});
		}
		return acc;
	}, []);
	return productsGrouped;
};

export const calcTotal = (products) => {
	return products.reduce((acc, curr) => acc + curr.qty * curr.unit, 0);
};

export const isCartEmpty = (products) => {
	return !(products.length > 0);
};

export const searchProductByIdInCart = (id, productsInCart) => {
	return productsInCart.find((product) => product.id === id);
};

export const existsIDInCart = (id, productsInCart) => {
	return productsInCart.some((product) => product.id === id);
};

export const deleteProductFromCart = (id, productsInCart) => {
	return productsInCart.filter((product) => product.id !== id);
};

export const countNumberOfSameProducts = (id, productsInCart) => {
	return productsInCart.filter((product) => product.id === id).length;
};

export const formattedDescription = (desc) => {
	const trimmedDesc = desc.length > 15 ? `${desc.substring(0, 15)}…` : desc;
	return trimmedDesc;
};
