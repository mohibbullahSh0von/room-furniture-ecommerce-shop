import {Header, Footer} from "./index";
import {Outlet} from "react-router";


function Layout({children}) {
    return (
        <div className="min-h-screen flex flex-col ">
            <Header/>
                <div className="wrapper flex-grow">
                    <Outlet/>
                </div>
            <Footer/>
        </div>
    )
}

export default Layout
