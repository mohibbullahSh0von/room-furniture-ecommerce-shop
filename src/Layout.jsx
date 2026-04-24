import {Header, Footer} from "./index";
import {Outlet} from "react-router";


function Layout({children}) {
    return (
        <>
            <Header/>
                <Outlet/>
            <Footer/>
        </>
    )
}

export default Layout
