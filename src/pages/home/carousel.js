import deskImg1 from "../../assets/images/desktop-image-hero-1.jpg";
import deskImg2 from "../../assets/images/desktop-image-hero-2.jpg";
import deskImg3 from "../../assets/images/desktop-image-hero-3.jpg";

import mobileImg1 from "../../assets/images/mobile-image-hero-1.jpg";
import mobileImg2 from "../../assets/images/mobile-image-hero-2.jpg";
import mobileImg3 from "../../assets/images/mobile-image-hero-3.jpg";


const deviceBreakpoint = 769;


const desktopSlides = [deskImg1,deskImg2,deskImg3];
const mobileSlides = [mobileImg1,mobileImg2, mobileImg3];

function carousel(viewport, index){

    if(viewport < deviceBreakpoint){
        return mobileSlides[index];
        console.log(viewport);
    }
    
    console.log(viewport);
    return desktopSlides[index];

}


export default carousel;