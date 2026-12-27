import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { GroupsResidentsPageComponent } from './GroupsResidentsPage';

export function GroupResidentsPageRouterComponent(props) {
    const navigate = useNavigate();
    const location = useLocation()
    return (
        <GroupsResidentsPageComponent navigate={navigate} location={location}/>
    )
}