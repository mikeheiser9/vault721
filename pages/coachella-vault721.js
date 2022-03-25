import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import { Button, Form, Input, Modal } from 'antd';
import { createPaymentIntentAPI } from '../src/services/payment';

const stripePromise = loadStripe(
  'pk_test_51KgKNzIXIRNaNyzq8PUyTC3YnmBcdlcz0tyoVEU6WizUNGQ15XQu8LQOGo2wxmNA7U7hiGgz98UikH2I3nBqZjof00jR2cDoVG'
);

export default function CoachellaVault721(props) {
  const [clientSecret, setClientSecret] = useState('');
  const [checkOutModalVisible, setCheckOutModalVisible] = useState(false);
  const [successMsgToggle, setSuccessMsgToggle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);

  const appearance = {
    theme: 'stripe',
  };
  const options = {
    clientSecret,
    appearance,
  };

  const handleCheckOut = async (values) => {
    try {
      setLoading(true);
      setAmount(values.amount);
      const response = await createPaymentIntentAPI({ amount: values.amount });
      const clientSecret = response?.data?.data?.[0]?.clientSecret;
      if (clientSecret) {
        setClientSecret(clientSecret);
        setCheckOutModalVisible(true);
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log('error', err.message);
    }
  };

  return (
    <div className='coachella-cont'>
      <Form onFinish={handleCheckOut}>
        <div className='coachella-cont-inner'>
          <Form.Item
            name={'amount'}
            rules={[
              {
                required: true,
                message: false,
              },
              {
                validator(e, v) {
                  if (v && isNaN(parseFloat(v))) {
                    return Promise.reject('Invalid input');
                  } else if (!v || v == '' || v == null) {
                    return Promise.reject('Amount required!');
                  } else {
                    return Promise.resolve();
                  }
                },
              },
            ]}
          >
            <Input allowClear placeholder='Enter Amount' />
          </Form.Item>
          <Button
            type='primary'
            htmlType='submit'
            loading={loading}
            disabled={loading}
          >
            Book now
          </Button>
        </div>
      </Form>
      <Modal
        key={clientSecret}
        className='payment-modal'
        title='Payment'
        visible={checkOutModalVisible}
        onCancel={() => {
          setCheckOutModalVisible(false);
          setSuccessMsgToggle(false);
        }}
        footer={false}
        closable={true}
      >
        {clientSecret && (
          <div className='card'>
            <div className='card-body'>
              <div className='payment-card'>
                {clientSecret && (
                  <Elements options={options} stripe={stripePromise}>
                    <CheckoutForm
                      {...props}
                      clientSecret={clientSecret}
                      setSuccessMsgToggle={setSuccessMsgToggle}
                      successMsgToggle={successMsgToggle}
                      amount={amount}
                    />
                  </Elements>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
