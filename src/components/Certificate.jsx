import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'


const Certificate = () => {
  useEffect(() => {
      AOS.init({ 
        duration: 1500,
      offset: 200,
      delay: 0,
      easing: 'ease-in-sine',
       once: false, 

      });
    }, []);

  return (
    <>
    <div className="row bg-mycolor">
        <h1 className="text-center p-5 text-light" data-aos="flip-left">Certificate</h1>
        <div className="col-lg-3 col-md-3 col-sm-12 certi-height shadow" >
          
            
            <img src="/Screenshot 2025-07-21 174510.png" className="img-fluid i  hover after-hover "data-aos="zoom-in-down" alt="" />
            
            

        </div>
         <div className="col-lg-3 col-md-3 col-sm-12 certi-height shadow">
            
            
            <img src="/Screenshot 2025-07-21 174430.png" className="img-fluid i hover after-hover "data-aos="zoom-in-down" alt="" />


        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 certi-height shadow">
            
            
            <img src="/Screenshot 2025-08-14 151804.png" className="img-fluid i hover after-hover "data-aos="zoom-in-down" alt="" />


        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 certi-height shadow">
            
            
            <img src="/Screenshot 2025-08-14 151547.png" className="img-fluid i hover after-hover "data-aos="zoom-in-down" alt="" />


        </div>
        

    </div>
    </>
  )
}

export default Certificate