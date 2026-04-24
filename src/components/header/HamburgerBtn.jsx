import {useState} from 'react'
import {NavLink} from 'react-router'

function HamburgerBtn() {

    const [btnClicked, setBtnClicked] = useState(false);

    const handleBtnClick = ()=>{
        console.log(btnClicked);
        setBtnClicked(!btnClicked);
    }

    return (
        <div className={`mobile-nav-bar-btn-wrapper fixed top-0 left-0 right-0 ${btnClicked? "bg-white":""} flex flex-row justify-start items-center h-10 px-2 py-6`}>


            <button className='cursor-pointer p-2 rounded hover:shadow-lg transform transition-all duration-200 ease-in-out'
            onClick={()=>handleBtnClick()}
            >
                <div className='relative  h-4 w-6 '>
                <span className={`inline-block h-0.5 w-full bg-gray-600 absolute top-0 left-0 transform transition-all duration-200 ease-in-out ${btnClicked? "top-[50%] translate-y-[-50%] rotate-45":""} `}></span>
                <span className={`h-0.5 w-full bg-gray-600 absolute left-0 top-[50%] translate-y-[-50%] ${btnClicked? "hidden":"inline-block"}`}></span>
                <span className={`transform transition-all duration-200 ease-in-out inline-block h-0.5 w-full bg-gray-600 absolute left-0 bottom-0 ${btnClicked? " bottom-[50%] translate-y-[50%] -rotate-45":""}`}></span>
                </div>
            </button>

            
            <ul className={`${btnClicked?"flex":"hidden"} flex-row justify-center items-center gap-4 text-gray-900 mobile-nav-bar ml-5`}>
                    <li className='cursor-pointer mobile-navbar text-shadow-md  relative p-1'>
                        <NavLink to="/" className={({isActive,_})=> isActive ?"menu-link-item-active": ""}>
                            Home
                        </NavLink> 
                    </li>
                    <li className='cursor-pointer mobile-navbar text-shadow-md  relative p-1'>
                        <NavLink to="/shop" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                            Shop
                        </NavLink> 
                    </li>
                    <li className='cursor-pointer mobile-navbar text-shadow-md  relative p-1' >
                        <NavLink to="/about" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                            About
                        </NavLink> 
                    </li>
                    <li className='cursor-pointer mobile-navbar text-shadow-md  relative p-1' >
                        <NavLink to="/contact" className={({isActive,_})=> isActive ? "menu-link-item-active": ""}>
                            Contact
                        </NavLink> 
                    </li>
            </ul>
            
        </div>
    )
}

export default HamburgerBtn
