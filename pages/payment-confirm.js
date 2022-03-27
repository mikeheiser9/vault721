import { Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';

const stripePromise = loadStripe(
  'pk_test_51KgKNzIXIRNaNyzq8PUyTC3YnmBcdlcz0tyoVEU6WizUNGQ15XQu8LQOGo2wxmNA7U7hiGgz98UikH2I3nBqZjof00jR2cDoVG'
);
const Wrapper = (props) => (
  <Elements stripe={stripePromise}>
    <PaymentConfirm {...props} />
  </Elements>
);

const PaymentConfirm = () => {
  const [message, setMessage] = useState(null);
  const stripe = useStripe();
  useEffect(() => {
    if (!stripe) {
      return;
    }
    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret'
    );

    if (!clientSecret) {
      return;
    }
    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      console.log({ paymentIntent });
      switch (paymentIntent.status) {
        case 'succeeded':
          setMessage('Payment succeeded!');
          break;
        case 'processing':
          setMessage('Your payment is processing.');
          break;
        case 'requires_payment_method':
          setMessage('Your payment was not successful, please try again.');
          break;
        default:
          setMessage('Something went wrong.');
          break;
      }
    });
  }, [stripe]);
  return <h1>{message}</h1>;
};

export default Wrapper;
