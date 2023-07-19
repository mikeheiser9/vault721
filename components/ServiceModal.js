import { useState, useRef, useEffect } from 'react';
import BaseModalComponent from './BaseServiceModal';
import Featured from './Featured';

export default function ServiceModal(props) {

  const renderService = () => {
     switch (props.service) {
        case 1:
            return (
              <div className='newModal'>
                <div className='newModalTitleCont'>
                  <h1>Web3 Development</h1>
                </div>
                <div className='newModalBody'>
                 <div className='newModalLeft'>
                  <div className='newModalLeftText'>
                    <h2>Innovative, dynamic, development solutions</h2>
                    <p>Our team of talented and experienced full-stack Web3 engineers specialize in and are well-versed in Web3 product development on Ethereum, Solana, Avalance and more. Our team will work hand-in-hand your stakeholders to take your idea from concept to reality.</p>
                  </div>
                  <div className='newModalStats'>
                   <div className='newModalStatsRow'>
                    <h3>130+ Engineers</h3>
                    <p>Fully scalable agile development teams</p>
                   </div>
                   <div className='newModalStatsRow'>
                    <h3>5+ years in blockchain</h3>
                    <p>Our experienced team will help you navigate this complex space</p>
                   </div>
                  </div>
                  
                 </div>
                 <div className='newModalRight'>
                  <div className='newModalRightImg'>
                    <div className='newModalRightContent'>
                      <div className='newModalRightImgInner'>
                        <h4>services & proficiencies</h4>
                        <h5>Solidity</h5>
                        <h5>rust</h5>
                        <h5>Smart contracts</h5>
                        <h5>web3.js</h5>
                        <h5>ethers.js</h5>
                        <h5>ERC-20</h5>
                        <h5>ERC-721</h5>
                        <h5>ERC-1155</h5>
                        <h5>Ordinals</h5>
                        <h5>BRC-20</h5>
                        <h5>front-end</h5>
                        <h5>back-end</h5>
                        <h5>full-stack</h5>
                        <h5>consulting</h5>
                      </div>
                    </div>
                  </div>
                 </div>
                </div>
                <div className='newModalWorkCont'>
                  <div className='newModalWorkTitleCont'>
                    <h4>Web3 Work</h4>
                  </div>
                  <div className='newModalWorkContInner'>
                    <div>
                      
                    </div>
                  </div>
                </div>
              </div>
              // <div className='sModalCont'>
                //   <div className='sModalTitle'>
                //    <h1>web3</h1>
                //   </div>
                //   <div className='sModalInnerCont'>
                //    <div className='sModalServiceCont'>
                //     <div className='sModalServiceContTitle'>
                //      <h2>web3 development</h2>
                //     </div>
                //     <div className='sModalServiceContBody'>
                //      <p>Our team of talented and experienced full-stack Web3 engineers specialize in and are well-versed in Web3 product development on Ethereum, Solana, Avalance and more. Our team will work hand-in-hand your stakeholders to take your idea from concept to reality.</p>
                //     </div>
                //     <div className='sModalServiceContSub'>
                //      <h3>Our Services</h3>
                //     </div>
                //     <div className='sModalServiceContList'>
                //      <div className='sModalServList listLeft'>
                //       <ul>
                //         <li>Smart Contract Development</li>
                //         <li>Defi Products</li>
                //         <li>NFT Platforms</li>
                //         <li>NFT Games</li>
                //       </ul>
                //      </div>
                //      <div className='sModalServList listRight'>
                //       <ul>
                //         <li>Staking Pools</li>
                //         <li>Token-gated Platforms</li>
                //         <li>DAOs</li>
                //         <li>and much more</li>
                //       </ul>
                //      </div>
                //     </div>
                //     <div className='sModalServiceContSub'>
                //      <h3>Technologies Used</h3>
                //     </div>
                //     <div className='sModalServiceContList'>
                //      <div className='sModalServList listLeft'>
                //       <ul>
                //         <li>Solidity</li>
                //         <li>RUST</li>
                //         <li>Web3.js</li>
                //         <li>React.js</li>
                //       </ul>
                //      </div>
                //      <div className='sModalServList listRight'>
                //       <ul>
                //         <li>Angular</li>
                //         <li>Node.js</li>
                //         <li>and much more</li>
                //       </ul>
                //      </div>
                //     </div>
                //    </div>
                //   </div>
                // </div>
            );
        case 2: 
        return (
         <div className='sModalCont'>
          <div className='sModalTitle'>
           <h1>Mobile App Development</h1>
          </div>
          <div className='sModalInnerCont'>
           <div className='sModalServiceCont'>
            <div className='sModalServiceContBody'>
             <p>Our team of dedicated mobile app engineers are experienced in creating highly functional hybrid iOS/Android apps. Our development process is agile, collaborative, and transparent. We keep you in the loop every step of the way and bi-weekly sprints and releases let you see your project come to life planned step by planned step.</p>
            </div>
            <div className='sModalServiceContSub'>
             <h3>Our Services</h3>
            </div>
            <div className='sModalServiceContList'>
             <div className='sModalServList listLeft'>
              <ul>
                <li>Custom iOS &amp; Android App Development</li>
                <li>QA &amp; Testing</li>
                <li>Rapid Prototyping</li>
              </ul>
             </div>
             <div className='sModalServList listRight'>
              <ul>
                <li>Agile Project Management</li>
                <li>Maintenance &amp; Ongoing Support</li>
              </ul>
             </div>
            </div>
            <div className='sModalServiceContSub'>
             <h3>Technologies Used</h3>
            </div>
            <div className='sModalServiceContList'>
             <div className='sModalServList listRight'>
              <ul>
                <li>React Native</li>
                <li>Swift</li>
                <li>Objective C</li>
              </ul>
             </div>
             <div className='sModalServList listRight'>
              <ul>
                <li>Kotlin</li>
                <li>and more</li>
              </ul>
             </div>
            </div>
           </div>
          </div>
        </div>
        );
        case 3: 
        return (
          <div className='sModalCont'>
          <div className='sModalTitle'>
           <h1>Full-Stack Development</h1>
          </div>
          <div className='sModalInnerCont'>
           <div className='sModalServiceCont'>
            <div className='sModalServiceContBody'>
             <p>Our team of full-stack engineers create beautiful, responsive solutions using the latest web technologies and web development tools</p>
            </div>
            <div className='sModalServiceContSub'>
             <h3>Our Services</h3>
            </div>
            <div className='sModalServiceContList'>
             <div className='sModalServList listLeft'>
              <ul>
                <li>Front-end Development</li>
                <li>Back-end Development</li>
                <li>Product Development</li>
              </ul>
             </div>
             <div className='sModalServList listRight'>
              <ul>
                <li>E-commerce</li>
                <li>Consulting</li>
                <li>Code QA</li>
              </ul>
             </div>
            </div>
            <div className='sModalServiceContSub'>
             <h3>Technologies Used</h3>
            </div>
            <div className='sModalServiceContList'>
             <div className='sModalServList listLeft'>
              <ul>
                <li>React.js</li>
                <li>Angular</li>
                <li>Next.js</li>
                <li>PHP</li>
                <li>SQL/NoSQL</li>
              </ul>
             </div>
             <div className='sModalServList listRight'>
              <ul>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>MongoDB</li>
                <li>Python</li>
                <li>and much more</li>
              </ul>
             </div>
            </div>
           </div>
          </div>
        </div>
        );
        case 4: 
        return (
          <div className='sModalCont'>
          <div className='sModalTitle'>
           <h1>UI/UX</h1>
          </div>
          <div className='sModalInnerCont'>
           <div className='sModalServiceCont'>
            <div className='sModalServiceContBody'>
             <p>Our design team applies a full range of UI/UX services to help you build a clear, engaging, user-friendly product. 
            <br /><br />
            Our process begins with a discovery phase to analyze the market as well as your company, followed by wireframing and prototyping before delivering the final product. 
            <br /><br />
            Our appealing visual designs create memorable brand experiences that create loyal customers, improve customer acquisition, and boost your conversions.</p>
            </div>
            <div className='sModalServiceContSub'>
             <h3>Technologies Used</h3>
            </div>
            <div className='sModalServiceContList'>
             <div className='sModalServList listLeft'>
              <ul>
                <li>Figma</li>
                <li>Adobe Suite</li>
              </ul>
             </div>
             <div className='sModalServList listLeft'>
             </div>
            </div>
           </div>
          </div>
        </div>
        );
     };

     switch (props.production) {
      case 1:
        return (
          <div className='sModalCont'>
          <div className='sModalTitle'>
           <h1>Event Production</h1>
          </div>
          <div className='sModalInnerCont'>
           <div className='sModalServiceCont'>
            <div className='sModalServiceContBody'>
             <p>We bring Web3 to life by creating immersive experiences that blend virtual and IRL
            <br /><br />
            We take a holistic approach to ensure your brand story and purpose are incorporated throughout the event
            <br /><br />
            We are a full-service agency that assists with every aspect of the event, from securing event locations, partners, &amp; sponsors to producing the event itself</p>
            </div>
           </div>
          </div>
        </div>
        );
      case 2:
        return (
          <div className='peCont'>
           <div className='peContInner'>
            <div className='peContTitle'>
              <h2>Past Events</h2>
            </div>
            <div className='peVidRow'>
             <div className='peVidCol'>
              <div className='peVidCont'>
               <div className='peVidWrap'>
                <iframe src="https://www.youtube.com/embed/hwykDw0OwMY"></iframe>
                </div>
              </div>
              <div className='peVidCap'>
               <h4>Art Basel 2021</h4>
               <h5>ECHT.ART</h5>
              </div>
             </div>
             <div className='peVidCol'>
             <div className='peVidCont'>
              <div className='peVidWrap'>
                <iframe src="https://www.youtube.com/embed/2YwoMBT9Q2c"></iframe>
                </div>
              </div>
              <div className='peVidCap'>
               <h4>Miami Yacht Week</h4>
               <h5>Bored Ape&apos;s Yacht Rock Revue</h5>
              </div>
             </div>
            </div>
            <div className='peVidRow'>
            <div className='peVidCol'>
              <div className='peVidCont'>
              <div className='peVidWrap'>
                <iframe src="https://www.youtube.com/embed/hwykDw0OwMY"></iframe>
                </div>
              </div>
              <div className='peVidCap'>
               <h4>NFT Week</h4>
               <h5>Miami, FL</h5>
              </div>
             </div>
             <div className='peVidCol'>
             <div className='peVidCont'>
              <div className='peVidWrap'>
                <iframe src="https://www.youtube.com/embed/hwykDw0OwMY"></iframe>
              </div>
              </div>
              <div className='peVidCap'>
               <h4>Coachella 2022</h4>
               <h5>Web3 Resort Takeover</h5>
              </div>
             </div>
            </div>
            <Featured />
           </div>
          </div>
        )
     }

    }
  return (
    <>
      <BaseModalComponent
        {...props}
        setOpenModal={props.setOpenServiceModal}
        openModal={props.openServiceModal}
        service={props.service}
        setService={props.setService}
        production={props.production}
        setProduction={props.setProduction}
      >
        {renderService()}
      </BaseModalComponent>
    </>
  );
};
