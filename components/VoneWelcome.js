import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap, { Linear } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/dist/ScrambleTextPlugin';

gsap.registerPlugin(ScrambleTextPlugin);

export default function VoneWelcome() {
  const [statusText, setStatusText] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [validEmail, setValidEmail] = useState(false);
  const emailMsg = useRef(null);

  // const scrollToEmail = ()=> {
  //     emailScroll.current.scrollIntoView({block: 'center', inline: 'center', behavior: 'smooth'});
  // }

  const emailRegex =
    /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;

  useEffect(() => {
    setValidEmail(emailRegex.test(emailInput));
  }, [emailInput]);

  const vOneHead = useRef(null);
  const vOneHeadTwo = useRef(null);

  const iconOne = useRef(null);

  useEffect(() => {
    // header scramble
    gsap.to(vOneHead.current, {
      duration: 5,
      scrambleText: {
        text: 'VAULT',
        chars: 'lowerCase',
        revealDelay: 0.5,
        tweenLength: false, 
        chars: '0x7a356aDEc',
      },
    });
    gsap.to(vOneHeadTwo.current, {
      duration: 5,
      scrambleText: {
        text: '721',
        chars: 'lowerCase',
        revealDelay: 0.5,
        tweenLength: false,
        chars: '0123456789',
      },
    });
  }, []);

  useLayoutEffect(() => {
    setTimeout(() => {
      let iconOneAni = iconOne.current.cloneNode(true);
      iconOne.current.parentNode.append(iconOneAni);

      let d = iconOne.current.clientWidth;
      iconOne.current.style.width = d;
      let r = 100;
      let adjustJank = 5;
      let t = d / r;

      gsap.to(iconOne.current.parentNode, t, {
        x: '-' + (d + adjustJank),
        ease: Linear.easeNone,
        repeat: -1,
      });
    }, 300);
  }, [iconOne]);

  return (
    <div className='vOne-welcome-cont'>
      <div className='vOne-welcome-half vOne-welcome-half-left'>
        <div className='vOne-welcome-text-wrap'>
          <h1 ref={vOneHead}></h1>
          <h1 ref={vOneHeadTwo} style={{ fontWeight: 100 }}></h1>
          <h1 style={{ display: 'none' }}>Vault721</h1>
        </div>
        <div className='vOne-subhead'>
          <h2>Web3. IRL.</h2>
        </div>
        <div className='vOne-about-hero'>
          <p>
            Vault721 delivers a new type of accessibility to the NFT space. With
            unrivaled experiences and careful curation we bring together
            industry elites.
          </p>
        </div>
        <div className='vOne-welcome-signup'>
          <h3>Get Event Updates!</h3>
          <form
            action='https://vault721.us20.list-manage.com/subscribe/post'
            method='POST'
          >
            <input type='hidden' name='u' value='3d36402b48706ce28b9fc8d89' />
            <input type='hidden' name='id' value='253c887209' />
            <div className='vOne-form-inner-cont' id={'email'}>
              <div className={'vOne-contact-input'}>
                <input
                  onChange={(e) => {
                    setStatusText('');
                    setEmailInput(e.target.value);
                    if (emailRegex.test(emailInput)) {
                      setEmailError('');
                      document
                        .querySelector('#email')
                        .classList.remove('error-field');
                    }
                  }}
                  onBlur={() => {
                    if (!validEmail) {
                      setEmailError('Please enter a valid email address.');
                      document
                        .querySelector('#email')
                        .classList.add('error-field');
                    } else {
                      setEmailError('');
                      document
                        .querySelector('#email')
                        .classList.remove('error-field');
                    }
                  }}
                  maxLength={50}
                  value={emailInput}
                  id='email'
                  name='MERGE0'
                  type='text'
                  autoComplete='email'
                  required
                  placeholder={'Email Address'}
                />
                <span ref={emailMsg}>{emailError}</span>
              </div>

              <button
                disabled={!validEmail}
                type='submit'
                className={`vOne-primary-btn ${
                  !validEmail ? 'vOne-inactive' : ''
                }`}
              >
                <p>Subscribe</p>
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className='vOne-welcome-half vOne-welcome-half-right'>
        <div className={'icon-wrapper'}>
          <div className={'icon-cont-1'} ref={iconOne}>
            <img
              src={
                'https://lh3.googleusercontent.com/cEpUaNBsoNFE6MwGid4Ygd_FXsimC8ao22F-npkt8XoHdtnanxc58mo15ydQ3Jj774A4GbYHVu2Apn4blk8S-C-aaqw15H9fhVnzfg=w600'
              }
              alt={'bayc8731'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/ldFWbACOPh7qk9KL_XdefWOLf3J5pyxzTCLtUkuHb79apsc_TkXZynYHPPRjKn2WPzYxrix6fVfwJlxjW70zcfsQfh4kgD094bg_=w600'
              }
              alt={'ganglandskull-345'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/J3z3NPniZneCMjckO_eks_yC9iP4NYXgVj5HCNCLN1a-oOmf7isctcZoIOmtymlImvotcSJFxbULd8OK4DEqqTocyCQnd3oTTc_6wjU=w600'
              }
              alt={'bakc8731'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/I5s_jmIDcuZAHayQUtVwnzYRKS0ADEiXsaxgvaSjxhmJzJKrFx9s_uo0s_b0manEIj6cmxtacpM_e-yMPXih_zbPLoq2T89-P_B9=w600'
              }
              alt={'wow5548'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/c6ittNY7195H7fy2y3i1XpdW7TeKe3bEgdobq5ciwF1_B9GKOYdm65diLmwL94RYayByHZDUwS1FXvjNQ0QAwxEI3u4Bz98BO37zRw=w600'
              }
              alt={'doodle300'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/hjya34TP6lnVtO817ZIhLQK3ekNNrNbAypwrLzyyKoV6d8p8rWa2iXXR4JK8KPfOco5vGAC2mzIwDNeM1klKE_O3Nuo1GGDYtdT9L_E=w600'
              }
              alt={'mayc2463'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/9O9kXE6ZGHHlrOB0spKjQ7gMuN3x_YcyIVccA5ROng54tIw7I2IEk0dNxi7akhcloIzf9C8u_p7U5AuzEEZYHaT5QABsp48aSfLm=w600'
              }
              alt={'cryptomories8824'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/207jlT1CwruksK4i6Z4pFVi62sK4QN4Iu9heJMsQq9eROz0-CtDH-yhy7-WkjYYTK52x0R6OLyZnAwfi7fIxXyH59FlE8gQQOsBahA=w600'
              }
              alt={'b-block1818'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/H39IT0ekDV0ZeDyRs8dRUyqdCnWiHGEmg0PXcP0jAskG5k-wNQVlEEH9Mft6clyn_kfR71G1Ou6FetzhsY0YNG3ggyYw5Jobp3P_jA=w600'
              }
              alt={'bayc9797'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/-C9w98In4QHlV6kNIs3frYSj31pMb4nyoifwCAlILN8q3C5iJiFYHJs0aTJTRRknIxiiu2K_tCRUYRCKkfcJc2PXrg0GP9ln-H0bBg=w600'
              }
              alt={'gangland818'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/b-eoYwF_Efuye3TXmcfvy788ZOujESIH189lfq1X7P4gWaopM3PqvH5SZaz9837-2fYs5TpKt8izYFvESUL2cs9cQR-AfWW60y3x2w=w600'
              }
              alt={'mayc29595'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/gS-OaDkth7OdoCaybkJIBFJ122l2HOUhR73GEnWkTZsi2pr8RiVeu_R6S9xH1XHs6bg_l_vRL5I-Naontwmh3JQ06zyb4suujRKH5g=w600'
              }
              alt={'coolcat8714'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/bfVWO5uGeKWjBo3r7zjmUclja91-IUNjtzJ0FUbOn6Wxgrh_icW1bO5_ET5mhT1t71Hl6p1g6sZCxQBPqNoh8MlMJz7MdF7FD-gBmyA=w600'
              }
              alt={'bakc5565'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/ruI6MSlzLXpsJBUqEwrbBHcCeiDPPtAxovcrhCOyrBv-d_dlstG8biCj9j9y-ynDvOPtHrXW3DCL9NuugJvLkbyUCPYG8bocJHh9vQ=w600'
              }
              alt={'gangland252'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/y4Mm4l3dsePVVDSZGWX_avG9CMiL7szy_dGioyXOq1p__U9NT705S3ZEJc2WtSUuUXmCu56MjpRgc8wrRcsGUetOGVrrEAgt_zfMcA=w600'
              }
              alt={'mayc27462'}
            />
            <img
              src={
                'https://lh3.googleusercontent.com/YnCx270xUoIv54OnpfjeG1iWquLDvnt2dLzLtEwYL369Y6Xw4GlLy_JvaDkWyuzffrvhWgT2Y5YU7_sd3JhYL-yd8A=w600'
              }
              alt={'cryptoskull-3815'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
