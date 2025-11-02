import "./index.css"

const Footer = () => {
  return (
    <div className="footer-overall-cont">
    <div className="footer-cont"> 
        <div className="footer-content1">
        <h3>BE THE FIRST TO KNOW</h3>
         <h5>Sign up for updates from meta musse.</h5>
         <input type="email" placeholder="Enter your email"/>
         <button type="button" className="footer-btn">SUBSRCIBE</button>
      </div>
       <div className="footer-content2">
        <h3>CONTACT US</h3>
         <h5>+44 221 133 5360</h5>
         <h5>customercare@metamusse.com</h5>
         <h4>CURRENCY</h4>
         <h6>Transactions will be completed in Euros and currency reference is available on hover.</h6>
      </div>
      
    </div>
    <hr/>
    <div className="footer-content3">
        <div>
            <h1>metta muse</h1>
            <h3>About us</h3>
            <h3>Stories</h3>
            <h3>Artisans</h3>
            <h3>Boutiques</h3>
            <h3>Contact us</h3>
        </div>
        <div>
            <h1>QUICK LINKS</h1>
            <h3>Orders & Shipping</h3>
            <h3>Join or Login as seller</h3>
            <h3>Payment & Pricing</h3>
            <h3>Returns & Refunds</h3>
            <h3>FAQ</h3>
            <h3>Privacy Policy</h3>
            <h3>Terms & Conditions</h3>
        </div>
        <div> 
            <h1>FOLLOW US</h1>
        </div>
    </div> 

<h4 style={{color:"white"}}>copyright © 2023 metta muse. All rights reserved</h4>
    </div>
  );
}
export default Footer  