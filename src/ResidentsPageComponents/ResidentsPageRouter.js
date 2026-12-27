import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { ResidentsPageComponent } from './ResidentsPage';

export function ResidentsPageRouterComponent(props) {
    const navigate = useNavigate();
    const location = useLocation()
    return (
        <ResidentsPageComponent navigate={navigate} location={location}/>
    )
}