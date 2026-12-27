import React, {Component} from 'react'
import { Navigate } from "react-router-dom";
import { HeaderComponent } from '../HeaderComponents/Header'
import { GroupsCalendarComponent } from './GroupsCalendar'
import arrow from "../img/select_img.png"
import {GetGroups, GetBranches, GetBranchLocations} from '../api'
import "../styles/Filters.css"

export class GroupsPageComponent extends Component {
    constructor(props) {
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state?.token || null,
            refresh: state?.refresh || null,
            branches: [{id: -1, name: "Все"}],
            locations: [{id: -1, name: "Все"}],
            curr_groups: {
                "mon": [],
                "tue": [],
                "wed": [],
                "thur": [],
                "sat": [],
                "sun": []
            },
            all_groups: {}
        }
    }

    CreateDayGroupsObj = () => {
        GetGroups(this.state.token, this.state.refresh).then(res => {
            if (res.status === 200) {
                const groups = res.result
                let d = {
                    groups: {
                        "mon": [],
                        "tue": [],
                        "wed": [],
                        "thur": [],
                        "sat": [],
                        "sun": []
                    }
                }
            
                groups.forEach(group => {
                    if (group.name.includes("ПН")) {
                        d.groups.mon.push(group)
                    } else if (group.name.includes("ВТ")) {
                        d.groups.tue.push(group)
                    } else if (group.name.includes("СР")) {
                        d.groups.wed.push(group)
                    } else if (group.name.includes("ЧТ")) {
                        d.groups.thur.push(group)
                    } else if (group.name.includes("СБ")) {
                        d.groups.sat.push(group)
                    } else if (group.name.includes("ВС")) {
                        d.groups.sun.push(group)
                    }
                });
        
                this.setState({
                    curr_groups: d.groups,
                    all_groups: d.groups
                });
            } 
            else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateDayGroupsObj()
            } 
            else {
                this.props.navigate("/")
            }
        })
    }

    CreateComponent = () => {
        GetBranches(this.state.token, this.state.refresh).then(res => {
            if (res.status === 200) {
                this.setState({
                    branches: [{id: -1, name: "Все"}].concat(res.result)
                })
                GetBranchLocations(this.state.token).then(res2 => {
                    if (res2.status === 200) {
                        this.setState({
                            locations: [{id: -1, name: "Все"}].concat(res2.result)
                        })
                        this.CreateDayGroupsObj()
                    } else if (res2.status === 401) {
                        this.setState({
                            token: res2.result
                        })
                        this.CreateComponent()
                    } 
                    else {
                        this.props.navigate("/")
                    }
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateComponent()
            } 
            else {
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
        // document.getElementsByClassName('activeFilter')[0].classList.remove('activeFilter')
        // document.getElementById(e.target.id).classList.add('activeFilter')
        if (e.target.id === "residents") {
            this.props.navigate("/residents", {state: {token: this.state.token, refresh: this.state.refresh}})
        }
    }

    onSelectClickHandler = (e) => {
        let selectEl = e.target.parentElement
        if (e.target.tagName === "BUTTON" || e.target.tagName === "IMG") {
            selectEl = e.target.parentElement.parentElement
        } 
        let angle = 0
        if(selectEl.querySelector("ul").classList.contains("show")) {
            selectEl.querySelector("ul").classList.remove("show")
            angle = 0
        } else {
            selectEl.querySelector("ul").classList.add("show")
            angle = 180
        }
        let arrow = selectEl.querySelector("img")
        if (arrow !== null) {
            arrow.style.transform = `rotate(${angle}deg)`;
        }

    }

    ResetLocationSelect = async () => {
        const button = document.getElementById("location")
        button.textContent = this.state.locations[0].name
    }

    UpdateLocations = async (branch) => {
        GetBranchLocations(this.state.token, this.state.refresh, branch).then(res => {
            if (res.status === 200) {
                this.setState({
                    locations: [{id: -1, name: "Все"}].concat(res.result)
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.UpdateLocations(branch)
            } 
            else {
                this.props.navigate("/")
            }
        })
    }

    updateGroupsByStatus = (groups, check) => {
        if (check.checked) {
            let res_groups = {
                "mon": [],
                "tue": [],
                "wed": [],
                "thur": [],
                "sat": [],
                "sun": []
            }
            let filter_key = "resumes_written_count"
            if (check.name === "notChecked") {
                filter_key = "resumes_verified_count"
            }
            Object.keys(groups).forEach(key => {
                groups[key].forEach(group => {
                    if(group[filter_key] < group.total_students) {
                        res_groups[key].push(group)
                    }
                })
            })
            return res_groups
        }
        return groups
    }

    updateGroups = () => {
        const b = document.getElementById("branch").textContent
        let b_id = 0
        const l = document.getElementById("location").textContent
        let l_id = 0
        this.state.branches.forEach(branch => {
            if (branch.name === b) {
                b_id = branch.id
                return
            }
        })
        this.state.locations.forEach(loc => {
            if (loc.name === l) {
                l_id = loc.id
                return
            }
        })

        let res_groups = {
            "mon": [],
            "tue": [],
            "wed": [],
            "thur": [],
            "sat": [],
            "sun": []
        }

        if(l_id !== -1) {
           Object.keys(this.state.all_groups).forEach(key => {
                this.state.all_groups[key].forEach(group => {
                    if(group.location === l_id) {
                        res_groups[key].push(group)
                    }
                })
            })
        } 
        if (b_id !== -1 && l_id === -1) {
            Object.keys(this.state.all_groups).forEach(key => {
                this.state.all_groups[key].forEach(group => {
                    if(group.branch === b_id) {
                        res_groups[key].push(group)
                    }
                })
            })
        } 
        if ((b_id === -1 && l_id === -1)) {
            res_groups = this.state.all_groups
        }
        res_groups = this.updateGroupsByStatus(res_groups, document.getElementById("notWritten"))
        res_groups = this.updateGroupsByStatus(res_groups, document.getElementById("notChecked"))
        this.setState({
            curr_groups: res_groups
        })
    }

    onSelectMenuClick = (e) => {
        let selectEl = e.target.parentElement.parentElement
        let button = selectEl.querySelector("button")
        button.textContent = e.target.textContent
        selectEl.querySelector("ul").classList.remove("show")
        let arrow = selectEl.querySelector("img")
        if (arrow !== null) {
            arrow.style.transform = `rotate(0deg)`;
        }
        this.state.branches.forEach(b => {
            if(e.target.textContent === this.state.branches[0].name) {
                return this.UpdateLocations().then(() => {
                    return
                })
            } 
            if (b.name === e.target.textContent) {
                return this.UpdateLocations(b.branch_crm_id).then(() => {
                    this.ResetLocationSelect()
                    this.updateGroups()
                    return
                })
            }
        });
        this.updateGroups()
    }

    onCheckboxClick = (e) => {
        this.updateGroups()
    }
    

    render() {
        if (!this.state.token || !this.state.refresh) {
            return <Navigate to="/" replace />;
        }
        return (
            <div>
                <HeaderComponent token={this.state.token} refresh={this.state.refresh} active="resumes"/>
                <section id="filters">
                    <section id="dropdowns">
                        <nav>
                            <ul onClick={this.onClickNavHandler}>
                                <li id="groups" className='activeFilter'>Группы</li>
                                <li id="residents">Резиденты</li>
                            </ul>
                        </nav>
                        <section id="selects">
                            <div className="customSelect">
                                <div className="selectInput" onClick={this.onSelectClickHandler}>
                                    <button id="branch">{this.state.branches[0].name}</button>
                                    <img src={arrow} alt="arrow"/>
                                </div>
                                <ul className="selectMenu">
                                    {this.state.branches.map(b => (
                                        <li key={b.id} onClick={this.onSelectMenuClick}>{b.name}</li>
                                    ))
                                    }
                                </ul>
                            </div>
                            <div className="customSelect">
                                <div className="selectInput" onClick={this.onSelectClickHandler}>
                                    <button id="location">{this.state.locations[0].name}</button>
                                    <img src={arrow} alt="arrow"/>
                                </div>
                                <ul className="selectMenu">
                                    {this.state.locations.map(l => (
                                        <li key={l.id} onClick={this.onSelectMenuClick}>{l.name}</li>
                                    ))
                                    }
                                </ul>
                            </div>
                        </section>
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
                <GroupsCalendarComponent groups={this.state.curr_groups} navigate={this.props.navigate} location={this.props.location}/>
            </div>
        )
    }
}