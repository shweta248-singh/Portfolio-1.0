import React from 'react'
import Typewriter from 'typewriter-effect';


const Service = () => {
  return (
    <>
      <div className="row bg-mycolor">
        <h1 className='text-center text-light p-5'data-aos="flip-left">My Services</h1>
        <div className="col-sm-6 mb-3 mb-sm-0 d-flex justify-content-center bg-mycolor">
          <div className="card service-card "data-aos="zoom-in-down">
            <div className="card-body bg-mycolor hover after-hover">
              <h3>
                  <img src="/web1.jpg" alt="" className='service-img' /> <span className='text-primary'><Typewriter
                  options={{
                    strings: "UX/UI Design",
                    autoStart: true,
                    loop: true,
                  }}
                /></span>

              </h3>
              <p className="card-text fs-5 text-light">
                UI design focuses on the visual elements and how users interact with them directly, while UX design encompasses the broader user journey and overall experience with the product.
              </p>
              <a href="#" className="btn btn-primary">
                more
              </a>
            </div>
          </div>
        </div>
        <div className="col-sm-6 d-flex justify-content-center  ">
          <div className="card service-card"data-aos="zoom-in-down">
            <div className="card-body bg-mycolor hover hover-after">
              <h3>
                 
                <img src="/web.png" alt="" className='service-img ' />  <span className='text-primary'><Typewriter
                  options={{
                    strings: "Web Design",
                    autoStart: true,
                    loop: true,
                  }}
                /></span>

              </h3>
              <p className="card-text fs-5 text-light">
                Web design encompasses the process of planning, conceptualizing, and arranging online content, with a focus on both the visual and functional aspects of a website.
              </p>
              <a href="#" className="btn btn-primary">
                more
              </a>
            </div>
          </div>
        </div>
      </div>


    </>
  )
}

export default Service