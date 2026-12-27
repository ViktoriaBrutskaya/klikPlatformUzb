import React, { Component } from 'react'
import "../styles/LessonMaterials.css"
import download_img from "../img/download.png"
import material_absent_img from "../img/absent.png"
import { PDFFileContainerComponent } from './PDFFileContainer';

export class LessonMaterialsComponent extends Component {

    render() {
        let className = "hidden"
        if(this.props.lesson.lesson_number !== -1) {
            className = "visible"
        }
        return(
            <div id="lessonsMaterial" className={className}>
                <h2>{this.props.module.name}</h2>
                <section id="materials">
                    <p>Материалы к уроку</p>
                    <a href={this.props.lesson.archive_url}>
                        {this.props.lesson.archive_url ? <img src={download_img} alt="download"/> : <img src={material_absent_img} alt="download"/>}
                    </a>
                </section>
                <PDFFileContainerComponent lesson={this.props.lesson}/>
            </div>
        )
    }
}