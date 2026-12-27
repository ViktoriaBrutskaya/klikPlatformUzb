import React, { Component } from 'react'
import "../styles/GroupsList.css"
import "../styles/loader.css"


export class GroupsListComponent extends Component {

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
        }, 3500)
    }

    GroupItemClickHandler = (e) => {
        const group = e.currentTarget
        const group_id = group.id
        const group_name = group.querySelector(".tdGroupName").textContent
        this.props.openGroup(group_id, group_name)
    }

    render() {
        return(
            <div id="GroupsList" className={this.props.isOpen ? "open" : ""}>
                <table id="groupTableHeader">
                    <thead>
                        <tr>
                            <th className="tdGroupName">Группа</th> 
                            <th className="tdEmpty"></th>                        
                            <th className="tdWritten">Написано</th>
                            <th className="tdVerified">Проверено</th>
                        </tr>
                    </thead>
                </table>
                { this.props.groups.length === 0 ? this.state.is_loading ?
                    <div id="loader"></div> : <p id="notFound">Не найдено</p> : <></>}
                <div id="groupsTable">
                    <table>
                        <tbody>
                            {this.props.groups.map(g => (
                                <tr id={g.id} key={g.id} onClick={this.GroupItemClickHandler}>
                                    <td className="tdGroupName">{g.name.split('-')[0]}</td>
                                    <td className="tdEmpty"></td>
                                    <td className="tdWritten">{g.resumes_written_count}/{g.total_students}</td>
                                    <td className="tdVerified">{g.resumes_verified_count}/{g.total_students}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}