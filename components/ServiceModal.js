import { useState, useRef, useEffect } from 'react';
import { gsap } from "gsap";
import BaseModalComponent from './BaseServiceModal';
import Featured from './Featured';

export default function ServiceModal(props) {
  const modalScrollArrow = useRef(null);
  const modalScrollArrowMobile = useRef(null);
  const modalScrollArrowFs = useRef(null);
  // const modalScrollArrowUi = useRef(null);




  useEffect(() => {
    gsap.timeline()
    .fromTo (
        modalScrollArrow.current, 1,
        { y: 0 },
        { y: 25,
          repeat: -1,
          repeatDelay: 1
        }
      );
  },[])

  useEffect(() => {
    gsap.timeline()
    .fromTo (
        modalScrollArrowMobile.current, 1,
        { y: 0 },
        { y: 25,
          repeat: -1,
          repeatDelay: 1
        }
      );
  },[])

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
                    <h3>30+ Smart Contract Engineers</h3>
                    <p>Fully scalable agile development teams</p>
                   </div>
                   <div className='newModalStatsRow'>
                    <h3>5+ years in blockchain</h3>
                    <p>Our experienced team will help you navigate this complex space</p>
                   </div>
                  </div>
                 </div>
                 <div className='newModalRight'>
                  <div className='newModalRightImg' id='webThreeBg'>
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
                        <h5>& much more</h5>
                      </div>
                    </div>
                  </div>
                  <div className='newModalScrollSvg'>
                    <svg width="30pt" height="30pt" version="1.1" viewBox="0 0 100 100">
                      <g>
                        <path fill="#fff" d="m50 90c7.4258 0 14.547-2.9492 19.801-8.1992 5.25-5.2539 8.1992-12.375 8.1992-19.801v-24c0-10.004-5.3359-19.246-14-24.25-8.6641-5-19.336-5-28 0-8.6641 5.0039-14 14.246-14 24.25v24c0 7.4258 2.9492 14.547 8.1992 19.801 5.2539 5.25 12.375 8.1992 19.801 8.1992zm-24-52c0-8.5742 4.5742-16.496 12-20.785 7.4258-4.2852 16.574-4.2852 24 0 7.4258 4.2891 12 12.211 12 20.785v24c0 8.5742-4.5742 16.496-12 20.785-7.4258 4.2852-16.574 4.2852-24 0-7.4258-4.2891-12-12.211-12-20.785z"/>
                        <path fill="#fff" ref={modalScrollArrow} d="m48 49h0.17969l0.39844 0.42188c0.37891 0.375 0.88672 0.58984 1.4219 0.58984s1.043-0.21484 1.4219-0.58984l0.39844-0.42188h0.17969v-0.17969l11.422-11.398-2.8398-2.8398-8.582 8.5977v-21.18h-4v21.18l-8.5781-8.6016-2.8398 2.8398 11.418 11.402z"/>
                      </g>
                    </svg>
                  </div>
                 </div>
                </div>
                <div className='newModalWorkCont'>
                  <div className='newModalWorkTitleCont'>
                    <h4>Web3 Work</h4>
                  </div>
                  <div className='newModalWorkContRow'>
                    <div className='newModalWorkLeft'>
                      <div className='newModalWorkLeftWrap' id='auctionBg'>
                        <div className='newModalWorkLeftWrapInner'>
                          <h4>Whitelabel Auction Platform</h4>
                        </div>
                      </div>
                    </div>
                    <div className='newModalWorkRight'>
                      <div className='newModalWorkRightInner'>
                        <div className='newModalWorkRightInnerTop'>
                          <h5>Overview</h5>
                          <p>Vault721's Whitelabel Web3 Auction Platform is a dynamic solution for live digital asset auctions. Our platform enables seamless bidding through web3 integration, allowing users to connect their wallets and place bids on individual pieces. Designed with versatility in mind, our platform caters to various industries, including charity auctions, auction houses, live events, and galleries. Experience the future of digital asset auctions with Vault721.</p>
                        </div>
                        <div className='newModalWorkRightInnerBtm'>
                            <div className='nmwrib-item'>
                              <span>$5,000,000+</span>
                              <p>in verified bids</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>$1,000,000+</span>
                              <p>in accepted bids</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>6</span>
                              <p>unique solutions in production</p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='newModalWorkContRow'>
                    <div className='newModalWorkLeft'>
                      <div className='newModalWorkLeftWrap' id='gemsetBg'>
                        <div className='newModalWorkLeftWrapInner'>
                          <h4>GemSet NFT Ecosystem</h4>
                        </div>
                      </div>
                    </div>
                    <div className='newModalWorkRight'>
                      <div className='newModalWorkRightInner'>
                        <div className='newModalWorkRightInnerTop'>
                          <h5>Overview</h5>
                          <p>A groundbreaking collection by renowned artist Johnathan Schultz. This exclusive NFT collection made waves by selling out instantly upon public release. Gemset NFTs come with unique perks, such as the opportunity for holders to receive physical diamonds and art from Johnathan Schultz. The collection also features a staking platform, allowing users to earn a GemSet ecosystem utility token ($FRVR). This token can be used in the marketplace to redeem physical art and exciting prizes.</p>
                        </div>
                        <div className='newModalWorkRightInnerBtm'>
                            <div className='nmwrib-item'>
                              <span>2,500</span>
                              <p>generative NFTs sold</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>250+ ETH</span>
                              <p>in secondary sales</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>5</span>
                              <p>unique dApps created</p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='newModalWorkContRow'>
                    <div className='newModalWorkLeft'>
                      <div className='newModalWorkLeftWrap' id='ordinalBg'>
                        <div className='newModalWorkLeftWrapInner'>
                          <h4>Ordinal Diamonds & $FRVR BRC-20</h4>
                        </div>
                      </div>
                    </div>
                    <div className='newModalWorkRight'>
                      <div className='newModalWorkRightInner'>
                        <div className='newModalWorkRightInnerTop'>
                          <h5>Overview</h5>
                          <p>Bitcoin Ordinals is another visionary project featuring art from Johnathan Schultz and led by Vault721. This extraordinary collection encompasses four distinct art collections, inscribed on rare satoshis, with many bearing inscriptions below 100k. Adding to the allure, the project introduces the BRC-20 token ($FRVR), bestowing unique benefits upon its holders including access to auctions, giveaways, and more. Ordinal Diamonds highlights the ability of Vault721 to stay on top of industry trends and capitalize on advancements in blockchain technology.</p>
                        </div>
                        <div className='newModalWorkRightInnerBtm'>
                            <div className='nmwrib-item'>
                              <span>600+</span>
                              <p>unique bitcoin ordinals sold</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>4</span>
                              <p>unique art collections</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>620</span>
                              <p>unique ordinal holders</p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='newModalWorkContRow'>
                    <div className='newModalWorkLeft'>
                      <div className='newModalWorkLeftWrap' id='brokeboyzBg'>
                        <div className='newModalWorkLeftWrapInner'>
                          <h4>BrokeBoyz NFT</h4>
                        </div>
                      </div>
                    </div>
                    <div className='newModalWorkRight'>
                      <div className='newModalWorkRightInner'>
                        <div className='newModalWorkRightInnerTop'>
                          <h5>Overview</h5>
                          <p>BrokeBoyz NFT collection originally featured 6,666 unique NFTs which sold out within moments of the opening of the public sale. BrokeBoyz has offered unprecedented features, many of which were groundbreaking in the space including burning original NFTs to unlock new characters. BrokeBoyz also offers an interactive metaverse experience for holders. And the ultimate goal of the project will culminate with an action packed PVP battles with the dedicated fighting game. Vault721 helped the BrokeBoyz team navigate and build out this complex roadmap that continues to push the web3 space forward.</p>
                        </div>
                        <div className='newModalWorkRightInnerBtm'>
                            <div className='nmwrib-item'>
                              <span>6,666</span>
                              <p>generative NFTs sold</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>300+ ETH</span>
                              <p>in secondary sales</p>
                            </div>
                            <div className='nmwrib-item'>
                              <span>1,700+</span>
                              <p>unique NFT holders</p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
        case 2: 
        return (
          <div className='newModal'>
          <div className='newModalTitleCont'>
            <h1>Mobile Development</h1>
          </div>
          <div className='newModalBody'>
           <div className='newModalLeft'>
            <div className='newModalLeftText'>
              <h2>Dynamic cross-platform mobile app solutions</h2>
              <p>Our team of dedicated mobile app engineers are experienced in creating highly functional hybrid iOS/Android apps. Our development process is agile, collaborative, and transparent. We keep you in the loop every step of the way and bi-weekly sprints and releases let you see your project come to life planned step by planned step.</p>
            </div>
            <div className='newModalStats'>
             <div className='newModalStatsRow'>
              <h3>130+ Engineers</h3>
              <p>Fully scalable agile development teams</p>
             </div>
             <div className='newModalStatsRow'>
              <h3>Agile Development Process</h3>
              <p>Stay informed at every step, a see your vision come to life</p>
             </div>
            </div>
           </div>
           <div className='newModalRight'>
            <div className='newModalRightImg' id='mobileDevBg'>
              <div className='newModalRightContent'>
                <div className='newModalRightImgInner'>
                  <h4>services & proficiencies</h4>
                  <h5>React Native</h5>
                  <h5>Kotlin</h5>
                  <h5>Flutter</h5>
                  <h5>Objective-C</h5>
                  <h5>Swift</h5>
                  <h5>Java</h5>
                  <h5>Node.js</h5>
                  <h5>Python</h5>
                  <h5>Ruby</h5>
                  <h5>Go</h5>
                  <h5>MongoDB</h5>
                  <h5>& much more</h5>
                </div>
              </div>
            </div>
            <div className='newModalScrollSvg'>
              <svg width="30pt" height="30pt" version="1.1" viewBox="0 0 100 100">
                <g>
                  <path fill="#fff" d="m50 90c7.4258 0 14.547-2.9492 19.801-8.1992 5.25-5.2539 8.1992-12.375 8.1992-19.801v-24c0-10.004-5.3359-19.246-14-24.25-8.6641-5-19.336-5-28 0-8.6641 5.0039-14 14.246-14 24.25v24c0 7.4258 2.9492 14.547 8.1992 19.801 5.2539 5.25 12.375 8.1992 19.801 8.1992zm-24-52c0-8.5742 4.5742-16.496 12-20.785 7.4258-4.2852 16.574-4.2852 24 0 7.4258 4.2891 12 12.211 12 20.785v24c0 8.5742-4.5742 16.496-12 20.785-7.4258 4.2852-16.574 4.2852-24 0-7.4258-4.2891-12-12.211-12-20.785z"/>
                  <path fill="#fff" ref={modalScrollArrowMobile} d="m48 49h0.17969l0.39844 0.42188c0.37891 0.375 0.88672 0.58984 1.4219 0.58984s1.043-0.21484 1.4219-0.58984l0.39844-0.42188h0.17969v-0.17969l11.422-11.398-2.8398-2.8398-8.582 8.5977v-21.18h-4v21.18l-8.5781-8.6016-2.8398 2.8398 11.418 11.402z"/>
                </g>
              </svg>
            </div>
           </div>
          </div>
          <div className='newModalWorkCont'>
            <div className='newModalWorkTitleCont'>
              <h4>Mobile App Work</h4>
            </div>
            <div className='newModalWorkContRow'>
              <div className='newModalWorkLeft'>
                <div className='newModalWorkLeftWrap' id='meditationMobileBg'>
                  <div className='newModalWorkLeftWrapInner'>
                    <h4>Meditation & Intention Setting Mobile App</h4>
                  </div>
                </div>
              </div>
              <div className='newModalWorkRight'>
                <div className='newModalWorkRightInner'>
                  <div className='newModalWorkRightInnerTop'>
                    <h5>Overview</h5>
                    <p>We built a unique meditation app designed to empower users facing personal traumas and mental health challenges. This application offers custom courses, a mood journal, and intelligent content suggestions based on user interaction. Additionally, our team engineered a robust, scalable backend with a bespoke admin panel. This allows seamless content management, offering owners ease of operation and scalability as they expand their product reach.</p>
                  </div>
                  <div className='newModalWorkRightInnerBtm'>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>app launched to google play and apple app store</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>single code-base built on react native</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>bespoke admin panel for content management</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
        );

        case 3: 
        return (
          <div className='newModal'>
          <div className='newModalTitleCont'>
            <h1>Full-Stack Dev Teams</h1>
          </div>
          <div className='newModalBody'>
           <div className='newModalLeft'>
            <div className='newModalLeftText'>
              <h2>agile developemnt teams that meet your needs</h2>
              <p className='fs-dev-text'>At Vault721, we're committed to propelling businesses into the future. As a trusted software development agency, we strategize, design, develop, and deploy bespoke, results-oriented tech solutions that drive tangible growth. We harmonize your existing stack with emerging technologies, AI, ML, Blockchain, and more. Engage us as your comprehensive outsourced development team, or let our developers enhance the capabilities of your in-house team.</p>
            </div>
            <div className='newModalStats'>
             <div className='newModalStatsRow'>
              <h3>130+ Engineers</h3>
              <p>Fully scalable agile development teams</p>
             </div>
             <div className='newModalStatsRow'>
              <h3>Agile Development Process</h3>
              <p>Stay informed at every step, a see your vision come to life</p>
             </div>
            </div>
           </div>
           <div className='newModalRight'>
            <div className='newModalRightImg' id='fsDevBg'>
              <div className='newModalRightContent'>
                <div className='newModalRightImgInner'>
                  <h4>services & proficiencies</h4>
                  <h5>React</h5>
                  <h5>NextJS</h5>
                  <h5>Gatsby</h5>
                  <h5>Vue.js</h5>
                  <h5>Angular</h5>
                  <h5>Redux</h5>
                  <h5>Tailwind</h5>
                  <h5>Node.js</h5>
                  <h5>Python</h5>
                  <h5>Go</h5>
                  <h5>Laravel</h5>
                  <h5>Firebase</h5>
                  <h5>MongoDB</h5>
                  <h5>SQL</h5>
                  <h5>GraphQL</h5>
                  <h5>PostgreSQL</h5>
                  <h5>Amazon RDS</h5>
                  <h5>& much more</h5>
                </div>
              </div>
            </div>
            <div className='newModalScrollSvg'>
              <svg width="30pt" height="30pt" version="1.1" viewBox="0 0 100 100">
                <g>
                  <path fill="#fff" d="m50 90c7.4258 0 14.547-2.9492 19.801-8.1992 5.25-5.2539 8.1992-12.375 8.1992-19.801v-24c0-10.004-5.3359-19.246-14-24.25-8.6641-5-19.336-5-28 0-8.6641 5.0039-14 14.246-14 24.25v24c0 7.4258 2.9492 14.547 8.1992 19.801 5.2539 5.25 12.375 8.1992 19.801 8.1992zm-24-52c0-8.5742 4.5742-16.496 12-20.785 7.4258-4.2852 16.574-4.2852 24 0 7.4258 4.2891 12 12.211 12 20.785v24c0 8.5742-4.5742 16.496-12 20.785-7.4258 4.2852-16.574 4.2852-24 0-7.4258-4.2891-12-12.211-12-20.785z"/>
                  <path fill="#fff" ref={modalScrollArrowFs} d="m48 49h0.17969l0.39844 0.42188c0.37891 0.375 0.88672 0.58984 1.4219 0.58984s1.043-0.21484 1.4219-0.58984l0.39844-0.42188h0.17969v-0.17969l11.422-11.398-2.8398-2.8398-8.582 8.5977v-21.18h-4v21.18l-8.5781-8.6016-2.8398 2.8398 11.418 11.402z"/>
                </g>
              </svg>
            </div>
           </div>
          </div>
          <div className='newModalWorkCont'>
            <div className='newModalWorkTitleCont'>
              <h4>full-stack dev Work</h4>
            </div>

            <div className='newModalWorkContRow'>
              <div className='newModalWorkLeft'>
                <div className='newModalWorkLeftWrap' id='edurxBg'>
                  <div className='newModalWorkLeftWrapInner'>
                    <h4>Medical Professional CE Management App & Forum</h4>
                  </div>
                </div>
              </div>
              <div className='newModalWorkRight'>
                <div className='newModalWorkRightInner'>
                  <div className='newModalWorkRightInnerTop'>
                    <h5>Overview</h5>
                    <p>Vault721 proudly developed a multifaceted application tailored for medical professionals. This comprehensive platform serves as a central repository for aggregating continued education certificates and licenses. Built with precision, the app provides timely notifications on renewal deadlines and CE requirements as dictated by various licensing bodies. Beyond these core functionalities, we incorporated features to connect professionals to the latest research in their specialized fields. An integrated robust forum also fosters peer-to-peer interactions, facilitating discussions and knowledge exchange.</p>
                  </div>
                  <div className='newModalWorkRightInnerBtm'>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Currently in Alpha testing</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Robust Professional Forum w/ optimized data storage</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Helped client from concept to product actualization</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='newModalWorkContRow'>
              <div className='newModalWorkLeft'>
                <div className='newModalWorkLeftWrap' id='cForAllBg'>
                  <div className='newModalWorkLeftWrapInner'>
                    <h4>Californian's For All Volunteer Platform</h4>
                  </div>
                </div>
              </div>
              <div className='newModalWorkRight'>
                <div className='newModalWorkRightInner'>
                  <div className='newModalWorkRightInnerTop'>
                    <h5>Overview</h5>
                    <p>Vault721, in collaboration with the Governor's office, designed and developed a full-stack application for the State of California, connecting citizens to state run volunteer roles. Adhering to the specific limitations of the government website and regulations, we ensured a seamless and user-friendly experience while fulfilling all stipulated requirements. During the COVID-19 pandemic, this platform became indispensable, channeling community efforts and promoting civic participation.</p>
                  </div>
                  <div className='newModalWorkRightInnerBtm'>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>GraphQL queries for enhanced efficiency</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Advanced filtered querying</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Team worked within existing enterprise infrastructure</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='newModalWorkContRow'>
              <div className='newModalWorkLeft'>
                <div className='newModalWorkLeftWrap' id='edurxBg'>
                  <div className='newModalWorkLeftWrapInner'>
                    <h4>Medical Professional CE Management App & Forum</h4>
                  </div>
                </div>
              </div>
              <div className='newModalWorkRight'>
                <div className='newModalWorkRightInner'>
                  <div className='newModalWorkRightInnerTop'>
                    <h5>Overview</h5>
                    <p>Vault721 proudly developed a multifaceted application tailored for medical professionals. This comprehensive platform serves as a central repository for aggregating continued education certificates and licenses. Built with precision, the app provides timely notifications on renewal deadlines and CE requirements as dictated by various licensing bodies. Beyond these core functionalities, we incorporated features to connect professionals to the latest research in their specialized fields. An integrated robust forum also fosters peer-to-peer interactions, facilitating discussions and knowledge exchange.</p>
                  </div>
                  <div className='newModalWorkRightInnerBtm'>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Currently in Alpha testing</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Robust Professional Forum w/ optimized data storage</span>
                      </div>
                      <div className='nmwrib-item mobile-dev-point'>
                        <span>Helped client from concept to product actualization</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        );
        case 4: 
        return (
          <div className='newModal'>
          <div className='newModalTitleCont'>
            <h1>UI/UX Design</h1>
          </div>
          <div className='newModalBody'>
           <div className='newModalLeft'>
            <div className='newModalLeftText'>
              <h2>agile developemnt teams that meet your needs</h2>
              <p className='fs-dev-text'>At Vault721, our approach to UI/UX design hinges on the fusion of collaboration, aesthetics, and results-driven solutions. Our philosophy revolves around an intimate co-design process, ensuring our clients are integral contributors in shaping their vision, while we prioritize the end user's experience and the overarching objectives of the product. We aim to elevate each project beyond mere visuals. We pride ourselves on being a turnkey solution provider, transforming your ideas from mere concepts to tangible, impactful products.</p>
            </div>
            <div className='newModalStats'>
             <div className='newModalStatsRow'>
              <h3>In-house Design Team</h3>
              <p>We'll take your idea from vision, to wireframming, to functional protypes</p>
             </div>
             <div className='newModalStatsRow'>
              <h3>Agile Design Process</h3>
              <p>Stay informed at every step, a see your vision come to life</p>
             </div>
            </div>
           </div>
           <div className='newModalRight'>
            <div className='newModalRightImg' id='uiBg'>
              <div className='newModalRightContent'>
                <div className='newModalRightImgInner'>
                  <h4>services & proficiencies</h4>
                  <h5>React</h5>
                  <h5>NextJS</h5>
                  <h5>Gatsby</h5>
                  <h5>Vue.js</h5>
                  <h5>Angular</h5>
                  <h5>Redux</h5>
                  <h5>Tailwind</h5>
                  <h5>Node.js</h5>
                  <h5>Python</h5>
                  <h5>Go</h5>
                  <h5>Laravel</h5>
                  <h5>Firebase</h5>
                  <h5>MongoDB</h5>
                  <h5>SQL</h5>
                  <h5>GraphQL</h5>
                  <h5>PostgreSQL</h5>
                  <h5>Amazon RDS</h5>
                  <h5>& much more</h5>
                </div>
              </div>
            </div>
            <div className='newModalScrollSvg'>
              <svg width="30pt" height="30pt" version="1.1" viewBox="0 0 100 100">
                <g>
                  <path fill="#fff" d="m50 90c7.4258 0 14.547-2.9492 19.801-8.1992 5.25-5.2539 8.1992-12.375 8.1992-19.801v-24c0-10.004-5.3359-19.246-14-24.25-8.6641-5-19.336-5-28 0-8.6641 5.0039-14 14.246-14 24.25v24c0 7.4258 2.9492 14.547 8.1992 19.801 5.2539 5.25 12.375 8.1992 19.801 8.1992zm-24-52c0-8.5742 4.5742-16.496 12-20.785 7.4258-4.2852 16.574-4.2852 24 0 7.4258 4.2891 12 12.211 12 20.785v24c0 8.5742-4.5742 16.496-12 20.785-7.4258 4.2852-16.574 4.2852-24 0-7.4258-4.2891-12-12.211-12-20.785z"/>
                  <path fill="#fff" ref={modalScrollArrowFs} d="m48 49h0.17969l0.39844 0.42188c0.37891 0.375 0.88672 0.58984 1.4219 0.58984s1.043-0.21484 1.4219-0.58984l0.39844-0.42188h0.17969v-0.17969l11.422-11.398-2.8398-2.8398-8.582 8.5977v-21.18h-4v21.18l-8.5781-8.6016-2.8398 2.8398 11.418 11.402z"/>
                </g>
              </svg>
            </div>
           </div>
          </div>
         </div>
        );
     };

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
