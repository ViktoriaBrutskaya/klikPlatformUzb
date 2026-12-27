import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { AvailableModulesPageComponent } from './AvailableModulesPage';

export function AvailableModulesPageRouterComponent(props) {
    const navigate = useNavigate();
    const location = useLocation()
    return (
        <AvailableModulesPageComponent navigate={navigate} location={location}/>
    )
}