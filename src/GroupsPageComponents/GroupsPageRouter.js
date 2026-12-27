import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { GroupsPageComponent } from './GroupsPage';

export function GroupsPageRouterComponent(props) {
    const navigate = useNavigate();
    const location = useLocation()
    return (
        <GroupsPageComponent navigate={navigate} location={location}/>
    )
}