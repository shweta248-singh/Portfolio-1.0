import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import AOS from 'aos'
import 'aos/dist/aos.css';
import { useEffect } from 'react'


const Contact = () => {
    useEffect(() => {
            AOS.init({ 
              duration: 1500,
            offset: 200,
            delay: 0,
            easing: 'ease-in-sine',
             once: false, 
      
            });
          }, []);
    const schema = yup.object().shape({
        name: yup.string().required('Name is required').min(2),
        email: yup.string().required('Email is required').email(),
        password: yup.string().required('Password is required').min(8),

        message: yup.string().required('Message is required').min(5),
    });

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });
    const form = (d) => {
        console.log(d);

    }
    return (
        <>
            <div className="row g-0 bg-mycolor">
                <h1 className="text-center p-5 text-light"data-aos="flip-left">Contact Me</h1>
                <div className="col-sm-6 shadow-lg ">
                    <div className='contant '>

                        <h4 className="text-light fs-5">Let's work together</h4>
                        <p className="text-light fs-5">Email Address:-<a href="#" className='text-primary'>shwetashweta96436@gmail.com</a></p>
                        <p className="text-light fs-5">Phone Number:-8957045072</p>
                        <p className="text-light fs-5">Address-Gorakhpur</p><br></br>
                    </div>

                </div>



                <div className="col-sm-6  ">
                    <div className='form'>

                    <form onSubmit={handleSubmit((d)=>form(d))}>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label text-light fs-5">
                                Name
                            </label>
                            <input
                                type="text"
                                className="form-control w-50"{...register('name')}
                                id="exampleInputEmail1"
                                aria-describedby="emailHelp"
                            />
                            {errors.name && <p className='text-danger fs-5'>{errors.name.message}</p>}

                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label text-light fs-5">
                                Email
                            </label>
                            <input
                                type="email"
                                className="form-control w-50"{...register('email')}
                                id="exampleInputPassword1"
                            />
                            {errors.email && <p className='text-danger fs-5'>{errors.email.message}</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label text-light fs-5">
                                Password
                            </label>
                            <input
                                type="password"
                                className="form-control w-50"{...register('password')}
                                id="exampleInputPassword1"
                            />
                            {errors.password && <p className='text-danger fs-5'>{errors.password.message}</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlTextarea1" className="form-label text-light fs-5">
                             Textarea
                            </label>
                            <textarea
                                className="form-control w-50"{...register('message')}
                                id="exampleFormControlTextarea1"
                                rows={3}
                                defaultValue={""}
                            />
                            {errors.message && <p className='text-danger fs-5'>{errors.message.message}</p>}
                        </div>


                        <button type="submit" className="btn btn-primary w-50">
                            Submit
                        </button>
                    </form>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Contact