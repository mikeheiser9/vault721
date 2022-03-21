import { Row, Col } from 'antd';
import HamburgerMenu from '../../../components/partials/admin/HamburgerMenu';
import Header from '../../../components/admin/Header';
const DashBoardWrapper = ({
  children,
  setAdminWallet: tempSetAdminWallet,
  adminWallet,
  btnVisible = false,
}) => {
  document.body.classList.add('light');
  return (
    <>
      <Row className='admin-main-container'>
        <Col xs={0} sm={0} md={0} lg={4} xl={4} className='main-sidebar'>
          <HamburgerMenu />
        </Col>
        <Col
          xs={24}
          sm={24}
          md={24}
          lg={19}
          xl={19}
          className='content-wrapper'
        >
          <div className='dashboard-section__wrapper'>
            <Header
              setAdminWallet={tempSetAdminWallet}
              adminWallet={adminWallet}
              btnVisible={btnVisible}
            />
            <div className='dashboard-content'>{children}</div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default DashBoardWrapper;
