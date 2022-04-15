import { Table, Space, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import Modal from 'antd/lib/modal/Modal';
import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
import { deleteGuestUserAPI } from '../../../src/services/guestUser';

const GuestUser = () => {
  const router = useRouter();
  const id = router.query.id;
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const [csvLoader, setCsvLoader] = useState(false);
  //data state
  const [guestUsersDataState, setGuestUsersDataState] = useState([]);
  //   const [guestUsersAllDataState, setGuestUsersAllDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [guestUserIdToBeDeleted, setGuestUserIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);

  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
    },
    {
      title: 'First Name',
      dataIndex: 'first_name',
      key: 'first_name',
    },
    {
      title: 'Last Name',
      dataIndex: 'last_name',
      key: 'last_name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Max Guests',
      dataIndex: 'max_guests',
      key: 'max_guests',
      sorter: (a, b) => a.starting_bid - b.starting_bid,
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a, b) => a.reserve_price - b.reserve_price,
    },
    {
      title: 'Actions',
      width: '10%',
      key: 'action',
      render: (text) => (
        <Space size='middle'>
          <span
            onClick={() => {
              router.push({
                pathname: `/admin/guest-user/edit/${text.key}/`,
                query: { event: id },
              });
            }}
          >
            <EditOutlined className='edit-btn-icon' />
          </span>
          <span
            onClick={() => {
              setGuestUserIdToBeDeleted(text.key);
              setDeleteConfirmModalVisible(true);
            }}
          >
            <DeleteOutlined className='delete-btn-icon' />
          </span>
        </Space>
      ),
    },
  ];

  useLayoutEffect(() => {
    id && getGuestUsers(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const getGuestUsers = (id) => {
    try {
      setLoading(true);
      let guestUserRef = query(
        ref(db, 'guest-user'),
        orderByChild('event_name'),
        equalTo(id)
      );
      onValue(
        guestUserRef,
        (snapshot) => {
          const guestUserDataArray = [];
          snapshot.forEach((child) => {
            guestUserDataArray.push({ ...child.val(), key: child.key });
          });
          setGuestUsersDataState(guestUserDataArray);
          setLoading(false);
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoading(false);
      console.log('err', err.message);
      openNotificationWithIcon('error', 'server error!');
    }
  };

  //for delete guest user
  const handleDeleteGuestUser = async () => {
    if (guestUserIdToBeDeleted) {
      try {
        setDeleteLoader(true);
        const deleteGuestUserResponse = await deleteGuestUserAPI(
          guestUserIdToBeDeleted
        );
        if (deleteGuestUserResponse.data.response_type === 'success') {
          const filteredData = guestUsersDataState.filter(
            (data) => data.key !== guestUserIdToBeDeleted
          );
          setGuestUsersDataState(filteredData);
          setDeleteLoader(false);
          setDeleteConfirmModalVisible(false);
          openNotificationWithIcon('success', 'Successfully deleted');
        } else {
          openNotificationWithIcon('error', 'Server error!');
          setDeleteLoader(false);
        }
      } catch (err) {
        console.log('err', err.message);
        setDeleteLoader(false);
        setDeleteConfirmModalVisible(false);
        openNotificationWithIcon('error', 'server error!');
      }
    }
  };

  const handleChange = (page) => {
    setCurrentPageState(page.current);
  };

  const getAllGuestUsers = () => {
    return new Promise((res, rej) => {
      try {
        let guestUserRef = query(
          ref(db, 'guest-user'),
          orderByChild('event_name'),
          equalTo(id)
        );
        onValue(
          guestUserRef,
          (snapshot) => {
            const guestUserDataArray = [];
            snapshot.forEach((child) => {
              const tempChild = child.val();
              delete tempChild['created'];
              guestUserDataArray.push({ ...tempChild });
            });
            res(guestUserDataArray);
          },
          {
            onlyOnce: true,
          }
        );
      } catch (err) {
        rej(err);
        console.log('error', err.message);
      }
    });
  };

  const downloadFile = ({ data, fileName, fileType }) => {
    const blob = new Blob([data], { type: fileType });
    const a = document.createElement('a');
    a.download = fileName;
    a.href = window.URL.createObjectURL(blob);
    const clickEvt = new MouseEvent('click', {
      view: window,
      bubbles: true,
      cancelable: true,
    });
    a.dispatchEvent(clickEvt);
    a.remove();
  };

  const exportToCsv = async (e) => {
    try {
      e.preventDefault();
      setCsvLoader(true);
      const guestUserAllData = await getAllGuestUsers();
      let headers = [Object.keys(guestUserAllData[0]).join(',')];
      // Convert users data to a csv
      let usersCsv = guestUserAllData.reduce((acc, user) => {
        const {
          email,
          event_name,
          first_name,
          last_name,
          max_guests,
          phone,
          wallet_address,
        } = user;
        acc.push(
          [
            email,
            event_name,
            first_name,
            last_name,
            max_guests,
            phone,
            wallet_address,
          ].join(',')
        );
        return acc;
      }, []);
      downloadFile({
        data: [...headers, ...usersCsv].join('\n'),
        fileName: `${id}_event_user_list.csv`,
        fileType: 'text/csv',
      });
      setCsvLoader(false);
    } catch (err) {
      setCsvLoader(false);
      console.log('error', err.message);
    }
  };

  return (
    <DashBoardWrapper>
      <div className='guest-header'>
        <Button
          type='primary'
          shape='round'
          icon={<PlusOutlined />}
          size='large'
          className='row'
          onClick={() => router.push('/admin/guestUser/add')}
        >
          Add new
        </Button>
        <Button
          className='btn-black'
          onClick={(e) => exportToCsv(e)}
          loading={csvLoader}
        >
          Export Csv
        </Button>
      </div>
      <Table
        className=''
        columns={columns}
        dataSource={guestUsersDataState}
        loading={loading}
        locale={{
          emptyText: 'No data found!',
        }}
        onChange={handleChange}
      />
      <Modal
        className='admin-modal'
        title='Are you sure you want to delete this guest user ?'
        visible={deleteConfirmModalVisible}
        onOk={handleDeleteGuestUser}
        onCancel={() => {
          setDeleteConfirmModalVisible(false);
          setGuestUserIdToBeDeleted(false);
        }}
        closable={false}
        okButtonProps={{
          loading: deleteLoader,
          disabled: deleteLoader,
        }}
      ></Modal>
    </DashBoardWrapper>
  );
};

export default GuestUser;
