import React from 'react'
import logo from '../../assets/images/logo.svg'
import { Link, NavLink} from 'react-router'
import fbIcon from "../../assets/images/icon-facebook.svg";
import xIcon from "../../assets/images/icon-x.svg";
import instaIcon from "../../assets/images/icon-instagram.svg";
import pinterestIcon from "../../assets/images/icon-pinterest.svg";



function Footer() {
    return (
        <footer className='flex flex-col justify-start items-center'>
                <div className='wrapper p-10 w-full text-center bg-gray-200 flex flex-col justify-start items-center sm:flex-row sm:justify-center sm:items-start gap-20'>
                    <div className='logo px-6 py-4 rounded cursor-pointer bg-gray-300 transform transition-all duration-200 ease-in-out hover:scale-110 hover:bg-gray-400'>
                        <Link to="/">
                            <img src={logo} alt="" />
                        </Link>
                    </div>
                    
                    <ul className='text-gray-500 flex flex-col justify-start items-center sm:items-start'>
                            <li className='footer-menu cursor-pointer relative p-1'>
                                <NavLink to="/" className={({isActive,_})=> isActive ?"menu-link-item-active": ""}>
                                    Home
                                </NavLink> 
                            </li>
                            <li className='footer-menu cursor-pointer relative p-1'>
                                <NavLink to="/shop" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                    Shop
                                </NavLink> 
                            </li>
                            <li className='footer-menu cursor-pointer relative p-1' >
                                <NavLink to="/about" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                    About
                                </NavLink> 
                            </li>
                            <li className='footer-menu cursor-pointer relative p-1' >
                                <NavLink to="/contact" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                    Contact
                                </NavLink> 
                            </li>
                    </ul>
                    
                    <ul className='social-media-links flex flex-row justify-start items-start gap-4 mt-2'>
                        <li className='cursor-pointer transform hover:scale-120 transition-all duration-200 ease-in-out'>
                            <Link to="https://www.facebook.com/" target='_blank' rel='noopener noreferrer'>
                                    <img src={fbIcon} alt="fb-icon" />
                            </Link>
                        </li>
                        <li className='cursor-pointer transform hover:scale-120 transition-all duration-200 ease-in-out'>
                            <Link to="https://x.com/" target='_blank' rel='noopener noreferrer'>
                                    <img src={xIcon} alt="x-icon" />
                            </Link>
                        </li>
                        <li className='cursor-pointer transform hover:scale-120 transition-all duration-200 ease-in-out'>
                            <Link to="https://www.instagram.com/accounts/login/" target='_blank' rel='noopener noreferrer'>
                                    <img src={instaIcon} alt="instagram-icon" />
                            </Link>
                        </li>
                        <li className='cursor-pointer transform hover:scale-120 transition-all duration-200 ease-in-out'>
                            <Link to="https://www.pinterest.com/login/" target='_blank' rel='noopener noreferrer'>
                                    <img src={pinterestIcon} alt="pinterest-icon" />
                            </Link>
                        </li>
                    </ul>

                </div>
                
                <p className='bg-gray-500 text-gray-300 w-full text-center  justify-self-end'>
                &copy; {new Date().getFullYear()} <span className="company-name lowercase font-bold tracking-[4px]" >room</span>. All rights reserved.
                </p>
        </footer>
    )
}

export default Footer
