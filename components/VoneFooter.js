const date = new Date();

export default function VoneFooter() {
    return (
        <div className='vOne-footer'>
            <div className="vOne-footer-social">
                    {/* <div className="vOne-f-social-icon">
                        <a href={'#'} target={'_blank'} rel={"noreferrer"} >
                            <img src={'../imgs/footer-icons/discord.png'} alt={'discord'} />
                        </a>
                    </div> */}
                    <div className="vOne-f-social-icon">
                        <a href={'https://www.instagram.com/vault.721/'} target={'_blank'} rel={"noreferrer"}>
                            <img src={'../imgs/footer-icons/ig.png'} alt={'ig'} />
                        </a>
                    </div>
                    <div className="vOne-f-social-icon">
                        <a href={'https://twitter.com/vault721'} target={'_blank'} rel={"noreferrer"}>
                            <img src={'../imgs/footer-icons/twitter.png'} alt={'twitter'} />
                        </a>
                    </div>
            </div>
            <div className="vOne-footer-links">
               <div className="vOne-f-links-inner">
                <a href={'/policies'} target={"_blank"} rel={"noreferrer"}>
                    <span>Terms</span>
                </a>
               </div>
               <div className="vOne-f-links-inner">
                <a href={'/policies'} target={"_blank"} rel={"noreferrer"}>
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