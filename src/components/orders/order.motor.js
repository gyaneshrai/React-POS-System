export const ordersNewDateFirst = (orders) => {
	return orders.sort((a, b) => {
		return new Date(b.date).getTime() - new Date(a.date).getTime();
	});
};

export function priceRow(qty, unit) {
	return qty * unit;
}

export function ccyFormat(num) {
	return `${num.toFixed(2)}`;
}

export function getLastOrderId(orders) {
	const lastOrder = ordersNewDateFirst(orders)[0];
	return lastOrder.id;
}

export function generateNewOrderId(id) {
	const idNumber = parseInt(id.slice(1));
	return `#${(idNumber + 1).toString().padStart(3, "0")}`;
}
