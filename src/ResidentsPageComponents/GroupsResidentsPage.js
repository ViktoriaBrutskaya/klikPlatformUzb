import React, { Component } from 'react'
import { Navigate } from "react-router-dom";
import { HeaderComponent } from '../HeaderComponents/Header';
import { ClientsListComponent } from './ClientsList';
import "../styles/ResidentsPage.css"
import { GetGroupClients } from '../api';

export class GroupsResidentsPageComponent extends Component {
    constructor(props){
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state?.token || null,
            refresh: state?.refresh || null,
            group_id: state?.group_id || null,
            group_name: state?.group_name || null,
            clients: []
        }
    }

    componentDidMount() {
        if (!this.state.token || !this.state.refresh) {
            return;
        }
        this.FillClientsList()
    }

    FillClientsList = () => {
        GetGroupClients(this.state.token, this.state.refresh, this.state.group_id).then(res => {
            if(res.status === 200) {
                this.setState({
                    clients: res.result
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.FillClientsList()
            } else {
                this.props.navigate("/")
            }
        })
    } 

    BackToGroups = () => {
        this.props.navigate("/groups", {state: {token: this.state.token, refresh: this.state.refresh}})
    }

    render() {
        // if (!this.state.token || !this.state.refresh) {
        //     return <Navigate to="/" replace />;
        // }
        return (
            <div>
                <HeaderComponent token={this.state.token} refresh={this.state.refresh} active="resumes"/>
                <button onClick={this.BackToGroups} id="goBack">
                    <i className="arrow"></i>
                    <p>К списку групп</p>
                </button>
                <p id="groupName">{this.state.group_name.split(' ')[0] + " "}<b>{this.state.group_name.split(' ')[1] + " " + this.state.group_name.split(' ')[2]}</b></p>
                <ClientsListComponent display_clients={this.state.clients} nav_clients={this.state.clients} getGroupName={this.state.group_name} group_id={this.state.group_id}
                withoutGroup={false}
                token={this.state.token} refresh={this.state.refresh} navigate={this.props.navigate}/>
            </div>
        )
    }
}