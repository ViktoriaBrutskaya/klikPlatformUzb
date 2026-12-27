import React, { Component } from 'react'
import { Document, Page, pdfjs } from 'react-pdf';
import "../styles/PDFContainer.css"
import full from "../img/full_pdf.png"
import close from "../img/close_pdf.png"

pdfjs.GlobalWorkerOptions.workerSrc =
    `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export class PDFFileContainerComponent extends Component {
    constructor(props) {
        super(props)
        this.state = {
            numPages: 0
        }
    }

    onDocumentLoadSuccess = ({ numPages }) => {
        this.setState({ numPages });
    };

    ModalWindowClose = () => {
        document.getElementById("ModalPDFContainer").style.display = "none"
    }

    ModalWindowOpen = () => {
        document.getElementById("ModalPDFContainer").style.display = "flex"
    }

    render() {
        const { numPages } = this.state;
        return(
            <div id="PDFPage">
                <div id="PDFContainer">
                    <section id="lesson">
                        <p>{"Урок " + this.props.lesson.lesson_number}</p>
                        <a onClick={this.ModalWindowOpen}>
                            <img src={full} alt="open_full"/>
                        </a>
                    </section>
                    <div id="pdfWrapper">
                        <Document loading="..." file={this.props.lesson.file_url} onLoadSuccess={this.onDocumentLoadSuccess}>
                            {Array.from({ length: numPages }, (_, index) => (
                                <Page
                                    key={index + 1}
                                    pageNumber={index + 1}
                                    renderTextLayer={false}
                                    renderAnnotationLayer={false}
                                />
                            ))}
                        </Document>
                    </div>
                </div>
                <div id="ModalPDFContainer">
                    <section id="lesson">
                        <p>{"Урок " + this.props.lesson.lesson_number}</p>
                        <a onClick={this.ModalWindowClose}>
                            <img src={close} alt="close_full"/>
                        </a>
                    </section>
                    <div id="pdfWrapper">
                        <Document loading="..." file={this.props.lesson.file_url} onLoadSuccess={this.onDocumentLoadSuccess}>
                            {Array.from({ length: numPages }, (_, index) => (
                                <Page
                                    key={index + 1}
                                    pageNumber={index + 1}
                                    renderTextLayer={false}
                                    renderAnnotationLayer={false}
                                />
                            ))}
                        </Document>
                    </div>
                </div>
            </div>
        )
    }
}