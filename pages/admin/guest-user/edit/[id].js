import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import UserRsvpForm from '../../../../components/UserRsvpForm';
import { updateGuestUserAPI } from '../../../../src/services/guestUser';
const EditGuestUser = () => {
  const router = useRouter();
  let id = router.query.id;
  let event = router.query.event;
  useLayoutEffect(() => {
    id && event && getGuestUserData();
  }, [id, event, getGuestUserData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [initialValue, setInitialValue] = useState({});
  const [guestUserData, setGuestUserData] = useState(false);

  const handleSubmitForm = async (values) => {
    setSubmitLoader(true);
    const { email, first_name, last_name, max_guests, phone, wallet_address } =
      values;
    try {
      const updateGuestUserResponse = await updateGuestUserAPI(
        {
          email,
          first_name,
          last_name,
          max_guests,
          phone,
          wallet_address,
          event_name: event,
        },
        id
      );
      if (updateGuestUserResponse.data.response_type === 'success') {
        setSubmitLoader(false);
        router.push(`/admin/guest-user/${event}`);
        openNotificationWithIcon('success', 'Guest use updated successfully');
      } else {
        openNotificationWithIcon('error', 'Server error!');
        setSubmitLoader(false);
      }
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  const getGuestUserData = useCallback(async () => {
    try {
      setLoadingData(true);
      const guestUserRef = ref(db, `guest-user/${id}`);
      onValue(
        guestUserRef,
        (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setFormDataFunc(data);
            setGuestUserData(data);
            setLoadingData(false);
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoadingData(false);
      openNotificationWithIcon('error', err.message);
    }
  }, [id]);

  const setFormDataFunc = (data) => {
    let tempInitialValue = data;
    setInitialValue(tempInitialValue);
  };

  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
    </div>
  );
  return (
    <DashBoardWrapper>
      {loadingData ? (
        spinner
      ) : (
        <Card>
          {!isEmpty(initialValue) && (
            <Row>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form
                  form={form}
                  initialValues={initialValue}
                  key={initialValue}
                  onFinish={handleSubmitForm}
                  className='reportForm'
                >
                  <UserRsvpForm isEditForm={true} eventDetail={false} />
                  <Row>
                    <Col>
                      <Button
                        type='primary'
                        htmlType='submit'
                        loading={submitLoader}
                        disabled={submitLoader}
                      >
                        Submit
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Col>
            </Row>
          )}
        </Card>
      )}
    </DashBoardWrapper>
  );
};

export default EditGuestUser;
