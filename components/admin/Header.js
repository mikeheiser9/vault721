import React from 'react';
import { Menu, Dropdown, Tag } from 'antd';
import { useRouter } from 'next/router';
import Image from 'next/image';
import defaultProfile from '../../public/images/defaultProfile.jpg';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';

function Header() {
  const user = localStorage.getItem('user');
  const router = useRouter();
  const logOut = () => {
    console.log({ logOut });
    try {
      signOut(auth)
        .then(() => {
          console.log({ auth });
          router.push('/admin/login');
          // Sign-out successful.
        })
        .catch((error) => {
          console.log({ error });
          // An error happened.
        });
    } catch (err) {
      console.log(err.message);
    }
  };

  // Mini Components
  const avatarMenu = (
    <Menu>
      <Menu.Item key={'1'}>
        <Tag
          className='user-cta__btn--logout'
          color='red'
          onClick={() => {
            logOut();
          }}
        >
          logout
        </Tag>
      </Menu.Item>
    </Menu>
  );

  return (
    <div className='App header__container'>
      <div className='header__user-info-group-container justify-content-end'>
        {' '}
        <span className='user-name'>{user}</span>
        <Dropdown
          overlay={avatarMenu}
          trigger={['click']}
          getPopupContainer={(trigger) => trigger.parentNode}
        >
          <a
            className='ant-dropdown-link'
            href='/logout'
            onClick={(e) => e.preventDefault()}
          >
            <div className='avatar sb-avatar'>
              <Image
                className='avatar sb-avatar__image'
                src={defaultProfile}
                alt=''
              />
            </div>
          </a>
        </Dropdown>
      </div>
    </div>
  );
}

export default Header;
