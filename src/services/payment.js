import axios from 'axios';
const API_URI = process.env.NEXT_PUBLIC_API_URL;

// update event API
export const createPaymentIntentAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}create-payment-intent`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

// success payment API
export const successPaymentSaveDataAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}successPaymentSaveData`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
// refund payment API
export const refundPaymentAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}refundPayment`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
