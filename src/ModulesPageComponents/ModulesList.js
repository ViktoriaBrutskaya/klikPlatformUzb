import React, { Component } from 'react'
import "../styles/ModulesPage.css"
import "../styles/loader.css"


export class ModulesListComponent extends Component {
    render() {
        return(
            <section id="modulesList">
                {this.props.modules.length === 0 ? <div id="loader"></div> : <></>}
                {this.props.modules.map(module => (
                    <p onClick={this.props.click} id={module.id} key={module.id}>{module.name}</p>
                ))}
            </section>
        )
    }
}