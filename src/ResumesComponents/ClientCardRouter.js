import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { ClientCardComponent } from './ClientCard';

export function ClientCardRouterComponent(props) {
    const navigate = useNavigate();
    const location = useLocation()
    return (
        <ClientCardComponent navigate={navigate} location={location}/>
    )
}