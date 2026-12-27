import React, {Component} from 'react'


export class NavPanelComponent extends Component {

    componentDidMount(){
        document.getElementsByClassName('active')[0].classList.remove('active')
        document.getElementById(this.props.active).classList.add('active')
    }

    // onClickHandler = (e) => {
    //     document.getElementsByClassName('active')[0].classList.remove('active')
    //     document.getElementById(e.target.id).classList.add('active')
    // }

    NavigateToModules = () => {
        this.props.navigate("/modules", {state: {token: this.props.token, refresh: this.props.refresh}})
    }

    NavigateToResumes = () => {
        this.props.navigate("/groups", {state: {token: this.props.token, refresh: this.props.refresh}})
    }

    render() {
        return(
            <nav>
                <ul onClick={this.onClickHandler}>
                    <li className="active" id="modules" onClick={this.NavigateToModules}>Модули</li>
                    <li id="resumes" onClick={this.NavigateToResumes}>Резюме</li>
                    <li id="reviews">Отзывы</li>
                    <li id="klikmarket">KLiKмаркет</li>
                    <li id="account">Кабинет</li>
                </ul>
                <div id="menuButton">
                    <hr id="line1"></hr>
                    <hr id="line2"></hr>
                    <hr id="line3"></hr>
                </div>
            </nav>
        )
    }
}