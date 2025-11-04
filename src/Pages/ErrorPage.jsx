import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <Navbar/>
            <div className='flex items-center justify-center flex-col vh-100 my-10'>
                <img src="/error-404.png" alt="" />
                <h2 className='font-bold text-3xl'>Oops, page not found</h2>
                <Link to={'/'}> <button className='btn my-5 text-white w-40 bg-linear-65 from-[#632EE3] to-[#8A50ED]'>Go Back</button></Link>

            </div>
            <Footer/>
        </div>
    );
};

export default ErrorPage;