import { enqueueSnackbar } from "notistack";

export const openSnackBarProductAdded = (name, price) => {
	enqueueSnackbar(`${name} added! (${price.toFixed(2)}₹)`, {
		variant: "success",
		style: { opacity: "90%" },
	});
};

export const openSnackBarOrderRegistered = (id) => {
	enqueueSnackbar(`Order ${id} successfully registered!`, {
		variant: "success",
		style: { opacity: "90%" },
	});
};

export const openSnackBarDeleteProduct = (name) => {
	enqueueSnackbar(`${name} deleted!`, {
		variant: "error",
		style: { opacity: "90%" },
	});
};
