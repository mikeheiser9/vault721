import { useState } from "react";
import Link from "next/link";

export default function Policies() {
  const [terms, setTerms] = useState(true);
  const [privacy, setPrivacy] = useState(false);

  return (
    <div className="policies-cont">
      <div className="policies-home">
        <Link href={"/"}>
          <a>
            <h1>VAULT</h1>
            <h1 style={{ fontWeight: 100 }}>721</h1>
          </a>
        </Link>
      </div>
      <div className="policies-top">
        <button
          className="vOne-primary-btn"
          onClick={() => setTerms(true) && setPrivacy(false)}
        >
          <p>Terms of Use</p>
        </button>
        <button
          className="vOne-primary-btn"
          onClick={() => setPrivacy && setTerms(false)}
        >
          <p>Privacy Policy</p>
        </button>
      </div>
      <div className="policies-body">
        {
        terms ? (
          <div>
            <h1>Terms of Service</h1>
            <p>
              This Privacy Policy describes how Vault 721 (the &apos;Site&apos; or &apos;we&apos;)
              collects, uses, and discloses your Personal Information when you
              visit or make a purchase from the Site.
            </p>
            <h2>Collecting Personal Information</h2>
            <p>
              When you visit the Site, we collect certain information about your
              device, your interaction with the Site, and information necessary
              to process your purchases. We may also collect additional
              information if you contact us for customer support. In this
              Privacy Policy, we refer to any information that can uniquely
              identify an individual (including the information below) as
              &apos;Personal Information&apos;. See the list below for more information
              about what Personal Information we collect and why.
            </p>
            <p>Device information</p>
            <ul>
              <li>
                <strong>Examples of Personal Information collected:</strong>{" "}
                version of web browser, IP address, time zone, cookie
                information, what sites or products you view, search terms, and
                how you interact with the Site.
              </li>
              <li>
                <strong>Purpose of collection:</strong> to load the Site
                accurately for you, and to perform analytics on Site usage to
                optimize our Site.
              </li>
              <li>
                <strong>Source of collection:</strong> Collected automatically
                when you access our Site using cookies, log files, web beacons,
                tags, or pixels.
              </li>
            </ul>
            <ul>
              <li>
                <strong>Examples of Personal Information collected:</strong>{" "}
                name, billing address, shipping address, payment information
                (including credit card numbers, email address, and phone number.
              </li>
              <li>
                <strong>Purpose of collection:</strong> to provide products or
                services to you to fulfill our contract, to process your payment
                information, and provide you with invoices and/or order
                confirmations, communicate with you, screen our orders for
                potential risk or fraud, and when in line with the preferences
                you have shared with us, provide you with information or
                advertising relating to our products or services.
              </li>
              <li>
                <strong>Source of collection:</strong> collected from you.
              </li>
              <li>
                <strong>Disclosure for a business purpose:</strong> shared with
                our processor, and partners.
              </li>
            </ul>
            <p>Customer support information</p>
            <p>Other information we collect about you:</p>
            <p>
              <strong>Login Information: </strong>We log technical information
              about your use of the Services, including the type of browser and
              version you use, the wallet identifier, the last access time of
              your wallet, the Internet Protocol (IP) address used to create the
              wallet and the most recent IP address used to access the wallet.
            </p>
            <p>
              <strong>Device Information:</strong> We collect information about
              the device you use to access your account, including the hardware
              model, operating system and version, and unique device
              identifiers, but this information is anonymised and not tied to
              any particular person.
            </p>
            <p>
              <strong>Transaction Information:</strong> In connection with our
              Services (as such term is defined in our User Agreement), we may
              collect and maintain information relating to transactions for the
              purpose of facilitating transactions between bidders and
              auctioneers (including connecting wallet information and storing
              addresses.
            </p>
            <p>
              <strong>Wallet Address</strong>
              <strong>:</strong> We collect and store your wallet address in
              order to facilitate transactions on our platform and provide
              member benefits.
            </p>
            <h3>Minors</h3>
            <p>
              The Site is not intended for individuals under the age of 18. We
              do not intentionally collect Personal Information from children.
              If you are the parent or guardian and believe your child has
              provided us with Personal Information, please contact us at the
              address below to request deletion.
            </p>
            <h2>Sharing Personal Information</h2>
            <p>
              We share your Personal Information with service providers to help
              us provide our services and fulfill our contracts with you, as
              described above. For example:
            </p>
            <ul>
              <li>
                We may share your Personal Information to comply with applicable
                laws and regulations, to respond to a subpoena, search warrant
                or other lawful request for information we receive, or to
                otherwise protect our rights.
              </li>
            </ul>
            <h3>Behavioral Advertising</h3>
            <p>
              As described above, we use your Personal Information to provide
              you with targeted advertisements or marketing communications we
              believe may be of interest to you. For example:
            </p>
            <ul>
              <li>
                We use Google Analytics to help us understand how our customers
                use the Site. You can read more about how Google uses your
                Personal Information here:{" "}
                <u>
                  <a
                    href="https://policies.google.com/privacy?hl=en"
                    rel="nofollow"
                  >
                    https://policies.google.com/privacy?hl=en
                  </a>
                </u>
                .You can also opt-out of Google Analytics here:{" "}
                <u>
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    rel="nofollow"
                  >
                    https://tools.google.com/dlpage/gaoptout
                  </a>
                </u>
                .
              </li>
              <li>
                We share information about your use of the Site, your purchases,
                and your interaction with our ads on other websites with our
                advertising partners. We collect and share some of this
                information directly with our advertising partners, and in some
                cases through the use of cookies or other similar technologies
                (which you may consent to, depending on your location).
              </li>
            </ul>
            <p>
              For more information about how targeted advertising works, you can
              visit the Network Advertising Initiative&apos;s (&apos;NAI&apos;) educational
              page at{" "}
              <u>
                <a
                  href="http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work"
                  rel="nofollow"
                >
                  http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work
                </a>
              </u>
              .
            </p>
            <p>You can opt out of targeted advertising by:</p>
            <ul>
              <li>
                <i>FACEBOOK - </i>
                <u>
                  <a
                    href="https://www.facebook.com/settings/?tab=ads"
                    rel="nofollow"
                  >
                    https://www.facebook.com/settings/?tab=ads
                  </a>
                </u>
              </li>
              <li>
                <i>GOOGLE - </i>
                <u>
                  <a
                    href="https://www.google.com/settings/ads/anonymous"
                    rel="nofollow"
                  >
                    https://www.google.com/settings/ads/anonymous
                  </a>
                </u>
              </li>
              <li>
                <i>BING - </i>
                <u>
                  <a
                    href="https://advertise.bingads.microsoft.com/en-us/resources/policies/personalized-ads"
                    rel="nofollow"
                  >
                    https://advertise.bingads.microsoft.com/en-us/resources/policies/personalized-ads
                  </a>
                </u>
                <i>]</i>
              </li>
            </ul>
            <p>
              Additionally, you can opt out of some of these services by
              visiting the Digital Advertising Alliance&apos;s opt-out portal at:{" "}
              <u>
                <a href="http://optout.aboutads.info/" rel="nofollow">
                  http://optout.aboutads.info/
                </a>
              </u>
              .
            </p>
            <h2>Using Personal Information</h2>
            <p>
              We use your personal Information to provide our services to you,
              which includes: offering products for sale, processing payments,
              shipping and fulfillment of your order, and keeping you up to date
              on new products, services, and offers.
            </p>
            <h3>Lawful basis</h3>
            <p>
              Pursuant to the General Data Protection Regulation (&apos;GDPR&apos;), if
              you are a resident of the European Economic Area (&apos;EEA&apos;), we
              process your personal information under the following lawful
              bases:
            </p>
            <ul>
              <li>Your consent;</li>
              <li>The performance of the contract between you and the Site;</li>
              <li>Compliance with our legal obligations;</li>
              <li>To protect your vital interests;</li>
              <li>To perform a task carried out in the public interest;</li>
              <li>
                For our legitimate interests, which do not override your
                fundamental rights and freedoms.
              </li>
            </ul>
            <h3>Retention</h3>
            <p>
              When you place an order through the Site, we will retain your
              Personal Information for our records unless and until you ask us
              to erase this information. For more information on your right of
              erasure, please see the &apos;Your rights&apos; section below.
            </p>
            <h3>Automatic decision-making</h3>
            <p>
              If you are a resident of the EEA, you have the right to object to
              processing based solely on automated decision-making (which
              includes profiling), when that decision-making has a legal effect
              on you or otherwise significantly affects you.
            </p>
            <p>
              Services that include elements of automated decision-making
              include:
            </p>
            <ul>
              <li>
                Temporary denylist of IP addresses associated with repeated
                failed transactions. This denylist persists for a small number
                of hours.
              </li>
              <li>
                Temporary denylist of credit cards associated with denylisted IP
                addresses. This denylist persists for a small number of days.
              </li>
            </ul>
            <h2>Selling Personal Information</h2>
            <p>
              Our Site sells Personal Information, as defined by the California
              Consumer Privacy Act of 2018 (&apos;CCPA&apos;).
            </p>
            <h3>Your rights</h3>
            <h3>GDPR</h3>
            <p>
              If you are a resident of the EEA, you have the right to access the
              Personal Information we hold about you, to port it to a new
              service, and to ask that your Personal Information be corrected,
              updated, or erased. If you would like to exercise these rights,
              please contact us through the contact information below.
            </p>
            <p>
              Your Personal Information will be initially processed in Ireland
              and then will be transferred outside of Europe for storage and
              further processing, including to Canada and the United States. For
              more information on how data transfers comply with the GDPR.
            </p>
            <h3>CCPA</h3>
            <p>
              If you are a resident of California, you have the right to access
              the Personal Information we hold about you (also known as the
              &apos;Right to Know&apos;), to port it to a new service, and to ask that
              your Personal Information be corrected, updated, or erased. If you
              would like to exercise these rights, please contact us through the
              contact information below
            </p>
            <p>
              If you would like to designate an authorized agent to submit these
              requests on your behalf, please contact us at the address below.
            </p>
            <h2>Cookies</h2>
            <p>
              A cookie is a small amount of information that&apos;s downloaded to
              your computer or device when you visit our Site. We use a number
              of different cookies, including functional, performance,
              advertising, and social media or content cookies. Cookies make
              your browsing experience better by allowing the website to
              remember your actions and preferences (such as login and region
              selection). This means you don&apos;t have to re-enter this information
              each time you return to the site or browse from one page to
              another. Cookies also provide information on how people use the
              website, for instance whether it&apos;s their first time visiting or if
              they are a frequent visitor.
            </p>
            <p>
              We use the following cookies to optimize your experience on our
              Site and to provide our services.
            </p>
            <h3>Cookies Necessary for the Functioning of the Store</h3>
            <p>
              <strong>Name</strong>
            </p>
            <p>
              <strong>Function</strong>
            </p>
            <p>
              <blockquote>_ab</blockquote>
            </p>
            <p>Used in connection with access to admin.</p>
            <p>
              <blockquote>_secure_session_id</blockquote>
            </p>
            <p>Used in connection with navigation through a storefront.</p>
            <p>
              <blockquote>cart</blockquote>
            </p>
            <p>Used in connection with shopping cart.</p>
            <p>
              <blockquote>cart_sig</blockquote>
            </p>
            <p>Used in connection with checkout.</p>
            <p>
              <blockquote>cart_ts</blockquote>
            </p>
            <p>Used in connection with checkout.</p>
            <p>
              <blockquote>checkout_token</blockquote>
            </p>
            <p>Used in connection with checkout.</p>
            <p>
              <blockquote>secret</blockquote>
            </p>
            <p>Used in connection with checkout.</p>
            <p>
              <blockquote>secure_customer_sig</blockquote>
            </p>
            <p>Used in connection with customer login.</p>
            <p>
              <blockquote>storefront_digest</blockquote>
            </p>
            <p>Used in connection with customer login.</p>
            <p>
              <blockquote>_Vault721_u</blockquote>
            </p>
            <p>Used to facilitate updating customer account information.</p>
            <h3>Reporting and Analytics</h3>
            <p>
              <strong>Name</strong>
            </p>
            <p>
              <strong>Function</strong>
            </p>
            <p>
              <blockquote>_tracking_consent</blockquote>
            </p>
            <p>Tracking preferences.</p>
            <p>
              <blockquote>_landing_page</blockquote>
            </p>
            <p>Track landing pages</p>
            <p>
              <blockquote>_orig_referrer</blockquote>
            </p>
            <p>Track landing pages</p>
            <p>
              <blockquote>_s</blockquote>
            </p>
            <p>Vault721 analytics.</p>
            <p>
              <blockquote>_Vault721_s</blockquote>
            </p>
            <p>Vault721 analytics.</p>
            <p>
              <blockquote>_Vault721_sa_p</blockquote>
            </p>
            <p>Vault721 analytics relating to marketing & referrals.</p>
            <p>
              <blockquote>_Vault721_sa_t</blockquote>
            </p>
            <p>Vault721 analytics relating to marketing & referrals.</p>
            <p>
              <blockquote>_Vault721_y</blockquote>
            </p>
            <p>Vault721 analytics.</p>
            <p>
              <blockquote>_y</blockquote>
            </p>
            <p>Vault721 analytics.</p>

            <p>
              The length of time that a cookie remains on your computer or
              mobile device depends on whether it is a &apos;persistent&apos; or &apos;session&apos;
              cookie. Session cookies last until you stop browsing and
              persistent cookies last until they expire or are deleted. Most of
              the cookies we use are persistent and will expire between 30
              minutes and two years from the date they are downloaded to your
              device.
            </p>
            <p>
              You can control and manage cookies in various ways. Please keep in
              mind that removing or blocking cookies can negatively impact your
              user experience and parts of our website may no longer be fully
              accessible.
            </p>
            <p>
              Most browsers automatically accept cookies, but you can choose
              whether or not to accept cookies through your browser controls,
              often found in your browser&apos;s &apos;Tools&apos; or &apos;Preferences&apos; menu. For
              more information on how to modify your browser settings or how to
              block, manage or filter cookies can be found in your browser&apos;s
              help file or through such sites as <u>www.allaboutcookies.org</u>.
            </p>
            <p>
              Additionally, please note that blocking cookies may not completely
              prevent how we share information with third parties such as our
              advertising partners. To exercise your rights or opt-out of
              certain uses of your information by these parties, please follow
              the instructions in the &apos;Behavioral Advertising&apos; section above.
            </p>
            <h3>Do Not Track</h3>
            <p>
              Please note that because there is no consistent industry
              understanding of how to respond to &apos;Do Not Track&apos; signals, we do
              not alter our data collection and usage practices when we detect
              such a signal from your browser.
            </p>
            <h2>Changes</h2>
            <p>
              We may update this Privacy Policy from time to time in order to
              reflect, for example, changes to our practices or for other
              operational, legal, or regulatory reasons.
            </p>
            <h2>Contact</h2>
            <p>
              For more information about our privacy practices, if you have
              questions, or if you would like to make a complaint, please
              contact us by e-mail at hello@vault721.io.
            </p>
            <p>
              <blockquote>Last updated: 1/31/22</blockquote>
            </p>
            <p>
              If you are not satisfied with our response to your complaint, you
              have the right to lodge your complaint with the relevant data
              protection authority. You can find information for your local data
              protection authority here:{" "}
              <u>
                <a
                  href="https://www.dlapiperdataprotection.com/index.html?t=authority&c=US"
                  rel="nofollow"
                >
                  https://www.dlapiperdataprotection.com/index.html?t=authority&c=US
                </a>
              </u>{" "}
            </p>
          </div>
        ) : (
            <div>
            <h1>Privacy Policy</h1>

            <p><strong>OVERVIEW</strong></p>
            <p>This website is operated by Vault721.io. Throughout the site, the terms &apos;we&apos;, &apos;us&apos; and &apos;our&apos; refers to Vault 721. Vault 721 offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.</p>
            
            <p>By visiting our site and/ or purchasing something from us, you engage in our &apos;Service&apos; and agree to be bound by the following terms and conditions (&apos;Terms of Service&apos;, &apos;Terms&apos;), including those additional terms and conditions and policies referenced herein and/or available by hyperlink. These Terms of Service apply to all users of the site, including without limitation users who are browsers, vendors, customers, merchants, and/ or contributors of content.</p>
            
            <p>Please read these Terms of Service carefully before accessing or using our website. By accessing or using any part of the site, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions of this agreement, then you may not access the website or use any services. If these Terms of Service are considered an offer, acceptance is expressly limited to these Terms of Service.</p>
            
            <p>Any new features or tools which are added to the current store shall also be subject to the Terms of Service. You can review the most current version of the Terms of Service at any time on this page. We reserve the right to update, change or replace any part of these Terms of Service by posting updates and/or changes to our website. It is your responsibility to check this page periodically for changes. Your continued use of or access to the website following the posting of any changes constitutes acceptance of those changes.</p>
            
            <p><strong>SECTION 1 - ONLINE STORE TERMS</strong></p>
            <p>By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority in your state or province of residence and you have given us your consent to allow any of your minor dependents to use this site.</p>
            <p>You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).</p>
            <p>You must not transmit any worms or viruses or any code of a destructive nature.</p>
            <p>A breach or violation of any of the Terms will result in an immediate termination of your Services.</p>
            
            <p><strong>SECTION 2 - GENERAL CONDITIONS</strong></p>
            <p>We reserve the right to refuse service to anyone for any reason at any time.</p>
            <p>You understand that your content (not including credit card information), may be transferred unencrypted and involve (a) transmissions over various networks; and (b) changes to conform and adapt to technical requirements of connecting networks or devices. Credit card information is always encrypted during transfer over networks.</p>
            <p>You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the Service, use of the Service, or access to the Service or any contact on the website through which the service is provided, without express written permission by us.</p>
            <p>The headings used in this agreement are included for convenience only and will not limit or otherwise affect these Terms.</p>
            
            <p><strong>SECTION 3 - ACCURACY, COMPLETENESS AND TIMELINESS OF INFORMATION</strong></p>
            <p>We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only and should not be relied upon or used as the sole basis for making decisions without consulting primary, more accurate, more complete or more timely sources of information. Any reliance on the material on this site is at your own risk.</p>
            <p>This site may contain certain historical information. Historical information, necessarily, is not current and is provided for your reference only. We reserve the right to modify the contents of this site at any time, but we have no obligation to update any information on our site. You agree that it is your responsibility to monitor changes to our site.</p>
            
            <p><strong>SECTION 4 - MODIFICATIONS TO THE SERVICE AND PRICES</strong></p>
            <p>Prices for our products are subject to change without notice.</p>
            <p>We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.</p>
            <p>We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.</p>
            
            <p><strong>SECTION 5 - PRODUCTS OR SERVICES (if applicable)</strong></p>
            <p>Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.</p>
            <p>We have made every effort to display as accurately as possible the colors and images of our products that appear at the store. We cannot guarantee that your computer monitor&apos;s display of any color will be accurate.</p>
            <p>We reserve the right, but are not obligated, to limit the sales of our products or Services to any person, geographic region or jurisdiction. We may exercise this right on a case-by-case basis. We reserve the right to limit the quantities of any products or services that we offer. All descriptions of products or product pricing are subject to change at anytime without notice, at the sole discretion of us. We reserve the right to discontinue any product at any time. Any offer for any product or service made on this site is void where prohibited.</p>
            <p>We do not warrant that the quality of any products, services, information, or other material purchased or obtained by you will meet your expectations, or that any errors in the Service will be corrected.</p>
            
            <p><strong>SECTION 6 - ACCURACY OF BILLING AND ACCOUNT INFORMATION</strong></p>
            <p>We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. These restrictions may include orders placed by or under the same customer account, the same credit card, and/or orders that use the same billing and/or shipping address. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the e-mail and/or billing address/phone number provided at the time the order was made. We reserve the right to limit or prohibit orders that, in our sole judgment, appear to be placed by dealers, resellers or distributors.</p>
            
            <p>You agree to provide current, complete and accurate purchase and account information for all purchases made at our store. You agree to promptly update your account and other information, including your email address and credit card numbers and expiration dates, so that we can complete your transactions and contact you as needed.</p>
            
            <p><strong>SECTION 7 - OPTIONAL TOOLS</strong></p>
            <p>We may provide you with access to third-party tools over which we neither monitor nor have any control nor input.</p>
            <p>You acknowledge and agree that we provide access to such tools &apos;as is&apos; and &apos;as available&apos; without any warranties, representations or conditions of any kind and without any endorsement. We shall have no liability whatsoever arising from or relating to your use of optional third-party tools.</p>
            <p>Any use by you of optional tools offered through the site is entirely at your own risk and discretion and you should ensure that you are familiar with and approve of the terms on which tools are provided by the relevant third-party provider(s).</p>
            <p>We may also, in the future, offer new services and/or features through the website (including, the release of new tools and resources). Such new features and/or services shall also be subject to these Terms of Service.</p>
            
            <p><strong>SECTION 8 - THIRD-PARTY LINKS</strong></p>
            <p>Certain content, products and services available via our Service may include materials from third-parties.</p>
            <p>Third-party links on this site may direct you to third-party websites that are not affiliated with us. We are not responsible for examining or evaluating the content or accuracy and we do not warrant and will not have any liability or responsibility for any third-party materials or websites, or for any other materials, products, or services of third-parties.</p>
            <p>We are not liable for any harm or damages related to the purchase or use of goods, services, resources, content, or any other transactions made in connection with any third-party websites. Please review carefully the third-party&apos;s policies and practices and make sure you understand them before you engage in any transaction. Complaints, claims, concerns, or questions regarding third-party products should be directed to the third-party.</p>
            
            <p><strong>SECTION 9 - USER COMMENTS, FEEDBACK AND OTHER SUBMISSIONS</strong></p>
            <p>If, at our request, you send certain specific submissions (for example contest entries) or without a request from us you send creative ideas, suggestions, proposals, plans, or other materials, whether online, by email, by postal mail, or otherwise (collectively, &apos;comments&apos;), you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate and otherwise use in any medium any comments that you forward to us. We are and shall be under no obligation (1) to maintain any comments in confidence; (2) to pay compensation for any comments; or (3) to respond to any comments.</p>
            <p>We may, but have no obligation to, monitor, edit or remove content that we determine in our sole discretion are unlawful, offensive, threatening, libelous, defamatory, pornographic, obscene or otherwise objectionable or violates any party&apos;s intellectual property or these Terms of Service.</p>
            <p>You agree that your comments will not violate any right of any third-party, including copyright, trademark, privacy, personality or other personal or proprietary right. You further agree that your comments will not contain libelous or otherwise unlawful, abusive or obscene material, or contain any computer virus or other malware that could in any way affect the operation of the Service or any related website. You may not use a false e-mail address, pretend to be someone other than yourself, or otherwise mislead us or third-parties as to the origin of any comments. You are solely responsible for any comments you make and their accuracy. We take no responsibility and assume no liability for any comments posted by you or any third-party.</p>
            
            <p><strong>SECTION 10 - PERSONAL INFORMATION</strong></p>
            <p>Your submission of personal information through the store is governed by our Privacy Policy.</p>
            
            <p><strong>SECTION 11 - ERRORS, INACCURACIES AND OMISSIONS</strong></p>
            <p>Occasionally there may be information on our site or in the Service that contains typographical errors, inaccuracies or omissions that may relate to product descriptions, pricing, promotions, offers, product shipping charges, transit times and availability. We reserve the right to correct any errors, inaccuracies or omissions, and to change or update information or cancel orders if any information in the Service or on any related website is inaccurate at any time without prior notice (including after you have submitted your order).</p>
            <p>We undertake no obligation to update, amend or clarify information in the Service or on any related website, including without limitation, pricing information, except as required by law. No specified update or refresh date applied in the Service or on any related website, should be taken to indicate that all information in the Service or on any related website has been modified or updated.</p>
            
            <p><strong>SECTION 12 - PROHIBITED USES</strong></p>
            <p>In addition to other prohibitions as set forth in the Terms of Service, you are prohibited from using the site or its content: (a) for any unlawful purpose; (b) to solicit others to perform or participate in any unlawful acts; (c) to violate any international, federal, provincial or state regulations, rules, laws, or local ordinances; (d) to infringe upon or violate our intellectual property rights or the intellectual property rights of others; (e) to harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate based on gender, sexual orientation, religion, ethnicity, race, age, national origin, or disability; (f) to submit false or misleading information; (g) to upload or transmit viruses or any other type of malicious code that will or may be used in any way that will affect the functionality or operation of the Service or of any related website, other websites, or the Internet; (h) to collect or track the personal information of others; (i) to spam, phish, pharm, pretext, spider, crawl, or scrape; (j) for any obscene or immoral purpose; or (k) to interfere with or circumvent the security features of the Service or any related website, other websites, or the Internet. We reserve the right to terminate your use of the Service or any related website for violating any of the prohibited uses.</p>
            
            <p><strong>SECTION 13 - DISCLAIMER OF WARRANTIES; LIMITATION OF LIABILITY</strong></p>
            <p>We do not guarantee, represent or warrant that your use of our service will be uninterrupted, timely, secure or error-free.</p>
            <p>We do not warrant that the results that may be obtained from the use of the service will be accurate or reliable.</p>
            <p>You agree that from time to time we may remove the service for indefinite periods of time or cancel the service at any time, without notice to you.</p>
            <p>You expressly agree that your use of, or inability to use, the service is at your sole risk. The service and all products and services delivered to you through the service are (except as expressly stated by us) provided &apos;as is&apos; and &apos;as available&apos; for your use, without any representation, warranties or conditions of any kind, either express or implied, including all implied warranties or conditions of merchantability, merchantable quality, fitness for a particular purpose, durability, title, and non-infringement.</p>
            <p>In no case shall Vault 721, our directors, officers, employees, affiliates, agents, contractors, interns, suppliers, service providers or licensors be liable for any injury, loss, claim, or any direct, indirect, incidental, punitive, special, or consequential damages of any kind, including, without limitation lost profits, lost revenue, lost savings, loss of data, replacement costs, or any similar damages, whether based in contract, tort (including negligence), strict liability or otherwise, arising from your use of any of the service or any products procured using the service, or for any other claim related in any way to your use of the service or any product, including, but not limited to, any errors or omissions in any content, or any loss or damage of any kind incurred as a result of the use of the service or any content (or product) posted, transmitted, or otherwise made available via the service, even if advised of their possibility. Because some states or jurisdictions do not allow the exclusion or the limitation of liability for consequential or incidental damages, in such states or jurisdictions, our liability shall be limited to the maximum extent permitted by law.</p>
            
            <p><strong>SECTION 14 - INDEMNIFICATION</strong></p>
            <p>You agree to indemnify, defend and hold harmless Vault 721 and our parent, subsidiaries, affiliates, partners, officers, directors, agents, contractors, licensors, service providers, subcontractors, suppliers, interns and employees, harmless from any claim or demand, including reasonable attorneys&apos; fees, made by any third-party due to or arising out of your breach of these Terms of Service or the documents they incorporate by reference, or your violation of any law or the rights of a third-party.</p>
            
            <p><strong>SECTION 15 - SEVERABILITY</strong></p>
            <p>In the event that any provision of these Terms of Service is determined to be unlawful, void or unenforceable, such provision shall nonetheless be enforceable to the fullest extent permitted by applicable law, and the unenforceable portion shall be deemed to be severed from these Terms of Service, such determination shall not affect the validity and enforceability of any other remaining provisions.</p>
            
            <p><strong>SECTION 16 - TERMINATION</strong></p>
            <p>The obligations and liabilities of the parties incurred prior to the termination date shall survive the termination of this agreement for all purposes.</p>
            <p>These Terms of Service are effective unless and until terminated by either you or us. You may terminate these Terms of Service at any time by notifying us that you no longer wish to use our Services, or when you cease using our site.</p>
            <p>If in our sole judgment you fail, or we suspect that you have failed, to comply with any term or provision of these Terms of Service, we also may terminate this agreement at any time without notice and you will remain liable for all amounts due up to and including the date of termination; and/or accordingly may deny you access to our Services (or any part thereof).</p>
            
            <p><strong>SECTION 17 - ENTIRE AGREEMENT</strong></p>
            <p>The failure of us to exercise or enforce any right or provision of these Terms of Service shall not constitute a waiver of such right or provision.</p>
            <p>These Terms of Service and any policies or operating rules posted by us on this site or in respect to The Service constitutes the entire agreement and understanding between you and us and govern your use of the Service, superseding any prior or contemporaneous agreements, communications and proposals, whether oral or written, between you and us (including, but not limited to, any prior versions of the Terms of Service).</p>
            <p>Any ambiguities in the interpretation of these Terms of Service shall not be construed against the drafting party.</p>
            
            <p><strong>SECTION 18 - GOVERNING LAW</strong></p>
            <p>These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of United States.</p>
            
            <p><strong>SECTION 19 - CHANGES TO TERMS OF SERVICE</strong></p>
            <p>You can review the most current version of the Terms of Service at any time at this page.</p>
            <p>We reserve the right, at our sole discretion, to update, change or replace any part of these Terms of Service by posting updates and changes to our website. It is your responsibility to check our website periodically for changes. Your continued use of or access to our website or the Service following the posting of any changes to these Terms of Service constitutes acceptance of those changes.</p>
            
            <p><strong>SECTION 20 - CONTACT INFORMATION</strong></p>
            <p>Please contact us at <u>hello@vault721.io</u> with any questions.</p>
            </div>
        )}
      </div>
      </div>
  );
}
