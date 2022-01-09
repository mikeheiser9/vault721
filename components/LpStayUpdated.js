import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap'
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function LpStayUpdated() {

  gsap.registerPlugin(ScrollTrigger);

  const [ statusText, setStatusText ] = useState("")

  const [ firstNameInput, setFirstNameInput ] = useState("")
  const [ validFirstName, setValidFirstName ] = useState(false)

  const [ lastNameInput, setLastNameInput ] = useState("")
  const [ validLastName, setValidLastName ] = useState(false)

  const [ emailError, setEmailError ] = useState("")
  const [ firstNameError, setFirstNameError ] = useState("")
  const [ lastNameError, setLastNameError ] = useState("")

  const [ emailInput, setEmailInput ] = useState("")
  const [ validEmail, setValidEmail ] = useState(false)

  const emailMsg = useRef(null)
  const firstNameMsg = useRef(null)
  const lastNameMsg = useRef(null)

  const emailRegex = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
  const nameRegex = /^[a-z ,.'-]+$/;

  useEffect(()=>{
    setValidEmail(emailRegex.test(emailInput))
    setValidFirstName(nameRegex.test(firstNameInput))
    setValidLastName(nameRegex.test(lastNameInput))
  }, [emailInput, firstNameInput, lastNameInput])

  useEffect(() => {
    gsap.fromTo('#polo',
      {opacity: 0}, {opacity: 1,
       scrollTrigger: {
          trigger: '.lp-update-cont',
          start: "top center",
          end: "bottom center",
       }
      }
    );
 }, []);

    return (
        <div className='lp-upcoming-cont lp-update-cont' style={{"marginTop": 80}} id={'polo'}>
            <div className='lp-upcoming-wrap'>
                <div className='lp-upcoming-head'>
                    <h3>Stay <span>Updated</span></h3>
                </div>
                <div className="lp-form-cont">
                 <form action="https://vault721.us20.list-manage.com/subscribe/post" method='POST'>
                    <input type="hidden" name="u" value="3d36402b48706ce28b9fc8d89" />
                    <input type="hidden" name="id" value="253c887209" />
                    <div className={"lp-contact-input"} style={{'marginTop': 60}}>
                    <input 
                        type="text"
                        name="MERGE1"
                        placeholder="First name" 
                        value={firstNameInput}
                        id={'firstName'}
                        onChange={e=>{
                        setFirstNameInput(e.target.value)
                        setStatusText("")
                        if (nameRegex.test(firstNameInput)) {
                            setFirstNameError('')
                            document.querySelector('#firstName').classList.remove('error-field')
                         }
                        }}
                        onBlur={()=>{
                        if (!validFirstName) {
                            setFirstNameError('Enter a valid first name')
                            document.querySelector('#firstName').classList.add('error-field');
                        } else {
                            setFirstNameError('')
                            document.querySelector('#firstName').classList.remove('error-field');
                        }
                        }}
                    />
                    <span ref={firstNameMsg}>{firstNameError}</span>
              </div>
              <div className={"lp-contact-input"}>
              <input
                type="text" 
                placeholder="Last name" 
                value={lastNameInput} 
                id={'lastName'}
                name={'MERGE2'}
                onChange={e=>{
                  setLastNameInput(e.target.value)
                  setStatusText("")
                  if (nameRegex.test(lastNameInput)) {
                    setLastNameError('')
                    document.querySelector('#lastName').classList.remove('error-field')
                  }
                }}
                onBlur={()=>{
                  if (!validLastName) {
                    setLastNameError('Enter a valid last name')
                    document.querySelector('#lastName').classList.add('error-field');
                  } else {
                    setLastNameError('')
                    document.querySelector('#lastName').classList.remove('error-field');
                  }
                }}
              />
              <span ref={lastNameMsg}>{lastNameError}</span>
              </div>

              <div className={'lp-contact-input'}>
                    <input onChange={(e)=>{
                        setStatusText("")
                        setEmailInput(e.target.value)
                        if (emailRegex.test(emailInput)) {
                        setEmailError('')
                        document.querySelector('#email').classList.remove('error-field')
                        }
                        }}
                        onBlur={()=>{
                        if (!validEmail) {
                            setEmailError('Please enter a valid email address.');
                            document.querySelector('#email').classList.add('error-field');
                        } else {
                            setEmailError('')
                            document.querySelector('#email').classList.remove('error-field')
                        }
                        }}
                        maxLength={50} 
                        value={emailInput} 
                        id="email" 
                        name="MERGE0"
                        type="text"
                        autoComplete="email" 
                        required placeholder={"Email Address"}
                        />
                        <span ref={emailMsg}>{emailError}</span>
                    </div>

                    <button disabled={!validEmail || !validFirstName || !validLastName} type="submit" className={`lp-primary-btn ${!validEmail || !validFirstName || !validLastName ? 'lp-inactive' : ''}`}>
                    <p>Submit</p>
                    </button>

                 </form>
                </div>
            </div>
        </div>
    )
}