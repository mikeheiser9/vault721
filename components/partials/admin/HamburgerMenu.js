import React from 'react';
import Link from 'next/link';
import { slide as Menu } from 'react-burger-menu';
import { useRouter } from 'next/router';
import { ContactsOutlined } from '@ant-design/icons';

function HamburgerMenu() {
  let path = window.location.pathname;
  const router = useRouter();
  return (
    <div className='hamburgermenu-container'>
      <Menu width={'250px'}>
        <div className='sidebar__container'>
          <div className='sidebar-logo__wrapper'>
            <Link href={'/'}>Logo</Link>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a onClick={() => router.push('/admin/nft')} className='link'>
              <div
                className={
                  path.includes('/admin/nft')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>NFT</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a onClick={() => router.push('/admin/bundle')} className='link'>
              <div
                className={
                  path.includes('/admin/bundle')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>Bundles</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a onClick={() => router.push('/admin/event')} className='link'>
              <div
                className={
                  path.includes('/admin/event')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>Event</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a
              onClick={() => router.push('/admin/past-events')}
              className='link'
            >
              <div
                className={
                  path.includes('/admin/past-events')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>Past Event</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a
              onClick={() => router.push('/admin/approve-nft')}
              className='link'
            >
              <div
                className={
                  path.includes('/admin/approve-nft')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>Approve-NFT</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a onClick={() => router.push('/admin/rsvp')} className='link'>
              <div
                className={
                  path.includes('/admin/rsvp') ||
                  path.includes('/admin/guest-user')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>RSVP</span>
              </div>
            </a>
          </div>
          <div className='sidebar-icon-group__wrapper'>
            <a
              onClick={() => router.push('/admin/bidder-email')}
              className='link'
            >
              <div
                className={
                  path.includes('/admin/bidder-email')
                    ? 'sidebar-icon__wrapper menu-item active'
                    : 'sidebar-icon__wrapper menu-item'
                }
              >
                <ContactsOutlined className='sidebar__icon' />
                <span className='sidebar__text'>Bidder Emails</span>
              </div>
            </a>
          </div>
        </div>
      </Menu>
    </div>
  );
}

export default HamburgerMenu;
