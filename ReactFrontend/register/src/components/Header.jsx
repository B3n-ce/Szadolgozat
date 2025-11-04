import React, { useState, useEffect } from "react"

export default function Navbar() {
    return (
        <header className="header">
            <div className="header-content">
                <div className="logo">
                    <a href="/">
                        <img src="/media/FreddyLogo.png" alt="Frederic" />
                    </a>
                </div>
            </div>
        </header>
    )
}