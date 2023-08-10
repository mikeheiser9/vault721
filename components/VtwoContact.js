import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/dist/DrawSVGPlugin";

export default function VtwoContact() {

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const [submitStatus, setSubmitStatus] = useState(null);

const [ statusText, setStatusText ] = useState("");

const [ validName, setValidName ] = useState(false);
const [ validEmail, setValidEmail ] = useState(false);
const [ validPhone, setValidPhone ] = useState(false);
const [ validMsg, setValidMsg ] = useState(false);

const [ nameError, setNameError ] = useState("");
const [ emailError, setEmailError ] = useState("");
const [ phoneError, setPhoneError ] = useState("");
const [ msgError, setMsgError ] = useState("");

const nameMsg = useRef(null);
const emailMsg = useRef(null);
const phoneMsg = useRef(null);
const msgMsg = useRef(null);

const emailRegex = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
const phoneRegex = /^(?:\+?\d{1,3}?[-.\s]?)?\(?(?:\d{1,3}?)?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,4}$/;
const textRegex = /^.+$/;

const scrollTextLabsContact = useRef(null);

useLayoutEffect(() => {
    let scrollTextAniLabsContact = scrollTextLabsContact.current.cloneNode(true);
    scrollTextLabsContact.current.parentNode.append(scrollTextAniLabsContact);

    let d = scrollTextLabsContact.current.clientWidth;
    scrollTextLabsContact.current.style.width = d;
    let r = 150;
    let adjustJank = 5;
    let t = d / r;

    gsap.to(scrollTextLabsContact.current.parentNode, t, {
      x: '-' + (d + adjustJank),
      ease: Linear.easeNone,
      repeat: -1,
    });
}, [scrollTextLabsContact]);


const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: ""
});

const initialFormData = {
    fullName: '',
    email: '',
    phone: '',
    message: ''
};

useEffect(()=>{
    setValidName(textRegex.test(formData.fullName))
    setValidEmail(emailRegex.test(formData.email))
    setValidPhone(phoneRegex.test(formData.phone))
    setValidMsg(textRegex.test(formData.message))
}, [formData.fullName, formData.email, formData.phone, formData.message])

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
};

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.status === 200) {
        setSubmitStatus('success');
        setFormData(initialFormData);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="contactContainer">

    <div className="vTwoScrollText" id="contactScroll">
        <div className="vTwoScrollTextCont" ref={scrollTextLabsContact}>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
          </div>
        </div>
      </div>

        <div className="contactInner">
            <div className="contactInnerLeft">
            <div className="innerLeftTop">
                <div>
                 <h3>Contact us</h3>
                </div>
                <div className="location-cont">
                 <h5>Locations</h5>
                 <div className="locationInner">
                    <svg width="100pt" height="100pt" version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="m50 23.551c-8 0-14.484 5.7227-14.484 15.113 0 3.3828 2.0312 8.5312 3.2266 11.336l11.258 26.449 11.258-26.449c1.1953-2.8047 3.2266-7.9531 3.2266-11.336 0-9.3906-6.4844-15.113-14.484-15.113zm0 8.1875c3.4766 0 6.2969 2.8203 6.2969 6.2969 0 3.4766-2.8203 6.2969-6.2969 6.2969s-6.2969-2.8203-6.2969-6.2969c0-3.4766 2.8203-6.2969 6.2969-6.2969z"/>
                    </svg>
                    <h6>Miami Beach, Florida</h6>
                 </div>
                 <div className="locationInner">
                    <svg width="100pt" height="100pt" version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="m50 23.551c-8 0-14.484 5.7227-14.484 15.113 0 3.3828 2.0312 8.5312 3.2266 11.336l11.258 26.449 11.258-26.449c1.1953-2.8047 3.2266-7.9531 3.2266-11.336 0-9.3906-6.4844-15.113-14.484-15.113zm0 8.1875c3.4766 0 6.2969 2.8203 6.2969 6.2969 0 3.4766-2.8203 6.2969-6.2969 6.2969s-6.2969-2.8203-6.2969-6.2969c0-3.4766 2.8203-6.2969 6.2969-6.2969z"/>
                    </svg>
                    <h6>Tel Aviv, Israel</h6>
                 </div>
                </div>
            </div>
            <div className="innerLeftBtm">
                <svg id="Layer_1" x="0px" y="0px" viewBox="0 0 1910 1918">
                    <g id="Page-1">
                    <g id="Vector" transform="translate(0.000217, 0.000000)">
                    <g id="Path">
			        <path className="st1" d="M152.8,438.2c-23.4,36.1-44.3,73.8-62.6,112.7c-18.6,39.6-34.5,80.5-47.5,122.3
				C28.7,718,18.2,763.9,11.2,810.3C3.9,856.9,0.2,904,0,951.1v7.9c0,56.8,4.9,113.5,14.8,169.4C34.5,1240,74,1347.2,131.4,1444.8
				c28.6,49,61.6,95.2,98.5,138.2l13.4,15.7L8.1,1812.2l50.8,51l464.1-421.5l4.5,3.9l15,12.4c28.8,24,59.6,45.4,92,64
				c32.5,18.6,66.4,34.3,101.6,47.1h-0.8c35,12.7,71,22.2,107.7,28.5c36.7,6.4,73.9,9.6,111.2,9.6c0.2,0,0.3,0,0.5,0
				c26.5,0,53.1-1.6,79.4-4.7c26.1-3.2,52.1-8.1,77.6-14.5c21.3-5.3,42.3-11.7,63-19.2c20.3-7.1,38.6-15.1,57.1-23.8l-66.8-67.9
				c-15,6.1-30.3,11.6-46.1,16.5c-15.8,4.9-32.5,9.4-49.1,12.8c-16.7,3.5-37.8,6.9-57.1,9c-19.3,2-38.6,2.8-57.9,2.8h-22.3v-2.2
				c-26.6-1.2-53.2-4.2-79.4-9c-27.6-4.7-54.7-11.5-81.3-20.4c-29.2-10.2-57.5-22.7-84.7-37.5c-27.1-14.8-52.9-31.9-77.2-51.2
				l-18.5-14.7l-4.1-4.3l207.6-200.3c-14.8-10.6-28.4-22.8-40.6-36.3c-13.1-14.5-24.7-30.4-34.5-47.3
				c-11.9-20.5-21.1-42.5-27.2-65.4c-6-23-9.1-46.6-9.1-70.3c-0.1-32.1,5.7-64,16.9-94.2c16.4-44.3,44.1-83.6,80.3-113.9
				c36.2-30.3,79.6-50.6,126.1-58.9l88-86.8l-20.3-1.6c-6.7,0-13.8,0-20.3,0c-93.9,0.1-183.9,37.5-250.3,104
				c-66.4,66.6-103.8,156.8-104,251c-0.1,17.8,1.2,35.6,3.9,53.2c2.7,17.5,6.6,34.8,11.8,51.8c5.4,17,12.2,33.4,20.3,49.3
				c7.2,15.8,15.5,30.9,25,45.4l10.4,15.5c-121.9,120.4-243.8,240.1-364.4,360.1l-15.6-18.5C186.6,1391.3,119.5,1239.8,97,1078.7
				c-22.5-161.1,0.7-325.3,66.9-473.8c15.4-34.6,33-68.1,52.8-100.3L152.8,438.2L152.8,438.2z"  />
		</g>
		<g id="Path_00000052797106286749177600000006925501567649151395_">
			<path className="st2" d="M954.7,867.8c-11.7,0-23.3,2.2-34.3,6.7c-10.9,4.9-20.9,11.8-29.2,20.4c-8.6,8.3-15.5,18.2-20.3,29.1
				c-4.6,10.9-6.9,22.6-6.9,34.4c0,11.8,2.3,23.5,6.9,34.4c4.5,10.9,11.1,20.9,19.4,29.2c8.3,8.4,18.2,15,29.1,19.5
				c4.5,1.9,9.1,3.4,13.8,4.5l6.7,1.2c4.1,0.7,8.3,1,12.5,1c0.4,0,0.9,0,1.3,0c0.1,0,0.3,0,0.4,0c11.6,0,23.1-2.3,33.9-6.7
				c10.9-4.5,20.8-11.1,29.1-19.4c8.5-8.4,15.4-18.4,20.3-29.4c4.4-10.9,6.7-22.6,6.7-34.4c0-4.6-0.4-9.1-1-13.7v-1.2l0.8,0.8
				c-1.1-7-2.9-13.8-5.5-20.4c-4.8-11-11.7-20.9-20.3-29.1c-8.2-8.7-18.1-15.6-29-20.4C978,870,966.4,867.8,954.7,867.8L954.7,867.8
				z" />
		</g>
		<g id="Path_00000173882038196442673630000005983299081971469997_">
			<path className="st1" d="M1805.8,59.5l-421.9,413.3l-15.4-12.8c-28.8-24-59.5-45.5-92-64.2c-32.5-18.5-66.4-34.3-101.6-47.1
				c-70.1-25.2-143.9-38.1-218.4-38.1c-0.3,0-0.7,0-1,0c-0.2,0-0.4,0-0.6,0c-26.3,0-52.7,1.6-78.8,4.9c-26.1,3.1-52.1,7.8-77.6,14.3
				c-21.3,5.3-42.3,11.7-63,19.2c-19.4,7-38.5,15.1-57.1,24l66.8,67.7c15-6.1,30.1-11.6,46.1-16.5c16-4.9,32.5-9.2,49.2-12.6
				c18.9-4.1,38-7.1,57.3-9c17.4-1.6,34.7-2.4,52.1-2.4c95,0,188.9,23.7,272.9,69.4c27,15,52.9,32.1,77.2,51.2l20.3,15.7
				l-204.9,203.8c14.7,10.9,28.3,23.2,40.6,36.7c28.8,32.2,49.6,70.8,60.9,112.5c6,22.9,9.1,46.6,9.1,70.3
				c0,64.9-23.2,127.7-65.4,176.9c-20.4,23.6-44.5,43.6-71.5,59.1c-26.7,15.2-55.9,25.7-86.1,31l-88,86.8c6.9,1.6,14.2,1.6,20.3,1.6
				c6.1,0,13,0,20.3,0c0.3,0,0.6,0,0.8,0c46.3,0,92.3-9.1,135.1-26.9c43.1-17.9,82.3-44.1,115.2-77.2c33-33.1,59.1-72.4,76.9-115.6
				c17.8-43.2,26.9-89.6,26.8-136.4c-0.3-17.9-1.9-35.7-4.9-53.4c-2.6-17.5-6.5-34.8-11.8-51.8c-5.1-16.9-11.6-33.4-19.3-49.3
				c-7.7-16.1-16.6-31.5-26.6-46.3l-10.4-15.3c121.1-120.4,242.5-240.4,364.4-360.1l15.4,18.8c32.5,38.6,61.4,80.1,86.5,123.9
				c25.1,43.7,46.5,89.6,63.8,137c34.4,95,51.9,195.3,51.8,296.3c0,41.5-2.9,82.9-8.7,123.9c-5.9,40.8-14.7,81.2-26.2,120.8
				c-21.7,73.4-52.8,143.6-92.6,208.9l65.4,66.2c23.2-36.1,44-73.6,62.2-112.5c38.7-82.5,65.4-170.1,79.2-260.2
				c7.2-46.7,11-93.8,11.2-141v-6.5c0-56.8-4.9-113.5-14.8-169.4c-29.7-168.1-104-325.1-215.1-454.5l-13.4-15.7l200.1-198.3
				l-40.6-40.8L1805.8,59.5L1805.8,59.5z"  />
		</g>
		<g id="Path_00000045580955842213650910000006195763837480858778_">
			<path className="st2" d="M1539.1,681.1l-69.1,68.3c6.1,14.9,11.6,30.2,16.2,45.9c30.2,94.1,34.4,194.7,12,291
				c-18.6,80-54.5,154.9-105.2,219.3c-23.6,29.8-50.2,57.1-79.2,81.5l218.2,220.7l-18.5,15.7c-155.3,131.6-352,203.8-555.3,203.8
				c-0.6,0-1.2,0-1.9,0c-41.5,0-83-3-124.1-9c-79.6-11.6-157.2-34.2-230.5-67.3c-35-15.7-69-33.7-101.6-54l-66.2,65.6
				c113.8,74.8,242.4,124.1,377,144.5c47.9,7.2,96.3,10.8,144.6,10.8c56.7,0,113.4-5,169.5-14.9c111.6-20,218.7-59.9,316.3-117.8
				c48.9-29,95.1-62.3,138.1-99.4l15.6-13.4l206.2,211.1l35.1-40.8l30.5-30.6l-426.2-424.7l12.8-15.5
				c47.6-57.7,84.8-123.2,110.1-193.6c12.3-34.1,21.6-69.2,27.8-105c6.4-35.9,9.7-72.3,10-108.8v-5.5c0-26.6-1.6-53.2-4.7-79.7
				c-3.2-26.2-8-52.2-14.4-77.9c-5.3-21.5-11.7-42.6-19.3-63.4C1555.9,718.7,1548,699.7,1539.1,681.1L1539.1,681.1z" />
		</g>
		<g id="Path_00000120517938552565122590000014820249683209731769_">
			<path className="st2" d="M955.4,0C842,0,729.1,20,622,59.5c-53,19.8-104.2,44.3-153,73.2c-48.9,29-95.1,62.3-138.1,99.5l-15.6,13.7
				L119.8,49.3L89.4,79.9l-30.5,30.6l409.7,420.2l-12.8,15.5c-70.7,85.7-118.2,188.1-137.9,297.6c-6.2,35.5-9.5,71.4-10,107.4v7.9
				c0,26.6,1.6,53.2,4.7,79.7c3.2,26.2,8,52.2,14.4,77.9c5.3,21.4,11.6,42.5,19.1,63.2c7.1,19.6,15,38.7,24,57.5l69.1-68.3
				c-6.1-14.9-11.4-29.8-16.2-45.8s-9.3-33.6-12.6-49.3c-3.2-15.7-6.3-32.8-7.9-47.5c-1.6-14.7-3.5-29.8-3.5-44.8h-2.4v-22.4
				c-0.2-85.6,19.2-170.2,56.9-247c34.4-69.6,82.8-131.2,142.2-181L378.8,310.8l18.5-15.5c38.6-32.7,80-61.9,123.7-87.4
				c101.7-59.3,214.3-97.2,331.1-111.2c34.1-4.1,68.3-6.1,102.4-6.1c82.9,0,165.6,12,245.5,35.8c73.9,21.9,144.6,53.7,210,94.6
				l66.2-65.4c-113.8-74.9-242.4-124.3-377-144.7C1051.5,3.6,1003.4,0,955.4,0L955.4,0z"/>
		</g>
	</g>
</g>
</svg>
                </div>

            </div>
            <div className="contactInnerRight">
             <form onSubmit={handleSubmit}>
                <div className="inputCont">
                    <input 
                    type="text" 
                    name="fullName" 
                    placeholder="Full Name *" 
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={()=>{
                        if (!validName) {
                            setNameError('This field is required. Enter a valid name')
                        } else {
                            setNameError('')
                        }
                    }}
                    />
                    <p ref={nameMsg}>{nameError}</p>
                </div>
                <div className="inputCont">
                    <input 
                    type="email" 
                    name="email" 
                    placeholder="Email *" 
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={()=>{
                        if (!validEmail) {
                            setEmailError('Please enter a valid email')
                        } else {
                            setEmailError('')
                        }
                    }}
                    />
                    <p ref={emailMsg}>{emailError}</p>
                </div>
                <div className="inputCont">
                    <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Phone Number *" 
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={()=>{
                        if (!validPhone) {
                            setPhoneError('Please enter a valid phone number')
                        } else {
                            setPhoneError('')
                        }
                    }}
                    />
                    <p ref={phoneMsg}>{phoneError}</p>
                </div>
                <div className="inputCont">
                    <textarea 
                        name="message" 
                        placeholder="How can we help you? *" 
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={()=>{
                            if (!validMsg) {
                                setMsgError('This field is required')
                            } else {
                                setMsgError('')
                            }
                        }}
                    />
                    <p ref={msgMsg}>{msgError}</p>
                </div>
                <div className="formButtonCont">
                    <button disabled={!validEmail || !validName || !validPhone || !validMsg} className={`contactBtnActive ${!validEmail || !validName || !validPhone || !validMsg ? 'contactBtnInactive' : ''}`}type="submit">Submit</button>
                    <span>
                        {submitStatus === 'success' && 'Message sent successfully. We will be in touch!'}
                        {submitStatus === 'error' && 'Oops... Error something went wrong. Please try again.'}
                    </span>
                </div>
             </form>
            </div>
        </div>
    </div>
  );
}
