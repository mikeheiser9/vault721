import axios from 'axios';
const API_URI = process.env.NEXT_PUBLIC_API_URL;

// add event API
export const addEventRsvpAPI = (reqBody) => {
  try {
    console.log({ reqBody });
    const response = axios.post(`${API_URI}addRsvpEvent/`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

// update event API
export const updateEventRsvpAPI = (reqBody, id) => {
  try {
    const response = axios.post(`${API_URI}updateRsvpEvent/${id}`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
