import React, { Component } from 'react'
import "../styles/ResumeModal.css"
import { AddNewResume, DeleteResume, EditResume } from '../api'

export class ResumeModalComponent extends Component {

    constructor(props) {
        super(props)

        this.state = {
            content: props.resume ? props.resume.content : "",
            token: this.props.token
        }
    }

    componentDidUpdate(prevProps) {
        if (prevProps.resume !== this.props.resume) {
            this.setState({
                content: this.props.resume
                    ? this.props.resume.content
                    : ""
            })
        }
    }

    AddResume = () => {
        AddNewResume(this.state.token, this.props.refresh, 
            this.props.client_crm_id, this.state.content).then(res => {
            if (res.status === 201) {
                this.props.refresh_page()
                this.props.close()
                this.setState({
                    content: ""
                })
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.AddResume()
            } 
            else {
                this.props.navigate("/")
            }
        })
    }

    EditCurrentResume = () => {
        EditResume(this.state.token, this.state.refresh, this.props.resume.id, this.state.content, this.props.resume.is_verified).then(res => {
            if (res.status === 200) {
                this.props.refresh_page()
                this.props.close()
            } 
            else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.EditChoosedResumeStatus()
            }
            else {
                this.props.navigate("/")
            }
        })
    }

    DeleteCurrentResume = () => {
        DeleteResume(this.state.token, this.props.refresh, this.props.resume.id).then(res => {
            if (res.status === 204) {
                this.props.refresh_page()
                this.props.close()
            } else if (res.status === 401) {
                this.setState({
                    token: res.result
                })
                this.DeleteCurrentResume()
            } 
            else {
                this.props.navigate("/")
            }
        })
    }

    SavingResumeClickHadler = () => {
        if (this.props.resume !== null) {
            this.EditCurrentResume()
        } else {
            this.AddResume()
        }
    }


    DeleteResumeClickHandler = () => {
        this.DeleteCurrentResume()
    }

    render() {
        if(!this.props.isOpen) {
            return null
        }

        const isEdit = this.props.resume !== null

        return(
            <div id="modalWindow">
                <textarea id="resumeText" value={this.state.content}
                        onChange={(e) =>
                            this.setState({
                                content: e.target.value
                            })
                        }
                />
                <section id="buttonFirstRow">
                    <button onClick={this.SavingResumeClickHadler}>{isEdit ? "Сохранить" : "Добавить"}</button>
                    {isEdit && this.props.senior == "true" ? <button id="deleteButton" onClick={this.DeleteResumeClickHandler}>Удалить</button> : <></>}
                </section>
                <button onClick={this.props.close}>Отменить</button>
            </div>
        )
    }
}