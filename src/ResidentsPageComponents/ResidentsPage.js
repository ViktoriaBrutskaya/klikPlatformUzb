import React, { Component } from 'react'
import { Navigate } from "react-router-dom";
import { HeaderComponent } from '../HeaderComponents/Header'
import { ClientsListComponent } from './ClientsList';
import { GetClients } from '../api';
import "../styles/ResidentsPage.css"


export class ResidentsPageComponent extends Component {

    constructor(props) {
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state?.token || null,
            refresh: state?.refresh || null,
            curr_clients: [],
            all_clients: [],
            all_clients_filter: [],
            curr_page: 0,
            last_page: 0,
        }
    }

    CreateComponent = () => {
        GetClients(this.state.token, this.state.refresh).then(res => {
            if(res.status === 200) {
                this.setState({
                    all_clients: res.result,
                    all_clients_filter: res.result,
                    last_page: res.result.at(-1).page,
                    curr_page: 1
                })
                let curr_clients = res.result.filter(client => client.page === 1)
                this.setState({
                    curr_clients: curr_clients,
                })
                console.log(res.result)
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateComponent()
            } else {
                this.props.navigate("/")
            }
        })
    }

    componentDidMount() {
        if (!this.state.token || !this.state.refresh) {
            return;
        }
        this.CreateComponent()
    }

    onClickNavHandler = (e) => {
        if (e.target.id === "groups") {
            this.props.navigate("/groups", {state: {token: this.state.token, refresh: this.state.refresh}})
        }
    }

    onPagesClickHandler = (e) => {
        const page = Number(e.target.textContent)
        this.setState({
            curr_page: page,
        })
        let curr_clients = this.state.all_clients_filter.filter(client => client.page === page)
        this.setState({
            curr_clients: curr_clients,
        })
    }

    onFilterClick = () => {
        document.getElementById("notWritten").checked = false
        document.getElementById("notChecked").checked = false
        
        let curr_clients = this.FilterByDate(this.state.all_clients)
        for (let i = 0; i < curr_clients.length; i++) {
            curr_clients[i].page = Math.ceil(i / 50) === 0 ? 1 : Math.ceil(i / 50)
        }

        this.setState({
            all_clients_filter: curr_clients,
            curr_page: 1,
            last_page: curr_clients.at(-1) ? curr_clients.at(-1).page : 1
        })

        let curr_clients_1 = curr_clients.filter(client => client.page === 1)
        this.setState({
            all_clients_filter: curr_clients,
            curr_clients: curr_clients_1
        })
    }

    FilterByDate = (clients) => {
        let start = document.getElementById("startDate").value
        if (start.length === 0){
            start = "2000-01-01"
        }
        const startDateObj = new Date(start);

        let end = document.getElementById("endDate").value
        if (end.length === 0){
            end = "2100-01-01"
        }
        const endDateObj = new Date(end);

        let curr_clients = clients.filter(client => 
            new Date(client.study_start_date) >= startDateObj && new Date(client.study_start_date) <= endDateObj)
            .map(client => ({...client}))
        return curr_clients
    }

    onResetFilterClick = () => {
        document.getElementById("startDate").value = ""
        document.getElementById("endDate").value = ""
        let a = [{name: 1}, {name: 3}]
        let b = a.filter(o => o.name === 1)
        b[0].name = 5
        let curr_clients = this.state.all_clients.filter(client => client.page === 1)
        this.setState({
            all_clients_filter: this.state.all_clients,
            curr_clients: curr_clients,
            curr_page: 1,
            last_page: this.state.all_clients.at(-1).page
        })
    }

    onCheckboxClick = () => {
        const notWrittenStatus = document.getElementById("notWritten").checked
        const notCheckedStatus = document.getElementById("notChecked").checked
        if (notWrittenStatus || notCheckedStatus) {
            let curr_clients = []
            if (notWrittenStatus && notCheckedStatus) {
                curr_clients = this.state.all_clients.filter(client =>
                client.is_added != notWrittenStatus && client.is_verified != notCheckedStatus)
                .map(client => ({...client}))
            } else {
                curr_clients = this.state.all_clients.filter(client =>
                    (notWrittenStatus && client.is_added != notWrittenStatus) || (notCheckedStatus && client.is_verified != notCheckedStatus))
                    .map(client => ({...client}))
            }
            curr_clients = this.FilterByDate(curr_clients)
            
            for (let i = 0; i < curr_clients.length; i++) {
                curr_clients[i].page = Math.ceil(i / 50) === 0 ? 1 : Math.ceil(i / 50)
            }

            this.setState({
                all_clients_filter: curr_clients,
                curr_page: 1,
                last_page: curr_clients.at(-1) ? curr_clients.at(-1).page : 1
            })

            let curr_clients_1 = curr_clients.filter(client => client.page === 1)
            this.setState({
                all_clients_filter: curr_clients,
                curr_clients: curr_clients_1
            })
        } else {
            this.onFilterClick()
        }
    }


    render() {
        if (!this.state.token || !this.state.refresh) {
            return <Navigate to="/" replace />;
        }
        return (
            <div>
                <HeaderComponent token={this.state.token} refresh={this.state.refresh} active="resumes"/>
                <section id="filters">
                    <nav>
                        <ul onClick={this.onClickNavHandler}>
                            <li id="groups">Группы</li>
                            <li id="residents" className='activeFilter'>Резиденты</li>
                        </ul>
                    </nav>
                    <section id="dateFilter">
                        <div id="dateInputs">
                            <label>Дата начала обучения</label>
                            <div>
                                <input id="startDate" type="date"/>
                                <label>—</label>
                                <input id="endDate" type="date"/>
                            </div>
                            <button id="resetFilterButton" onClick={this.onResetFilterClick}>Сбросить</button>
                        </div>
                        <button id="filterButton" onClick={this.onFilterClick}>Фильтровать</button>
                    </section>
                    <section id="checkboxes">
                        <div>
                            <input type="checkbox" id="notWritten" name="notWritten" onClick={this.onCheckboxClick}/>
                            <label htmlFor="notWritten">Только не написанные</label>
                        </div>
                        <div>
                            <input type="checkbox" id="notChecked" name="notChecked" onClick={this.onCheckboxClick}/>
                            <label htmlFor="notChecked">Только не проверенные</label>
                        </div>
                    </section>
                </section>
                <ClientsListComponent nav_clients={this.state.all_clients_filter} display_clients={this.state.curr_clients} group_id={undefined}
                withoutGroup={true}
                token={this.state.token} refresh={this.state.refresh} navigate={this.props.navigate}/>
                <div id="pages">
                    <ul onClick={this.onPagesClickHandler}>
                        {Array.from({ length: this.state.last_page }, (_, i) => i + 1).map(p => {
                            if (p === this.state.curr_page) {
                                return <li key={p} className="num active">{p}</li>
                            }
                            else if (p === 1) {
                                return <li key={p} className="num">{p}</li>
                            }
                            else if ((this.state.curr_page === 1 || this.state.curr_page === 2) && p < 5) {
                                return <li key={p} className="num">{p}</li>
                            }
                            else if (this.state.curr_page <= this.state.last_page - 4 
                                && (p === this.state.curr_page - 1 || p === this.state.curr_page + 1)) {
                                return <li key={p} className="num">{p}</li>
                            } 
                            else if (this.state.curr_page > this.state.last_page - 4 && p > this.state.last_page - 5) {
                                return <li key={p} className="num">{p}</li>
                            }
                            else if (p > this.state.last_page - 2) {
                                return <li key={p} className="num">{p}</li>
                            }
                            else if ((p === 5 && (this.state.curr_page === 1 || this.state.curr_page === 2)) 
                                || p === this.state.curr_page - 2 || p === this.state.curr_page + 2
                                || (this.state.curr_page > this.state.last_page - 5 && p > this.state.last_page - 6)) {
                                return <li key={p} className="dotes">...</li>
                            }
                            return <li key={p} className="disabledPage"></li>
                        })}
                    </ul>
                </div>
            </div>
        )
    }
}