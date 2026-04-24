import {use, useEffect, useState} from 'react'
import desktopheroImg1 from '../../assets/images/desktop-image-hero-1.jpg';
import desktopheroImg2 from '../../assets/images/desktop-image-hero-2.jpg';
import desktopheroImg3 from '../../assets/images/desktop-image-hero-3.jpg';
import mobileheroImg1 from '../../assets/images/mobile-image-hero-1.jpg';
import mobileheroImg2 from '../../assets/images/mobile-image-hero-2.jpg';
import mobileheroImg3 from '../../assets/images/mobile-image-hero-3.jpg';
import arrowIcon from '../../assets/images/icon-arrow.svg';
import leftAngleIcon from '../../assets/images/icon-angle-left.svg';
import rightAngleIcon from '../../assets/images/icon-angle-right.svg';
import carousel from './carousel';
import { useNavigate } from 'react-router';

function HomeHeroSection() {

    const navigate = useNavigate();
    const [index, setIndex] = useState(0);
    const [viewport, setViewport] = useState(()=>{window.innerWidth})
    const [renderImage, setRenderImage] = useState(carousel(viewport, index));


    console.log(index);
    console.log(viewport);

    useEffect(()=>{
        setViewport(window.innerWidth);
        setRenderImage(carousel(viewport, index));
    },[index, viewport])


    function increaseIndex(){
        console.log("increasing Index");
        if(index===2) setIndex(0);
        else{
            setIndex(prev=> prev + 1);
        }
        
        console.log(index);
        carousel(viewport, index);
    }
    function decreaseIndex(){
        console.log("decreasing Index");
        console.log(index);
        if(index===0) setIndex(2);
        else setIndex(prev=> prev - 1);
    }


    return (
        <section className='home-hero-section flex flex-col sm:flex-row justify-center items-center'>
            <div className='hero-image w-full sm:w-[60%] self-stretch flex'>
                <img className='w-full' src={renderImage} alt="" />
            </div>


            <div className='hero-text self-stretch w-full sm:w-[40%] relative flex  flex-col justify-center items-center gap-4'>

                <div className="wrapper p-12 flex  flex-col justify-center items-start gap-4 sm:mb-5">
                    <h2 className='text-3xl font-bold'>Discover innovative ways to decorate</h2>
                    <p className='text-gray-600'>
                        We provide unmatched quality, comfort, and style for property owners across the country.
                        Our experts combine form and function in bringing your vision to life. Create a room in your
                        own style with our collection and make your property a reflection of you and what you love.
                    </p>
                    <button className='uppercase flex flex-row justify-between items-center gap-3 cursor-pointer transform transition-all duration-200 ease-in-out hover:bg-gray-400 hover:p-4'
                    onClick={()=>{
                        navigate("/shop")
                    }}
                    >
                        <span className='tracking-[.5rem]'>Shop now</span> 
                        <img src={arrowIcon} alt="" />
                    </button>
                </div>
                
                <div className='carousel-btns bg-black flex flex-row justify-center items-center absolute top-0 right-0 -translate-y-full  sm:bottom-0 sm:left-0 sm:top-auto sm:right-auto sm:translate-y-0 '>
                    <button className='left-btn px-4 py-2 flex flex-row justify-center items-center transform transition-all duration-200 ease-in-out hover:bg-gray-700 cursor-pointer '
                    onClick={()=>decreaseIndex()}
                    >
                        <img src={leftAngleIcon} alt="" />
                    </button>
                    <button className='right-btn px-4 py-2 flex flex-row justify-center items-center transform transition-all duration-200 ease-in-out hover:bg-gray-700 cursor-pointer'
                    onClick={()=>increaseIndex()}
                    >
                        <img src={rightAngleIcon} alt="" />
                    </button>
                </div>

            </div>
        </section>
    )
}

export default HomeHeroSection
