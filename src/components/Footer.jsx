import React from 'react'
import { CiFacebook } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";


const Footer = () => {
  return (
   <>
   <div className='row g-0 bg-mycolor'>
    <div className='col-lg-12 col-md-12 col-sm-12 '>
      <h3 className='text-light text-center p-5'>Shweta Singh,<b className='text-primary'>Web Designer</b></h3>
      <h4 className='text-light text-center'><i>Excellence in Digital Creation</i></h4>
      <p className='footer-contant text-light text-center'><a href="/home"className='a p-4'>Home</a><a href="/skills"className='a p-4'>Skills</a><a href="/contact"className='a p-4'>Contact</a></p>
      <p className='text-light text-center'><b className='p-3 fs-4'><CiLinkedin /></b><b className='p-3 fs-4'><CiFacebook /></b><b className='p-3 fs-4'><FaGithub /></b><b className='p-3 fs-4'><CiTwitter /></b><b className='p-3 fs-4'><FaInstagram /></b></p>
      <p className='text-light text-center'>Privacy & Legal</p>
      


    </div>

   </div>
   </>
  )
}

export default Footer