import React, {Component} from 'react'
import { GroupsListComponent } from './GroupsList';
import "../styles/GroupCalendar.css";

export class GroupsCalendarComponent extends Component {
    constructor(props){
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state.token,
            refresh: state.refresh,
            groups: {
                "mon": [],
                "tue": [],
                "wed": [],
                "thur": [],
                "sat": [],
                "sun": []
            },
            
            openDay: null
        }
    }

    onOpenGroupClick = (e) => {
        const group_name = e.target.closest('div').querySelector('.groupName').textContent
        // this.props.navigate("/groups/residents", {state: {token: this.state.token, refresh: this.state.refresh,
        //     group_id: e.target.id, group_name: group_name
        // }})
        this.OpenGroupPage(e.target.id, group_name)
    }

    OpenGroupPage = (id, name) => {
        this.props.navigate("/groups/residents", {state: {token: this.state.token, refresh: this.state.refresh,
            group_id: id, group_name: name
        }})
    }

    onDayClick = (day) => {
        this.setState({
            openDay: this.state.openDay === day ? null : day
        })
    }

    render(){
        return(
            <div>
            <div id="calendar">
                <div className="dayCard">
                    <h3>ПН</h3>
                    {this.props.groups.mon.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
                <div className="dayCard">
                    <h3>ВТ</h3>
                    {this.props.groups.tue.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
                <div className="dayCard">
                    <h3>СР</h3>
                    {this.props.groups.wed.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
                <div className="dayCard">
                    <h3>ЧТ</h3>
                    {this.props.groups.thur.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
                <div className="dayCard">
                    <h3>СБ</h3>
                    {this.props.groups.sat.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
                <div className="dayCard">
                    <h3>ВС</h3>
                    {this.props.groups.sun.map(g => (
                        <div key={g.id} className='info'>
                            <p className="groupName">{g.name.split('-')[0]}</p>
                            <section>
                                <p>Написано {g.resumes_written_count}/{g.total_students}</p>
                                <p>Проверено {g.resumes_verified_count}/{g.total_students}</p>
                            </section>
                            <button id={g.id} onClick={this.onOpenGroupClick}>Открыть</button>
                        </div>
                    ))}
                </div>
            </div>
            <div id="calendarMobile">
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("mon")}>ПН</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "mon"}
                    groups={this.props.groups.mon} openGroup={this.OpenGroupPage}/>
                </div>
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("tue")}>ВТ</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "tue"}
                    groups={this.props.groups.tue} openGroup={this.OpenGroupPage}/>
                </div>
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("wed")}>СР</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "wed"} 
                    groups={this.props.groups.wed} openGroup={this.OpenGroupPage}/>
                </div>
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("thur")}>ЧТ</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "thur"} 
                    groups={this.props.groups.thur} openGroup={this.OpenGroupPage}/>
                </div>
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("sat")}>СБ</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "sat"} 
                    groups={this.props.groups.sat} openGroup={this.OpenGroupPage}/>
                </div>
                <div className="dayCard">
                    <h3 onClick={() => this.onDayClick("sun")}>ВС</h3>
                    <GroupsListComponent isOpen={this.state.openDay === "sun"} 
                    groups={this.props.groups.sun} openGroup={this.OpenGroupPage}/>
                </div>
            </div>
            </div>
        )
    }
}