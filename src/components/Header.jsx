import React from "react"
import { Link } from "react-router-dom";
import "./Header.css"
import logo from '../assets/logo.png';


export default function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <img src={logo} alt="Logo de Worklang" className="header-logo" />
                <h1 className="header-title">WorkLang</h1>
            </div>
            <nav>
                <Link to="/quienesSomos">
                    <button className="nav-button">Quienes Somos</button>
                </Link>
                <Link to="/login">
                    <button className="nav-button">Iniciar sesión</button>
                </Link>
                <Link to="/register">
                    <button className="nav-button">Registrarse</button>
                </Link>

            </nav>
        </header>
    )
}