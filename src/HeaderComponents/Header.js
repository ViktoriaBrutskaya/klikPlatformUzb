import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import headerLogo from "../img/headerLogo.png"
import "../styles/Header.css"

export function HeaderComponent (props) {
    const navigate = useNavigate()

    // useEffect(() => {
    //     // document.getElementsByClassName('active')[0].classList.remove('active')
    //     document.getElementById(props.active).classList.add('active')
    //     document.getElementById(props.active + "2").classList.add('active')
    // }, [props.active]);

    const isActive = (id) => props.active === id ? "active" : "";

    const NavigateToModules = () => {
        navigate("/modules", {state: {token: props.token, refresh: props.refresh}})
    }

    const NavigateToResumes = () => {
        navigate("/groups", {state: {token: props.token, refresh: props.refresh}})
    }

    const openMenuClickHandler = () => {
        document.getElementById("menuButton").classList.toggle('change')
        if(document.getElementById("menu").style.display === "none") {
            document.getElementById("menu").style.display = "flex"
        } else {
            document.getElementById("menu").style.display = "none"
        }
    }

    return(
        <div>
            <header>
                <img src={headerLogo} alt="logo"/>
                <nav>
                    <ul>
                        <li className={isActive("modules")} id="modules" onClick={NavigateToModules}>Модули</li>
                        <li className={isActive("resumes")} id="resumes" onClick={NavigateToResumes}>Резюме</li>
                        <li className={isActive("reviews")} id="reviews">Отзывы</li>
                        <li className={isActive("klikmarket")} id="klikmarket">KLiKмаркет</li>
                        <li className={isActive("account")} id="account">Кабинет</li>
                    </ul>
                    <div id="menuButton" onClick={openMenuClickHandler}>
                        <hr id="line1"></hr>
                        <hr id="line2"></hr>
                        <hr id="line3"></hr>
                    </div>
                </nav>
            </header>
            <ul id="menu" style={{"display": "none"}}>
                <li className={isActive("modules")} id="modules2" onClick={NavigateToModules}>Модули</li>
                <li className={isActive("resumes")} id="resumes2" onClick={NavigateToResumes}>Резюме</li>
                <li className={isActive("reviews")} id="reviews2">Отзывы</li>
                <li className={isActive("klikmarket")} id="klikmarket2">KLiKмаркет</li>
                <li className={isActive("account")} id="account2">Кабинет</li>
            </ul>
        </div>
    )
}