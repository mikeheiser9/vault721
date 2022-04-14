import axios from 'axios';
const API_URI = process.env.NEXT_PUBLIC_API_URL;

// add guest user API
export const addGuestUserAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}addGuestUser/`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

// update guest user API
export const updateGuestUserAPI = (reqBody, id) => {
  try {
    const response = axios.post(`${API_URI}updateGuestUser/${id}`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
// delete guest user API
export const deleteGuestUserAPI = (id) => {
  try {
    const response = axios.post(`${API_URI}deleteGuestUser/${id}`);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
