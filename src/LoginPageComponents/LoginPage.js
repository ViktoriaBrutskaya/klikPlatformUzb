import React, {Component} from 'react'
import "../styles/LoginPage.css"
import logo from "../img/logo.png"
import lines from "../img/lines.png"           
import wave from "../img/wave.png"             
import circles from "../img/circules.png"      
import codeTag from "../img/code_tag.png"


import {Login} from '../api'


export class LoginPageComponent extends Component {
    constructor() {
        super()
        this.state = {
            numberPhone: "+998",
            error: ""
        }
    }

    ChangePhoneInputHandler = (e) => {
        this.setState({
            numberPhone: e.target.value.replace(/[a-zA-Z]/g, "").replace(/[\u0400-\u04FF]/g, '')
        })
    }

    ButtonClickHandler = (e) => {
        e.preventDefault()
        const numberPhone = this.state.numberPhone
        Login(numberPhone).then(res => {
            if(res.result === null) {
                this.setState({
                    error: "Пользователь не найден"
                })
            } else {
                // sessionStorage.setItem("user_id", res.result.id)
                // sessionStorage.setItem("user_branch", res.result.branch)
                sessionStorage.setItem("is_senior", res.result.is_senior)
                this.props.navigate("/modules", {state: {token: res.result.token, refresh: res.result.refresh}})
            }
        }
        )
    }

    EnterClickHandler = (e) => {
        if (e.key === 'Enter') {
            this.ButtonClickHandler()
        }
    }

    render() {
        return (
            <div id="loginBg">

                <div className="decorations">
                
                    {/* штучки сверху */}
                    <img src={lines} className="decor-top-left" alt="lines" />
                    <img src={codeTag} className="decor-tablet-top-left" alt="code" />
                    <img src={wave} className="decor-top-right" alt="wave" />

                    {/* штучки снизу */}
                    <img src={circles} className="decor-bottom-left" alt="circles" />
                    <img src={codeTag} className="decor-bottom-right" alt="code" />
                    <img src={lines} className="decor-tablet-bottom" alt="lines" />
                    <img src={circles} className="decor-phone-bottom" alt="circles" />
                </div>

                <section id="loginHeader">
                    <img src={logo} alt="logo"/>
                    <p>АВТОРИЗАЦИЯ</p>
                </section>
                <form id="loginForm" onSubmit={this.ButtonClickHandler}>
                    <label>Дай номерочек:</label>
                    <input type="tel" required value={this.state.numberPhone} onChange={this.ChangePhoneInputHandler}></input>
                    <p id="errorText">{this.state.error}</p>
                    <button type="submit">Вход</button>
                </form>
                
            </div>
        )
    };
}