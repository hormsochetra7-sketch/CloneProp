import React from 'react'

const Foot = () => {
  return (
    <>
        <div className='footer'>
       <div className="cont-1">
        <div className="box-1">
          <img src="https://i.pinimg.com/1200x/e7/49/98/e74998ec1d1e992502d8ae1204ed2fa2.jpg" alt="" />
          <b> StarBuck . CO . LTD</b>
        </div>
        <div className="box">
          <p>A paragraph contains a group of sentences intertwined with each other to discuss, or debate, or explain a central idea. It conventionally begins with an indented line.
            A paragraph contains a group of sentences intertwined with each other to discuss, or debate, or explain a central idea. It conventionally begins with an indented line.
          </p>
        </div>
        <div className="box-2">
          <p>StarBuck@gmail.com</p>
          <p>Tel:023456789</p>
          <p>123 . Phum RusseyKeo . Phnom-Penh</p>
        </div>
       </div>
       <div className="cont-2">
        <div><b>Quick Link</b></div>
        <div>About Us</div>
        <div>Course</div>
        <div>Instuctor</div>
        <div>Pricing</div>
        <div>Blog</div>
        <div>Contact</div>
       </div>
       <div className="cont-3">
        <div><b>Categories</b></div>
        <div>Web Development</div>
        <div>Mobile Development</div>
        <div>Data Science</div>
        <div>Design</div>
        <div>Business</div>
        <div>Marketing</div>
       </div>
       <div className="cont-4">
        <div><b>Support</b></div>
        <div>Help Center</div>
        <div>term Of Service</div>
        <div>Privacy Policy</div>
        <div>Refund policy</div>
        <div>Faq</div>
        <div>Carrieor</div>
       </div>
    </div>
    <div className="mid">
      <div className="top">
        Enter Your Email Here:<input className='search' type="text" placeholder='Enter The Email'/>
        <input type="button" value="Submit" />
      </div>
      <div className="buttom"></div>
    </div>
    </>

  )
}

export default Foot
