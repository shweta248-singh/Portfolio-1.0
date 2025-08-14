import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'

const Qualification = () => {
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
            <div className='row g-0 bg-mycolor'>
                <h1 className='text-center mt-5 text-light'data-aos="flip-left">Qualification</h1>
                <div className='col-sm-12 quali-col'>
                    
                    <div className="card mb-3 Quali-height shadow"data-aos="zoom-in-down" >
                        <div className="card-body bg-mycolor hover after-hover " >
                            <h5 className="card-title text-light">Special title treatment</h5>
                            <p className="card-text text-light fs-5">
                               <b>Bachelor of Technology (B. tech):-</b> Computer Science and Engineering 
                            </p>
                            <p className='text-light fs-5'>Institute Of Technology and Management, Gida-2022 to present</p>
                        <p className='text-light fs-5'> Current SGPA:8.52 (up to semester 5)</p><br />
                        <p className='text-light fs-5'>
                            <b> Intermediate (12th):-</b>
                            UP Board, Fun-N-Learn School-2022
                            Percentage :69.2
                        </p><br />
                        <p className='text-light fs-5'><b>High School(10th):-</b>
                            CBSE Board: Don Bosco school-2020
                            Percentage:78.2 </p>
                        </div>
                    </div>

                   

                </div>

            </div>
        </>
    )
}

export default Qualification
