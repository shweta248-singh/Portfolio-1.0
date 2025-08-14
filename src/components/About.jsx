import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'

const About = () => {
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

      <div className='row g-0 border border-0 bg-mycolor  '>
        <h1 className='text-center mt-5 text-light' data-aos="flip-left">About us</h1>
        <div className='col-lg-6 col-md-6 col-sm-12 About-img shadow'>
          <img src="/photo1.jpeg" alt="" className='img-fluid hover after-hover ' data-aos="zoom-out" />

        </div>
        <div className='col-lg-6 col-md-6 col-sm-12 '>
          <p className='p-5 mx-auto containt text-light fs-5'>"Hello, I'm Shweta, a dedicated and passionate Full stack developer with a strong background in computer science. I've developed a keen interest in programming, and a drive to deliver high-quality software solutions.

            I'm excited about the prospect of collaborating with like-minded individuals and contributing to innovative projects that make a positive impact.

            In my free time, I enjoy reading book, and am always looking to learn and grow. I'm a strong believer in the importance of teamwork and continuous learning, and strive to incorporate these values into my work and personal life.

            I'm looking forward to exploring new opportunities and challenges that will allow me to grow professionally and personally. I'm excited to meet new people and learn from their experiences."
            </p>




        </div>

      </div>






    </>
  )
}

export default About