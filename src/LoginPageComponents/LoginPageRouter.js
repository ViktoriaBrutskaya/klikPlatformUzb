import React from 'react'
import { useNavigate } from 'react-router-dom';
import { LoginPageComponent } from './LoginPage';

export function LoginPageRouterComponent(props) {
    const navigate = useNavigate()
    return (
        <LoginPageComponent navigate={navigate}/>
    )
}