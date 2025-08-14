import React from 'react'

const Project = () => {
    return (
        <>
            <div className='row g-0 bg-mycolor'>
                <h1 className='text-center text-light p-5' data-aos="flip-left">My Project</h1>
                <div className='col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center'>
                    <div className="card"data-aos="zoom-in-down" style={{ width: "18rem" }}>
                        <div className="card-body p-5"data-aos="zoom-in-down">
                            <h3 className="card-title text-center p-4">Projects</h3>
                            <p className='text-center'><a href="https://github.com/shweta248-singh/Lok-Tantra-NewsPortal.git" className="card-link text-center">
                                Github
                            </a></p>
                            
                            
                        </div>
                    </div>


                </div>

            </div>

        </>
    )
}

export default Project