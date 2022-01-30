import { useState } from "react"
import Link from "next/link"


export default function Policies() {

    const [ terms, setTerms ] = useState(true)
    const [ privacy, setPrivacy ] = useState(false)

    return (
        <div className="policies-cont">
                <div className="policies-home">
                    <Link href={'/'}>
                        <a>
                        <h1>VAULT</h1><h1 style={{fontWeight:100}}>721</h1>
                        </a>
                    </Link>
                </div>
                <div className="policies-top">
                    <button className="vOne-primary-btn" onClick={()=>setTerms(true) && setPrivacy(false)}><p>Terms of Use</p></button>
                    <button className="vOne-primary-btn" onClick={()=>setPrivacy && setTerms(false)}><p>Privacy Policy</p></button>
                </div>
                <div className="policies-body">
                    {
                        terms ? 
                        <div>
                            Terms
                        </div>
                        : 
                        <p>
                            Privacy
                        </p>
                    } 
            </div>
        </div>
    )
}