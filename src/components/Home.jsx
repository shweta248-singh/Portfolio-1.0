import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'
import Typewriter from 'typewriter-effect';



const Home = () => {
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

            <div className='row g-0 border border-0 bg-mycolor '>
                <div className='col-lg-6 col-md-6 col-sm-12 '>
                    <div className='p-5 mx-auto containt text-light fs-5'>
                        <h3>Hello, It's Me</h3>
                        <h4>Shweta Singh</h4>
                        <h3>
                            And I'm a <span className='text-primary'><Typewriter
                                options={{
                                    strings:"Full Stack Developer and UI/UX Design",
                                    autoStart: true,
                                    loop: true,
                                }}
                            /></span>
                            
                        </h3>
                        <h5>"Hello, I'm Shweta, a full stack developer with a passion for building scalable web applications. I have expertise in technologies like React, Node.js,Html,Css,Bootstrap and MongoDB, and I'm excited to work on projects that challenge me and help me grow as a developer."</h5>
                    </div>
                </div>
                <div className='col-lg-6 col-md-6 col-sm-12 rounded-img shadow'>


                    <img src="/photo1.jpeg" alt="" className=' img-fluid hover after-hover ' data-aos="zoom-out" />



                </div>

            </div>





        </>
    )
}

export default Home