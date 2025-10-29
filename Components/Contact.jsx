import React, { useRef} from 'react'
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PhoneCall } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from "react-toastify";
import ResponsiveToast from "./ResponsiveToast";




const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_y6nhpnb", // 🔹 Your Service ID
        "template_luc7455", // 🔹 Your Template ID
        form.current,
        "psK7DfEUQ72yyWVCf" // 🔹 Your Public Key
      )
      .then(
        () => {
          toast.success("Message sent successfully");
          e.target.reset();
        },
        (error) => {
          toast.error("Something went wrong ❌ Try again later");
          console.error("Email error:", error.text);
        }
      );
  };



  return (
    <section id="Contact" className='w-full h-full flex flex-col items-center text-center relative
    relative h-full w-full bg-slate-950 absolute bottom-0 left-0 right-0 top-0 
    bg-[radial-gradient(650px_at_50%_950px,#3e3e3e,transparent)]'>

        <div className="w-full px-4 mt-30">
            <h1 className='text-4xl sm:text-4xl md:text-5xl lg:text-7xl text-gray-100 font-bold'>Get in Touch</h1>
        </div>

        <form  ref={form}
      onSubmit={sendEmail}
      className="text-white sm:w-full md:w-[90%] lg:w-[45%] px-2">
          <div className="flex flex-col bg-[#020618]/40 p-6 rounded-2xl mt-10 shadow-md backdrop-blur w-auto">
          <p className='text-gray-100 text-left'>Full Name</p>
            <input type="text" name="name" placeholder="Your Name" required className="p-2 mb-4 w-full border border-gray-900 rounded placeholder:text-gray-900 text-[#EEBF04]" />
            <p className='text-gray-100 text-left'>Email Address</p>
            <input type="email" name="email" placeholder="example@gmail.com" required className="p-2 mb-4 w-full border border-gray-900 rounded placeholder:text-gray-900 text-[#EEBF04]" />
            <p className='text-gray-100 text-left'>Phone Number</p>
            <input type="tel" name="contact" placeholder="+254" required className="p-2 mb-4 w-full border border-gray-900 rounded placeholder:text-gray-900 text-[#EEBF04]" />
            <p className='text-gray-100 text-left'>Subject</p>
            <input type="text" name="subject" placeholder="Subject" required className="p-2 mb-4 w-full border border-gray-900 rounded placeholder:text-gray-900 text-[#EEBF04]" />
            <p className='text-gray-100 text-left'>Message</p>
            <textarea name="message" placeholder="Your Message" required className="p-2 mb-4 w-full h-32 border border-gray-900 rounded placeholder:text-gray-900 text-[#EEBF04]"></textarea>
            <button type="submit" className="bg-gradient-to-r from-[#F8FAFC] via-[#FACC15] to-[#00FFFF] text-[#020618] font-bold py-2 px-4 rounded cursor-pointer 
            hover:scale-105 transition-transform duration-500">Shoot</button>
          </div>
        </form>

        <ResponsiveToast />

        <div className="flex justify-center gap-6 mt-8">
            
            <a href="https://twitter.com/CBaya02" target="_blank" rel="noopener noreferrer">
                <FaXTwitter className="text-3xl text-[#020618] hover:text-gray-300 transition-transform duration-500 hover:scale-110" />
            </a>

            <a href="https://instagram.com/baya_caleb" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="text-3xl text-[#020618] hover:text-gray-300 transition-transform duration-500 hover:scale-110" />
            </a>

            <a href="https://linkedin.com/in/caleb-baya" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="text-3xl text-[#020618] hover:text-gray-300 transition-transform duration-500 hover:scale-110" />
            </a>
        </div>

        

        <p className='text-[#020618] mt-4 text-lg font-semibold'>
          <PhoneCall className="inline-block mr-2 hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300 cursor-pointer" />
          +254 740 481 871
        </p>


        <div className='mt-10 pb-12'>
            <p className='text-[#EEBF04] opacity-50 font-semibold'>{'\u00A9'} 2025. Made with passion by Caleb Baya. <br />All Rights Reserved.</p>
        </div>

    </section>
  )
}

export default Contact