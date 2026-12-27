import React, { Component } from 'react'
import "../styles/ModulesPage.css"


export class LessonsListComponent extends Component {
    render() {
        let className = "hidden"
        if (this.props.module.lessons.length > 0) {
            className = "visible"
        }
        return(
            <section id="lessonsList" className={className}>
                <h2>{this.props.module.name}</h2>
                {this.props.module.lessons.map(lesson => (
                    <p id={lesson.id} key={lesson.id} onClick={this.props.click}>{lesson.lesson_number + " урок"}</p>
                ))}
            </section>
        )
    }
}