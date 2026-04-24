
import React from 'react'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/images/logo.svg'
import HamburgerBtn from './HamburgerBtn'

function Header() {
    return (
        <nav className='flex flex-row justify-start items-center px-8 py-4 fixed lowercase z-10000000'>
            <div className="wrapper sm:hidden"><HamburgerBtn/></div>
            
            <div className='logo flex flex-row justify-center items-center ml-8 mt-0.5' >
                <Link to="/">
                    <img src={logo} alt="" />
                </Link>
            </div>
            <div className='menu-links ml-8 hidden sm:flex'>
                <ul className='flex flex-row justify-center items-center gap-4 text-white '>
                        <li className='cursor-pointer text-shadow-md  relative p-1'>
                            <NavLink to="/" className={({isActive,_})=> isActive ?"menu-link-item-active": ""}>
                                Home
                            </NavLink> 
                        </li>
                        <li className='cursor-pointer text-shadow-md  relative p-1'>
                            <NavLink to="/shop" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                Shop
                            </NavLink> 
                        </li>
                        <li className='cursor-pointer text-shadow-md  relative p-1' >
                            <NavLink to="/about" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                About
                            </NavLink> 
                        </li>
                        <li className='cursor-pointer text-shadow-md  relative p-1' >
                            <NavLink to="/contact" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                                Contact
                            </NavLink> 
                        </li>
                </ul>
            </div>
        </nav>
    )
}

export default Header
