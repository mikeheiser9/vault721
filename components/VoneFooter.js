const date = new Date();

export default function VoneFooter() {
    return (
        <div className='vOne-footer'>
            <div className="vOne-footer-social">
                <div className="vOne-footer-social-wrap">
                    <div className="vOne-f-social-icon">
                        <a href={''} target={'_blank'}>
                            <img src={''} alt={'discord'} />
                        </a>
                    </div>
                    <div className="vOne-f-social-icon">
                        <a href={''} target={'_blank'}>
                            <img src={''} alt={'discord'} />
                        </a>
                    </div>
                    <div className="vOne-f-social-icon">
                        <a href={''} target={'_blank'}>
                            <img src={''} alt={'discord'} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="vOne-footer-links">
               <div className="vOne-f-links-inner">
                <a href={'#'} target={"_blank"}>
                    <span>Terms</span>
                </a>
               </div>
               <div className="vOne-f-links-inner">
                <a href={'#'} target={"_blank"}>
                    <span>Privacy</span>
                </a>
               </div>
            </div>
            <div className="vOne-footer-rights">
                <span>© {date.getFullYear()} Vault721, LLC. All Rights Reserved</span>
            </div>
                
        </div>
    )
}