import React from 'react'
import aboutImgDark from '../../assets/images/image-about-dark.jpg';
import aboutImgLight from '../../assets/images/image-about-light.jpg';

function HomeAboutFurnitureSection() {
    return (
        <section className="about-furniture-section flex flex-col sm:flex-row justify-center items-center w-full">
            <div className='w-full sm:w-[30%] self-stretch flex'>
                <img className='w-full' src={aboutImgDark} alt="" />
            </div>
            <div className='w-full sm:w-[40%] about-furniture-text p-8 flex flex-col justify-center items-start gap-3 xl:p-14'>
                <h3 className='text-2xl font-bold'>
                    About our furniture
                </h3>
                <p className='text-gray-600 text-xs '>
                    Our multifunctional collection blends design and function to suit your individual taste.
                    Make each room unique, or pick a cohesive theme that best express your interests and what
                    inspires you. Find the furniture pieces you need, from traditional to contemporary styles
                    or anything in between. Product specialists are available to help you create your dream space.    
                </p>
            </div>
            <div className='w-full sm:w-[30%] self-stretch flex'>
                <img className='w-full ' src={aboutImgLight} alt="" />
            </div>
        </section>
    )
}

export default HomeAboutFurnitureSection
