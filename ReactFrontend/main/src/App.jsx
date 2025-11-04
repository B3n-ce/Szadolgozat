import React from "react"
import Navbar from "./components/Navbar"
import Main from "./components/Main"
import Footer from "./components/Footer"
import About from "./components/About"

export default function App() {
    return (
        <div>
            <div className="background-container">
                <Navbar />
                <Main />
            </div>
            <div>
                <About />
                <Footer />
            </div>
        </div>
    )
}