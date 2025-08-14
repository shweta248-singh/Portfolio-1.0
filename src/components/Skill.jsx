import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'

const Skill = () => {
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
                <h1 className='text-center p-5 text-light'data-aos="flip-left">Skill</h1>
                <div className=' col-sm-3   card-row'>

                    <div className="card mb-3 skill-card hover after-hover shadow"data-aos="zoom-in-down" >
                        <div className="card-body   ">
                            <h5 className="card-title text-center"><img src="/html.png" alt="" className='img-fluid' /></h5>
                            <a href="#" className="btn btn-primary m-4">
                                HTML
                            </a>
                        </div>
                    </div>
                </div>
                <div className=' col-sm-3   card-row'>
                    <div className="card mb-3 skill-card hover after-hover shadow "data-aos="zoom-in-down" >
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/css.png" alt="" className='img-fluid'/></h5>
                            <a href="#" className="btn btn-primary m-4">
                                CSS
                            </a>
                        </div>
                    </div>
                </div>
                <div className=' col-sm-3   card-row'>
                    <div className="card mb-3 skill-card hover after-hover shadow"data-aos="zoom-in-down" >
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/js.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary m-4">
                                JAVA SCRIPT
                            </a>
                        </div>
                    </div>
                </div>
                <div className=' col-sm-3   card-row'>
                    <div className="card mb-3 skill-card hover after-hover shadow "data-aos="zoom-in-down" >
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/node.png" alt="" className='img-fluid' /></h5>
                            <a href="#" className="btn btn-primary m-4">
                                NODE.JS
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='row g-0 bg-mycolor '>
                <div className=' col-sm-3  card-row'>

                    <div className="card mb-3 skill-card hover after-hover shadow" data-aos="zoom-in-down">
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/html.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary me-4">
                                EXPRESS.JS
                            </a>
                        </div>
                    </div>
                </div>
                <div className=' col-sm-3  card-row'>
                    <div className="card mb-3 skill-card hover after-hover shadow"data-aos="zoom-in-down">
                        <div className="card-body  ">
                            <h5 className="card-title text-center"><img src="/react.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary m-4">
                                REACT.JS
                            </a>
                        </div>
                    </div>
                </div>
                <div className=' col-sm-3   card-row'>
                    <div className="card mb-3 skill-card hover after-hover shadow"data-aos="zoom-in-down" >
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/bootstrap.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary me-4 ">
                                BOOTSTRAP
                            </a>
                        </div>
                    </div>
                </div>

                <div className=' col-sm-3 card-row'data-aos="zoom-in-down">
                    <div className="card mb-3 skill-card hover after-hover shadow" >
                        <div className="card-body  ">
                            <h5 className="card-title text-center"><img src="/java.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary m-4">
                                JAVA
                            </a>
                        </div>
                    </div>
                </div>
            </div>


            <div className='row g-0 bg-mycolor'>
                <div className='col-lg-12 col-md-12 col-sm-12 card-row'>

                    <div className="card mb-3 skill-card hover after-hover shadow"data-aos="zoom-in-down" >
                        <div className="card-body ">
                            <h5 className="card-title text-center"><img src="/sql.png" alt="" className='img-fluid' /></h5>

                            <a href="#" className="btn btn-primary m-4">
                                SQL
                            </a>
                        </div>
                    </div>



                </div>
            </div>



        </>
    )
}

export default Skill