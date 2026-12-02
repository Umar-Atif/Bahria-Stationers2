import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const submitCheckout = async (orderData) => {
    const response = await axios.post(
        `${API_URL}/checkout`,
        orderData
    );

    return response.data;
};

export const getPricing = async () => {
    const response = await axios.get(`${API_URL}/pricing`);
    return response.data;
};
