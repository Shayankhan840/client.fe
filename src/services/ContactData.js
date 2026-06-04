export const submitContactForm = async (FormData) => {
    const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(FormData)
    });
    return response.json();
}; 