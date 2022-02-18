import ButtonMetaMask from './ButtonMetaMask';

export default function VoneHeader(props) {
  return (
    <>
      <header className='site-header'>
        <div className='container'>
          <div className='row'>
            <div className='col col-12'>
              <ul className='site-header-menu'>
                <li>
                  <a href='#' className='site-menu-link'>
                    <span className='icon'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        version='1.1'
                        viewBox='0 0 512 512'
                        width='512'
                        height='512'
                      >
                        {' '}
                        <g>
                          {' '}
                          <path d='M256,319.841c-35.346,0-64,28.654-64,64v128h128v-128C320,348.495,291.346,319.841,256,319.841z' />{' '}
                          <g>
                            {' '}
                            <path d='M362.667,383.841v128H448c35.346,0,64-28.654,64-64V253.26c0.005-11.083-4.302-21.733-12.011-29.696l-181.29-195.99 c-31.988-34.61-85.976-36.735-120.586-4.747c-1.644,1.52-3.228,3.103-4.747,4.747L12.395,223.5 C4.453,231.496-0.003,242.31,0,253.58v194.261c0,35.346,28.654,64,64,64h85.333v-128c0.399-58.172,47.366-105.676,104.073-107.044 C312.01,275.383,362.22,323.696,362.667,383.841z' />{' '}
                            <path d='M256,319.841c-35.346,0-64,28.654-64,64v128h128v-128C320,348.495,291.346,319.841,256,319.841z' />{' '}
                          </g>{' '}
                        </g>{' '}
                      </svg>
                    </span>
                    <span>Home</span>
                  </a>
                </li>
                <li>
                  <a href='#' className='site-menu-link'>
                    <span className='icon'>
                      <svg
                        height='512'
                        viewBox='0 0 24 24'
                        width='512'
                        xmlns='http://www.w3.org/2000/svg'
                        data-name='Layer 1'
                      >
                        <path d='m23 16a1 1 0 0 1 -.446-.105l-2-1a1 1 0 0 1 .894-1.79l2 1a1 1 0 0 1 -.448 1.895zm-1.553-9.1 2-1a1 1 0 1 0 -.894-1.79l-2 1a1 1 0 0 0 .894 1.79zm2.553 3.1a1 1 0 0 0 -1-1h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1zm-6 9v-18a1 1 0 0 0 -2 0c0 2.949-2.583 4-5 4h-7a4 4 0 0 0 -4 4v2a4 4 0 0 0 4 4h7c2.417 0 5 1.051 5 4a1 1 0 0 0 2 0zm-9.814-2h-4.186a6 6 0 0 1 -1.382-.167l2.5 5.582a2.671 2.671 0 0 0 2.44 1.585 2.462 2.462 0 0 0 2.242-3.472z' />
                      </svg>
                    </span>
                    <span>Live Auction</span>
                  </a>
                </li>
                <li>
                  <ButtonMetaMask {...props} />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
      <div className='vOne-head d-none'>
        <div className={'vOne-head-cont'}>
          <div className='vOne-head-menu-item'>
            <a href={'#'}>
              <span>Home</span>
            </a>
          </div>
          <div className='vOne-head-menu-item'>
            <a href={'#'}>
              <span>Live Auction</span>
            </a>
          </div>
          <div className='vOne-head-menu-item'>
            <ButtonMetaMask {...props} />
          </div>
          {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>About</span></a>
                </div> */}
          {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>Events</span></a>
                </div> */}
          {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>How it works</span></a>
                </div> */}
        </div>
      </div>
    </>
  );
}
