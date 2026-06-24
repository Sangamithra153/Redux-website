import React from 'react'

//import {BrowserRouter, Routes,Route, NavLink} from'react-router-dom';
function Reduxweb() {
    
  return (
    <div>
        shop now
        {/*<BrowserRouter>
       <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/Mens">Mens</NavLink>
        <NavLink to="/Womens">Womens</NavLink>
        <NavLink to="/kids">Kids</NavLink>
        </nav>
        <Routes>
            <Route path="/" element={<h4>Home</h4>}/>
            <Route path="/Mens" element={<Mens/>}/>
            <Route path="/Womens" element={<Womens/>}/>
            <Route path="/Kids" element={<Kids/>}/>
        
        </Routes>
        </BrowserRouter>
*/}
        <div className='container-fluid text-white text-center bg-grey'>
            <h1>Background and development </h1>
            <h3>Come and get your Collections</h3>veiw all
        </div>
        <div className='mt-3'>
            
                <div className='container-fluid bg-white text-black'>
                    <img src='https://images.pexels.com/photos/23223836/pexels-photo-23223836.jpeg' style={{width:"70%",height:"40%",borderRadius:"5%"}}/>
                
                
                    <p>A fashionable and durable bag with a modern design, spacious storage, and comfortable carrying options, perfect for daily use</p>
                    <button type='button'>Shop now</button>
                </div>
                <div className='row'>
                  <div className='col-md-3'>
                    <img src='https://images.pexels.com/photos/4062467/pexels-photo-4062467.jpeg'style={{width:"70%",height:"40%",borderRadius:"5%"}}/>
                  </div>
                  <div className='col-md-3'>
                    <img src='https://images.pexels.com/photos/5622840/pexels-photo-5622840.jpeg'style={{width:"70%",height:"40%",borderRadius:"5%"}}/>
                  </div>
                  <div className='col-md-3'>
                    <img src='https://images.pexels.com/photos/7679744/pexels-photo-7679744.jpeg'style={{width:"70%",height:"40%",borderRadius:"5%"}}/>
                  </div>
                  <div className='col-md-3'>
                    Find everything you need to upgrade your wardrobe in one place.<br/>
                         From elegant dresses and stylish bags to trendy footwear and accessories,<br />
                         our collection is designed to keep you looking your best.<br />
                         Enjoy quality products, secure shopping, and fast delivery—all at unbeatable prices<br />
                  </div>
                </div>
 
        </div>
        
      <div className='container-fluid bg-dark text-black mt-2 text-center'>
        <p>Enjoy 20% OFF and more on our latest collections. Discover trendy dresses, stylish bags, fashionable footwear, and must-have accessories at amazing prices. Don't miss out on exclusive deals, limited-time offers, and exciting discounts across a wide range of products.</p>

       ✨ Latest Fashion Collections<br/>
       ✨ Up to 20% OFF & More<br/>
       ✨ Premium Quality Products<br />
       ✨ Trendy Styles for Every Occasion<br/>
       Shop now and upgrade your style while saving more!<br/>
        </div>
        <div className='container-fluid mt-3'>
            <p>Your one-stop destination for fashion, style, and savings.</p>
        
        <div className='row'> 
            <div className='col-md-4'>
                <p>Customer Support</p>
                <ul>
                    <li>Contact Us</li>
                    <li>Help Center</li>
                     <li> FAQs</li>
                      <li>Shipping & Delivery</li>
                      <li>Returns & Refunds</li>
                </ul>
            </div>
            <div className='col-md-4'>
                 <p>Quick Links</p>
                 <ul>
                    <li> About Us</li>
                    <li>New Arrivals </li>
                     <li> Best Sellers</li>
                      <li>Privacy Policy</li>
                      <li>Terms & Conditions</li>
                </ul>

            </div>
            <div className='col-md-4'>
                 <p>Why Shop With Us?</p>
                 <ul>
                    <li> Premium Quality Productss</li>
                    <li>Secure Online Payments </li>
                     <li> Fast & Reliable Delivery</li>
                      <li>Easy Returns</li>
                      <li>24/7 Customer Support</li>
                </ul>

            </div>
        </div>
        
        </div>
   </div>
)
}

export default Reduxweb
