import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/dist/DrawSVGPlugin";

export default function VtwoContact() {

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

// const initialFormData = {
//     fullName: '',
//     email: '',
//     phone: '',
//     message: ''
// };

// const [formData, setFormData] = useState(initialFormData);

const [submitStatus, setSubmitStatus] = useState(null);

const [ statusText, setStatusText ] = useState("");

const [ nameInput, setNameInput ] = useState("");
const [ emailInput, setEmailInput ] = useState("");
const [ phoneInput, setPhoneInput ] = useState("");
const [ msgInput, setMsgInput ] = useState("");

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
const textRegex = /^[a-z ,.'-]+$/;

useEffect(()=>{
    setValidName(textRegex.test(nameInput))
    setValidEmail(emailRegex.test(emailInput))
    setValidPhone(phoneRegex.test(phoneInput))
    setValidMsg(textRegex.test(msgInput))
}, [nameInput, emailInput, phoneInput, msgInput])

// const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prevState => ({ ...prevState, [name]: value }));
// };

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
        // setFormData(initialFormData);
        setNameInput('');
        setEmailInput('');
        setPhoneInput('');
        setMsgInput('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

//   useEffect(() => {
//     if (submitStatus === 'success') {
//       alert('Message sent successfully.');
//     } else if (submitStatus === 'error') {
//       alert('Error sending message.');
//     }
//   }, [submitStatus]);

  return (
    <div className="contactContainer">
        <div className="contactInner">
            <div className="contactInnerLeft">
                <h3>Contact us</h3>
            </div>
            <div className="contactInnerRight">
             <form onSubmit={handleSubmit}>
                <div className="inputCont">
                    <input 
                    type="text" 
                    name="fullName" 
                    placeholder="Full Name *" 
                    value={nameInput}
                    onChange={e=>{
                        setNameInput(e.target.value)
                        setStatusText("")
                        if (textRegex.test(nameInput)) {
                            setNameError('')
                        }
                    }}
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
                    value={emailInput}
                    onChange={e=>{
                        setEmailInput(e.target.value)
                        setStatusText("")
                        if (emailRegex.test(emailInput)) {
                            setEmailError('')
                        }
                    }}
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
                    value={phoneInput}
                    onChange={e=>{
                        setPhoneInput(e.target.value)
                        setStatusText("")
                        if (phoneRegex.test(phoneInput)) {
                            setPhoneError('')
                        }
                    }}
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
                        value={msgInput}
                        onChange={e=>{
                        setMsgInput(e.target.value)
                        setStatusText("")
                            if (textRegex.test(msgInput)) {
                                setMsgError('')
                            }
                        }}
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
                    <button type="submit">Submit</button>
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
