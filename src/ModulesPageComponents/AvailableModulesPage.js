import React, { Component } from 'react'
import { Navigate } from "react-router-dom";
import { HeaderComponent } from '../HeaderComponents/Header'
import { ModulesListComponent } from './ModulesList'
import { LessonsListComponent } from './LessonsList'
import { LessonMaterialsComponent } from './LessonMaterials'
import "../styles/SidePanel.css"
import { GetCategoriesWithModules, GetAvailableModules} from '../api'
import select_img from "../img/select_modules_img.png"
import close from "../img/close.png"
import open from "../img/open.png"

export class AvailableModulesPageComponent extends Component {
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    constructor(props) {
        super(props)
        const {state} = this.props.location;
        this.state = {
            token: state?.token || null,
            refresh: state?.refresh || null,
            categories: [],
            modules: [],
            curr_module: {name: "", lessons: []},
            curr_lesson: {lesson_number: -1, file_url: "", archive_url: ""}
        }
    }


    componentDidMount() {
        if (!this.state.token || !this.state.refresh) {
            return;
        }
        this.CreateComponent()
    }

    GetAvailableTutorModules = () => {
        GetAvailableModules(this.state.token, this.state.refresh).then(res => {
            if (res.status === 200) {
                this.setState({
                    modules: res.result.sort((a, b) => a.name.localeCompare(b.name))
                })
                let av_m_id = Object.values(res.result).map((m => m.id))
                let all_m = {...this.state.categories}
                let priority = []
                Object.values(all_m).forEach(c => {
                    c.subcategories.forEach(s => {
                        s.modules.forEach(m => {
                            if (av_m_id.includes(m.id)) {
                                priority.push(m)
                            }
                        })
                        s.modules = s.modules.filter(m => !av_m_id.includes(m.id))
                        priority.forEach(p => {
                            s.modules.unshift(p)
                        })
                        priority = []
                    })
                })

            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.GetAvailableTutorModules()
            } else {
                this.props.navigate("/")
            }
        })
    }

    CreateComponent = () => {
        GetCategoriesWithModules(this.state.token, this.state.refresh).then(res => {
            if (res.status === 200) {
                this.setState({
                    categories: res.result
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.CreateComponent()
            } else {
                this.props.navigate("/")
            }
           this.GetAvailableTutorModules()
        })
    }

    CloseSidePanelHandler = async () => {
        document.getElementById("sidePanel").style.transform = "translateX(-150%)";
        document.getElementById("sidePanel").style.opacity = "0%";
        await this.sleep(150); 
        document.getElementById("sidePanel").style.display = "none"
        document.getElementById("closedSidePanel").style.display = "flex"
        document.getElementById("closedSidePanel").style.opacity = "100%"
    }

    OpenSidePanelHandler = () => {
        document.getElementById("closedSidePanel").style.display = "none"
        document.getElementById("sidePanel").style.display = "flex"
        document.getElementById("sidePanel").style.transform = "translateX(0)";
        document.getElementById("sidePanel").style.opacity = "100%";
    }

    CategorySelectClickHandler = (e) => {
        let el = e.target.parentElement
        let arrow = e.target.querySelector("img")
        if (e.target.tagName === "BUTTON" || e.target.tagName === "IMG") {
            el = el.parentElement
            arrow = e.target.parentElement.querySelector("img")
        }
        const list = el.querySelector('ul')
        if (list.style.display === "flex") {
            list.style.display = "none"
            arrow.style.transform = `rotate(0deg)`;
        } else {
            list.style.display = "flex"
            arrow.style.transform = `rotate(180deg)`;
        }
    }

    SubcategorySelectClickHandler = (e) => {
        let el = e.target.parentElement
        let arrow = e.target.querySelector("img")
        if (e.target.tagName === "BUTTON" || e.target.tagName === "IMG") {
            el = el.parentElement
            arrow = e.target.parentElement.querySelector("img")
        }
        const list = el.querySelector('ul')
        if (list.style.display === "flex") {
            list.style.display = "none"
            arrow.style.transform = `rotate(0deg)`;
        } else {
            list.style.display = "flex"
            arrow.style.transform = `rotate(180deg)`;
        }
    }



    ModuleClickHandler = (e) => {
        const curr_module = this.state.modules.filter(m => m.id === Number(e.target.id))
        if(curr_module.length !== 0) {
            this.setState({
                curr_module: curr_module[0]
            })
            document.getElementById("modulesList").style.display = "none";

            if (document.getElementById("lessonsList")) {
                document.getElementById("lessonsList").style.display = "flex";
            }
            if (document.getElementById("lessonMaterials")) {
                document.getElementById("lessonMaterials").style.display = "none";
            }
            this.setState({
                    curr_lesson: {lesson_number: -1, file_url: "", archive_url: ""}
            })
            this.CloseSidePanelHandler()
        }
    }

    LessonClickHandler = (e) => {
        const curr_lesson = this.state.curr_module.lessons.filter(l => l.id === Number(e.target.id))
        if(curr_lesson.length !== 0) {
            this.setState({
                curr_lesson: curr_lesson[0]
            })
        }
        document.getElementById("lessonsList").style.display = "none";
    }
    
    render() {
        if (!this.state.token || !this.state.refresh) {
            return <Navigate to="/" replace />;
        }
        return(
            <div>
                <HeaderComponent token={this.state.token} refresh={this.state.refresh} active="modules"/>
                <div id="modulesPage">
                    <section id="sidePanel">
                        <div id="sidePanelHeader">
                            <button onClick={this.CloseSidePanelHandler}>
                                <img src={close} alt="close"/>
                            </button>
                        </div>
                        <div id="categorySelects" className="categorySelects">
                            {this.state.categories.map(category => (
                                <div className="categorySelect" key={category.id}>
                                    <div className='categorySelectButton' onClick={this.CategorySelectClickHandler}>
                                        <button>{category.name}</button>
                                        <img src={select_img} alt="select_img"/>
                                    </div>
                                    <ul className='subcategorySelectButton'>
                                        {category.subcategories.map(sub => (
                                            <li key={sub.id}>
                                                <div onClick={this.SubcategorySelectClickHandler}>
                                                    <button>{sub.name}</button>
                                                    <img src={select_img} alt="select_img"/>
                                                </div>
                                                <ul className='modulesSelect'>
                                                    {sub.modules.map(module => {
                                                        let color = "#76A4A0"
                                                        let className = "notAvailable"
                                                        this.state.modules.forEach(m => {
                                                            if(m.id === module.id) {
                                                                color = "#42BCB1"
                                                                className = "available"
                                                            }
                                                        })
                                                        return <li onClick={this.ModuleClickHandler} className={className} style={{"backgroundColor": color}} id={module.id} key={module.id}>{module.name}</li>
                                                    })}
                                                </ul>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section id="closedSidePanel">
                        <div id="sidePanelHeader">
                            <button onClick={this.OpenSidePanelHandler}>
                                <img src={open} alt="open"/>
                            </button>
                        </div>
                    </section>
                    <ModulesListComponent id="modulesList" modules={this.state.modules} click={this.ModuleClickHandler}/>
                    <LessonsListComponent id="lessonsList" module={this.state.curr_module} click={this.LessonClickHandler}/>
                    <LessonMaterialsComponent id="lessonMaterials" module={this.state.curr_module} lesson={this.state.curr_lesson}/>
                </div>
            </div>
        )
    }
}
