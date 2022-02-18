import { useEffect, useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Input, Button, Form, Row, Col } from 'antd';
import { openNotificationWithIcon } from '../../src/utils/helper';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
function Login() {
  // fetch data
  useEffect(() => {}, []);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  useLayoutEffect(() => {
    // redirect to home if already logged in
    const token = localStorage.getItem('uid');
    if (token) {
      router.push('/admin/nft');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (values) => {
    let { email, password } = values;
    try {
      setLoading(true);
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          setLoading(false);
          const user = userCredential.user;
          localStorage.setItem('uid', user.uid);
          localStorage.setItem('user', user.email);
          let returnUrl = router.query.returnUrl || '/admin/nft';
          if (returnUrl.startsWith('/admin')) {
            returnUrl = router.query.returnUrl;
          } else {
            returnUrl = '/admin/nft';
          }
          returnUrl ? router.push(returnUrl) : router.push('/admin/nft');
        })
        .catch((error) => {
          setLoading(false);
          const errorMessage = error.message;
          openNotificationWithIcon('error', errorMessage);
        });
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className='loginPage'>
      <Row>
        <Col
          className='login-left-section__wrapper '
          sm={12}
          md={12}
          lg={10}
          xl={10}
          xs={24}
        >
          <Form onFinish={handleSubmit}>
            <div className='login-form__group'>
              <div className='logo__wrapper'>
                <h2 className='logo-svg'>Logo</h2>
              </div>
              <div className='input-field__wrapper'>
                <div className='input-group mb-3'>
                  <Form.Item
                    className='login__input-field form-control login-field'
                    aria-describedby='basic-addon2'
                    name={['email']}
                    rules={[
                      {
                        type: 'email',
                        required: true,
                        message: 'Email is not a valid email!',
                      },
                    ]}
                  >
                    <Input className='login-input' placeholder='Email' />
                  </Form.Item>
                </div>
                <div className='input-group mb-3'>
                  <Form.Item
                    className='form-control login-field'
                    name={['password']}
                    rules={[
                      {
                        required: true,
                        message: 'Password is required!',
                      },
                    ]}
                  >
                    <Input.Password
                      className='login-input'
                      aria-describedby='basic-addon2'
                      autoComplete='new-password'
                      placeholder='Password'
                    />
                  </Form.Item>
                </div>
                <Button
                  htmlType='submit'
                  className='btn btn-success signin__btn'
                  loading={loading ? true : false}
                >
                  Sign In
                </Button>
              </div>
            </div>
          </Form>
        </Col>
        <Col
          className='login-right-section__wrapper '
          sm={12}
          md={12}
          lg={14}
          xl={14}
          xs={24}
        >
          <div className='login-paragraph__wrapper'>
            <div className='login-paragraph__title col-sm-7'>
              <span>Welcome to Vault721</span>
            </div>
            <div className='login-paragraph__body col-sm-7'>
              <span>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industrys standard dummy text
                ever since the 1500s, when an unknown printer took a galley of
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </span>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default Login;
