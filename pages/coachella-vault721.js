import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';

const stripePromise = loadStripe(
  'pk_test_51KgKNzIXIRNaNyzq8PUyTC3YnmBcdlcz0tyoVEU6WizUNGQ15XQu8LQOGo2wxmNA7U7hiGgz98UikH2I3nBqZjof00jR2cDoVG'
);

export default function CoachellaVault721(props) {
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    fetch('http://localhost:8000/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id: 'xl-tshirt' }] }),
    })
      .then((res) => res.json())
      .then((data) => setClientSecret(data.data[0].clientSecret));
  }, []);

  const appearance = {
    theme: 'stripe',
  };
  const options = {
    clientSecret,
    appearance,
  };
  return (
    <div className='coachella-cont'>
      {/* <button>Book now</button> */}
      {clientSecret && (
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm {...props} />
        </Elements>
      )}
    </div>
  );
}
