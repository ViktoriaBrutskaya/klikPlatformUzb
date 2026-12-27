import React, { Component } from 'react'
import "../styles/ClientList.css"
import "../styles/loader.css"
import statusOk from "../img/status_ok.png"
import statusCross from "../img/status_cross.png"


export class ClientsListComponent extends Component {

    constructor(props) {
        super(props)
        this.state = {
            is_loading: true
        }
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({
                is_loading: false
            })
        }, 4500)
    }

    onClientClickHandler = (e, client) => {
        this.props.navigate("/groups/residents/profile", {state: {token: this.props.token, refresh: this.props.refresh,
        group_id: this.props.group_id,
        clients: this.props.nav_clients, curr_client: client.id,
        from_groups: !this.props.withoutGroup}})
    }

    render() {
        return(
            <div>
                <table id="clientTableHeader">
                    <thead>
                        <tr>
                            <th className="tdName">Резидент</th>
                            {this.props.withoutGroup ? <th className="tdGroup">Группа</th> : <></>}
                            <th className="tdEmpty"></th>
                            <th className="tdResume">Резюме</th>
                            <th className="tdStatus">Статус</th>
                            <th className="tdReview">Отзыв</th>
                        </tr>
                    </thead>
                </table>
                { this.props.display_clients.length === 0 ? this.state.is_loading ?
                    <div id="loader"></div> : <p id="notFound">Не найдено</p> : <></>}
                <div id="clientsTable">
                    <table>
                        <tbody>
                            {this.props.display_clients.map(client => (
                                <tr id={client.id} key={client.id} onClick={(e) => this.onClientClickHandler(e, client)}>
                                    <td className="tdName">{client.student_name}</td>
                                    {this.props.withoutGroup ? <td className="tdGroup">{client.group_name.split('-')[0]}</td> : <></>}
                                    {this.props.withoutGroup ? <td className="tdEmpty"></td> : <td className="tdEmptyWithouGroup"></td>}
                                    <td className="tdResume">{client.is_added ? <img src={statusOk} alt="есть"/> : <img src={statusCross} alt="нет"/>}</td>
                                    <td className="tdStatus">{client.is_verified ? <img src={statusOk} alt="есть"/> : <img src={statusCross} alt="нет"/>}</td>
                                    <td className="tdReview">{client.is_review_exist ? <img src={statusOk} alt="есть"/> : <img src={statusCross} alt="нет"/>}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}