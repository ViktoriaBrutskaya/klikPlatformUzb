import React, { Component } from 'react'
import { Navigate } from "react-router-dom";
import { HeaderComponent } from '../HeaderComponents/Header';
import { ResumeModalComponent } from './ResumeModal';
import "../styles/ClientCard.css"
import "../styles/ReviewsResumesContent.css"
import avatar from "../img/avatar.png"
import openContent from "../img/openContent.png"
import editContent from "../img/resumeEdit.png"
import statusNotApprove from "../img/onCheck.png"
import statusApprove from "../img/approved.png"
import arrow from "../img/select_img.png"
import { GetClientReviews, GetClientResumes, EditResume } from '../api';

export class ClientCardComponent extends Component {
    constructor(props){
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state?.token || null,
            refresh: state?.refresh || null,
            clients: state?.clients || null,
            curr_client: state?.clients.filter(c => c.id == state.curr_client)[0] || null,
            group_id: state?.group_id || null,
            from_groups: state?.from_groups || null,
            resumes: [],
            reviews: [],

            is_resume_modal_open: false,
            editing_resume: null
        }
    }

    componentDidMount() {
        if (!this.state.token || !this.state.refresh) {
            return;
        }
        this.CreateReviewsComponent()
        this.CreateResumesComponent()
    }

    CreateReviewsComponent = (client = this.state.curr_client) => {
        GetClientReviews(this.state.token, this.state.refresh, client.student_crm_id).then(res => {
            if (res.status === 200) {
                this.setState({
                    reviews: res.result
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateReviewsComponent()
            } else {
                this.props.navigate("/")
            }
        })
    }

    CreateResumesComponent = (client = this.state.curr_client) => {
        GetClientResumes(this.state.token, this.state.refresh, client.student_crm_id).then(res => {
            if (res.status === 200) {
                this.setState({
                    resumes: res.result
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateResumesComponent()
            } else {
                this.props.navigate("/")
            }
        })
    }

    OpenContent = (e) => {
        if (e.target.id === "editResume") {
            return
        }
        const header = e.currentTarget;
        const content = header.parentElement.querySelector(".content");
        const arrow = header.querySelector("img");

        if (content.classList.contains("open")) {
            content.style.maxHeight = "0px";
            content.classList.remove("open");
            arrow.style.transform = "rotate(0deg)";
        } else {
            content.classList.add("open");
            content.style.maxHeight = content.scrollHeight + "px";
            arrow.style.transform = "rotate(90deg)";
        }
    }

    SwitchClickHandler = (e) => {
        const nav_component = e.currentTarget;
        const nav_click = e.target;

        if (nav_click.tagName !== "LI") {
            return;
        }

        const slider = nav_component.querySelector(".filterSlider");

        if (nav_click.id === "resumes") {
            nav_component.querySelector("#resumes").classList.add("activeFilter");
            nav_component.querySelector("#reviews").classList.remove("activeFilter");

            slider.style.transform = "translateX(100%)";

            document.getElementById("reviewsContent").classList.add("hidden");
            document.getElementById("resumesContent").classList.remove("hidden");
        } else {
            nav_component.querySelector("#reviews").classList.add("activeFilter");
            nav_component.querySelector("#resumes").classList.remove("activeFilter");

            slider.style.transform = "translateX(0)";

            document.getElementById("resumesContent").classList.add("hidden");
            document.getElementById("reviewsContent").classList.remove("hidden");
        }
    }

    BackToGroupClients = () => {
        if(this.state.from_groups) {
            this.props.navigate("/groups/residents", {state: {token: this.state.token, refresh: this.state.refresh,
                group_id: this.state.group_id, group_name: this.state.curr_client.group_name
            }})
        } else {
            this.props.navigate("/residents", {state: {token: this.state.token, refresh: this.state.refresh}})
        }
    }

    OpenResumeModal = (resume, e) => {
        if(e) {
            e.stopPropagation();
        }
        this.setState({
            is_resume_modal_open: true,
            editing_resume: resume
        })
    }

    CloseResumeModal = () => {
        this.setState({
            is_resume_modal_open: false,
            editing_resume: null
        })
    }

    SelectStatusOpen = (e) => {
        const selectComp = e.currentTarget
        const arrowComp = selectComp.querySelector(':scope > img')
        const selectStatusMenu = selectComp.parentElement.querySelector(".statusVariants")
        if (selectStatusMenu.classList.contains("close")) {
            selectStatusMenu.classList.remove("close")
            arrowComp.style.transform = "rotate(-180deg)";
        } else {
            selectStatusMenu.classList.add("close")
            arrowComp.style.transform = "rotate(0deg)";
        }
    }

    EditChoosedResumeStatus = (resume, is_verified) => {
        EditResume(this.state.token, this.state.refresh, resume.id, resume.content, is_verified).then(res => {
            if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.EditChoosedResumeStatus()
            }
            else if (res.status !== 200) {
                this.props.navigate("/")
            }
        })
    }

    ChangeResumeStatus = (e, resume) => {
        let newStatus = e.currentTarget.querySelector('p').textContent
        const newIsVerified = newStatus === "Проверено" ? true : false
        if(resume.is_verified !== newIsVerified) {
            const changingResume = this.state.resumes.filter(r => r.id === resume.id)[0]
            changingResume.is_verified = !changingResume.is_verified
            this.setState({
                resumes: this.state.resumes
            })
            this.EditChoosedResumeStatus(resume, newIsVerified)
            const statusSelectComp = e.currentTarget.parentElement.parentElement
            const selectComp = statusSelectComp.querySelector(".currentStatus")
            const arrowComp = selectComp.querySelector(':scope > img')
            const selectStatusMenu = selectComp.parentElement.querySelector(".statusVariants")
            selectStatusMenu.classList.add("close")
            arrowComp.style.transform = "rotate(0deg)";
        }
    }

    ClientsNavigation = (e) => {
        const curr_position = this.state.clients.findIndex(c => c.id === this.state.curr_client.id)
        const isNavigateRight = curr_position < this.state.clients.length - 1
        const isNavigateLeft = curr_position !== 0
        const targetId = e.target.id ? e.target.id : e.target.parentElement.id

        if (targetId === "prevClient" && curr_position === 0) {
            window.alert("Это первый клиент в списке");
        }

        if (targetId === "nextClient" && curr_position === this.state.clients.length - 1) {
            window.alert("Это последний клиент в списке");
        }

        if (targetId === "prevClient" && isNavigateLeft) {
            this.setState({
                curr_client: this.state.clients[curr_position-1]
            })
            this.CreateResumesComponent(this.state.clients[curr_position-1])
            this.CreateReviewsComponent(this.state.clients[curr_position-1])
        } else if (targetId === "nextClient" && isNavigateRight) {
            this.setState({
                curr_client: this.state.clients[curr_position+1]
            })
            this.CreateResumesComponent(this.state.clients[curr_position+1])
            this.CreateReviewsComponent(this.state.clients[curr_position+1])
        } 
    }

    render() {
        if (!this.state.token || !this.state.refresh) {
            return <Navigate to="/" replace />;
        }
        return (
            <div>
                <HeaderComponent token={this.state.token} refresh={this.state.refresh} active="resumes"/>
                <div id="switches">
                    <button id="goBack" onClick={this.BackToGroupClients}>
                        <i className="arrow"></i>
                        <p>К списку резидентов</p>
                    </button>
                    <nav>
                        <ul onClick={this.SwitchClickHandler}>
                            <li id="reviews">Отзывы</li>
                            <li id="resumes"className='activeFilter'>Резюме</li>
                            <span className="filterSlider"></span>
                        </ul>
                    </nav>
                </div>
                <div id="mainInfo">
                    <div id="leftSection">
                        <section id="profileCard">
                            <div id="navigation" onClick={this.ClientsNavigation}>
                                <button id="prevClient"><p>&#10229;</p></button>
                                <img src={avatar} alt="avatar"/>
                                <button id="nextClient"><p>&#10230;</p></button>
                            </div>
                            <p>{this.state.curr_client.student_name}</p>
                            <p>{this.state.curr_client.group_name.split(" ")[1] + ' '
                            + this.state.curr_client.group_name.split(" ")[2]}</p>
                            <p>{this.state.curr_client.location}</p>
                        </section>
                        <button onClick={() => this.OpenResumeModal(null, null)}>Добавить резюме</button>
                    </div>
                    <section id="reviewsContent" className="contentBlocks hidden">
                        <p>Отзывы</p>
                        <ul className="contentBlocksList">
                            {this.state.reviews.map(r => (
                                <li key={r.id}>
                                    <div className="header" onClick={this.OpenContent}>
                                        <img src={openContent} alt="open"/>
                                        <p>Отзыв за {new Date(r.created_at).toLocaleDateString('ru-RU')}</p>
                                    </div>
                                    <p className="content">{r.content}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section id="resumesContent" className="contentBlocks">
                        <p>Резюме</p>
                        <ul className="contentBlocksList">
                            {this.state.resumes.map(r => (
                                <li key={r.id}>
                                    <div className="header" onClick={this.OpenContent}>
                                        <img src={openContent} alt="open"/>
                                        <p>Резюме за {new Date(r.created_at).toLocaleDateString('ru-RU')}</p>
                                        <button id="editResume" onClick={(e) => this.OpenResumeModal(r, e)}><img src={editContent} alt="edit"/></button>
                                    </div>
                                    <div className="statusSection">
                                        {sessionStorage.getItem("is_senior") == "true"? 
                                            <div className="statusSelect">
                                                <div className="currentStatus" onClick={this.SelectStatusOpen}>
                                                    <section>
                                                        {r.is_verified ? <img src={statusApprove} alt="approved"/> : <img src={statusNotApprove} alt="notApprove"/>}
                                                        {r.is_verified ? <p>Проверено</p> : <p>Ждет проверки</p>}
                                                    </section>
                                                    <img src={arrow} alt="arrow"/>
                                                </div>
                                                <ul className=' statusVariants close'>
                                                    <li onClick={(e) => this.ChangeResumeStatus(e, r)}>
                                                        <img src={statusApprove} alt="approved"/>
                                                        <p>Проверено</p>
                                                    </li>
                                                    <li onClick={(e) => this.ChangeResumeStatus(e, r)}>
                                                        <img src={statusNotApprove} alt="notApprove"/>
                                                        <p>Ждет проверки</p>
                                                    </li>
                                                </ul>
                                            </div> :
                                            <div className="statusDisplay">
                                                {r.is_verified ? <img src={statusApprove} alt="approved"/> : <img src={statusNotApprove} alt="notApprove"/>}
                                                {r.is_verified ? <p>Проверено</p> : <p>Ждет проверки</p>}
                                            </div>
                                        }
                                    </div>
                                    <p className="content">{r.content}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
                <ResumeModalComponent token={this.state.token} refresh={this.state.refresh}
                isOpen={this.state.is_resume_modal_open} close={this.CloseResumeModal}
                resume={this.state.editing_resume} client_crm_id={this.state.curr_client.student_crm_id}
                senior={sessionStorage.getItem("is_senior")} navigate={this.props.navigate} refresh_page={this.CreateResumesComponent}/>
            </div>
        )
    }
}