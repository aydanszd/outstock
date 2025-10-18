import React from "react";
import Header from "./Header";
import Main from "./main";
import ProductCart from "./ProductCart"
import Footer from "./Footer"
const Layout = ({ children }) => {
    return (
        <div>
            <Header />
            <Main/>
            <ProductCart/>
            <main>
                {children}
            </main>
            <Footer/>
        </div>
    )
}

export default Layout;