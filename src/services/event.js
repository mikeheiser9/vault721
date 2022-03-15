import axios from 'axios';
import { onValue, ref, orderByChild, equalTo, query } from 'firebase/database';
import { isObject } from 'lodash';
import { db } from '../../firebase';
const API_URI = process.env.NEXT_PUBLIC_API_URL;

//fetch single event by eventName
export const fetchEventByEventName = (event_name) => {
  return new Promise((res, rej) => {
    try {
      if (event_name) {
        const eventRef = query(
          ref(db, 'events'),
          orderByChild(`event_name`),
          equalTo(event_name.trim())
        );
        onValue(
          eventRef,
          (snapshot) => {
            const data = snapshot.val();
            res(data);
          },
          {
            onlyOnce: true,
          }
        );
      } else {
        return rej('please send event_name');
      }
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch all events
export const fetchAllEvents = () => {
  return new Promise((res, rej) => {
    try {
      const eventRef = ref(db, 'events');
      onValue(
        eventRef,
        (snapshot) => {
          const data = snapshot.val();
          res(data);
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      rej(err.message);
    }
  });
};

export const fetchVaultCollectionFromEvent = () => {
  const eventRef = ref(db, `events`);
  return new Promise((res, rej) => {
    try {
      onValue(eventRef, async (snapshot) => {
        let data = snapshot.val();
        let collectionArray = [];
        if (isObject(data)) {
          Object.values(data).map((event) => {
            if (event.vault_collections) {
              collectionArray = [
                ...collectionArray,
                ...Object.values(event.vault_collections).map(
                  (collection) => collection.vault_collection_name
                ),
              ];
            }
          });
          return res(collectionArray);
        }
      });
    } catch (err) {
      rej(err.message);
    }
  });
};

// add event API
export const addEventAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}addEvent/`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};

// update event API
export const updateEventAPI = (reqBody, id) => {
  try {
    const response = axios.post(`${API_URI}updateEvent/${id}`, reqBody);
    return response;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
