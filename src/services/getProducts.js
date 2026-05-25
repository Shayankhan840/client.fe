export const getProducts = async () => {
    const response = await fetch(
        "http://localhost:3000/products"
    );
    if (!response.ok) {
        throw new Error("failed to fetch");

    }
    const data = await response.json();
    return data;
};
