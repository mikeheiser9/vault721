import { useEffect, useState } from 'react';
import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { useRouter } from 'next/router';
// import ReactHtmlParser from 'react-html-parser';
import { db } from '../../firebase';
import { Button, Form, Input } from 'antd';
import UserRsvpForm from '../../components/UserRsvpForm';
import { openNotificationWithIcon } from '../../src/utils/helper';
import { isObject } from 'lodash';
import bcrypt from 'bcryptjs';
import { addGuestUserAPI } from '../../src/services/guestUser';
import VoneHeader from '../../components/VoneHeader';
import { replace, startCase } from 'lodash';

//spinner
let spinner = (
  <div className='site-spinner'>
    <div className='spin-loader' aria-hidden='true'></div>
  </div>
);

const VaultRsvp = (props) => {
  const router = useRouter();
  const { id } = router.query;
  const [eventDetail, setEventDetail] = useState({});
  // loader
  const [loading, setLoading] = useState(false);
  const [submitLoader, setSubmitLoader] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isPasswordMatch, setIsPasswordMatch] = useState();

  useEffect(() => {
    id && fetchEventByEventNameFunc(id);
  }, [id]);

  //fetch event details
  const fetchEventByEventNameFunc = async (id) => {
    try {
      setLoading(true);
      const eventRef = query(
        ref(db, 'event-rsvp'),
        orderByChild(`event_name`),
        equalTo(id.trim())
      );
      onValue(eventRef, (snapshot) => {
        const data = snapshot.val();
        data &&
          isObject(data) &&
          Object.values(data)?.[0] &&
          setEventDetail({
            ...Object.values(data)[0],
            key: Object.keys(data)[0],
          });
        setLoading(false);
      });
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
  };

  //submit form
  const handleSubmitForm = async (values) => {
    try {
      let { email, first_name, last_name, max_guests, phone, wallet_address } =
        values;
      setSubmitLoader(true);
      const eventCheckRef = query(
        ref(db, 'guest-user'),
        orderByChild('email'),
        equalTo(email)
      );
      onValue(
        eventCheckRef,
        async (snapshot) => {
          const data = snapshot.exists();
          if (data) {
            openNotificationWithIcon('error', 'This email already exist');
            setSubmitLoader(false);
            false;
            return;
          } else {
            const addGuestUserResponse = await addGuestUserAPI({
              event_name: eventDetail.event_name,
              email,
              first_name,
              last_name,
              ...(max_guests ? { max_guests } : { max_guests: 0 }),
              ...(phone ? { phone } : { phone: '' }),
              ...(wallet_address ? { wallet_address } : { wallet_address: '' }),
            });
            if (addGuestUserResponse.data.response_type === 'success') {
              setCurrentStep(3);
              setSubmitLoader(false);
            } else {
              openNotificationWithIcon('error', 'Server error!');
              setSubmitLoader(false);
            }
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  //handle password
  const handlePassword = () => {
    setCurrentStep(currentStep + 1);
  };

  const renderSwitch = (param) => {
    switch (param) {
      case 1:
        return (
          <div className='form-part'>
            <div className='title'>Enter Password for RSVP:</div>
            <Form onFinish={handlePassword} className='reportForm'>
              <Form.Item
                className='form-control login-field'
                name={['password']}
                rules={[
                  {
                    required: false,
                    message: false,
                  },
                  {
                    async validator(e, v) {
                      const password = eventDetail.password;
                      let isPasswordMatch = false;
                      if (v) {
                        isPasswordMatch = await bcrypt.compare(v, password);
                        setIsPasswordMatch(isPasswordMatch);
                      }
                      if (v && !isPasswordMatch) {
                        return Promise.reject('Oops wrong password');
                      } else if (!v || v == '' || v == null) {
                        return Promise.reject('Password required!');
                      } else {
                        return Promise.resolve();
                      }
                    },
                  },
                ]}
              >
                <Input.Password
                  autoComplete='new-password'
                  placeholder='Enter Password'
                />
              </Form.Item>
              <Button
                className={`rsvp-btn${!isPasswordMatch && ' disable'}`}
                htmlType='submit'
                disabled={!isPasswordMatch}
              >
                RSVP
              </Button>
            </Form>
          </div>
        );
      case 2:
        return (
          <div className='form-part'>
            <Form onFinish={handleSubmitForm} className='reportForm'>
              <UserRsvpForm initialValue={false} eventDetail={eventDetail} />
              <Button
                htmlType='submit'
                loading={submitLoader}
                disabled={submitLoader}
              >
                Submit
              </Button>
            </Form>
          </div>
        );
      case 3:
        return (
          <div className='thank-you'>
            <h2>Thank you see you soon!</h2>
          </div>
        );
      default:
        return 'foo';
    }
  };
  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <VoneHeader {...props} />
          <div className='rsvp'>
            <div className='rsvp-event-wrapper'>
              <div className='rsvp-logo'>
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL}${eventDetail.event_image}`}
                  alt={'event-image'}
                />
              </div>
              <div>
                <h3>{startCase(replace(eventDetail.event_name, '-', ' '))} </h3>
                <p>{ReactHtmlParser(eventDetail.event_description)}</p>
              </div>
            </div>
            {renderSwitch(currentStep)}
          </div>
        </>
      )}
    </>
  );
};

export default VaultRsvp;
