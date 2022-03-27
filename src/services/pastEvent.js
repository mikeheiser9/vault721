import axios from 'axios';
import { onValue, orderByChild, query, ref } from 'firebase/database';
import { db } from '../../firebase';
const API_URI = process.env.NEXT_PUBLIC_API_URL;

// add event API
export const addPastEventAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}addPastEvent/`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

// update event API
export const updatePastEventAPI = (reqBody, id) => {
  try {
    const response = axios.post(`${API_URI}updatePastEvent/${id}`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

//fetch past events
export const fetchPastEvents = (event_name) => {
  return new Promise((res, rej) => {
    try {
      getAllPastEventCount();
      // if (event_name) {
      //   const eventRef = query(
      //     ref(db, 'pastEvents'),
      //     orderByChild(`event_date_time_stamp`)
      //   );
      //   onValue(
      //     eventRef,
      //     (snapshot) => {
      //       const data = snapshot.val();
      //       res(data);
      //     },
      //     {
      //       onlyOnce: true,
      //     }
      //   );
      // } else {
      //   return rej('please send event_name');
      // }
    } catch (err) {
      rej(err.message);
    }
  });
};

export const getAllPastEventCount = () => {
  try {
    return new Promise((res, rej) => {
      // const pastEventDataRef = ref(db, 'pastEvents');

      const pastEventDataRef = query(
        ref(db, 'pastEvents'),
        orderByChild('event_date_time_stamp')
      );

      onValue(
        pastEventDataRef,
        (snapshot) => {
          const size = snapshot.size;
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });

          tempArray = tempArray;
          // tempArray = tempArray.reverse();
          res({ size: size, keyArray: tempArray });
        },
        {
          onlyOnce: true,
        }
      );
    });
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
