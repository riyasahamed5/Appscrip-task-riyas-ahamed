import "./index.css"

const Header = () => {
    return (
        <div className="header-overall">
            <div className="header-nav">
                <img src="assessment.png" alt="logo" className="header-logo"/>
                <h1 className="header-logo">LOGO</h1>
               <div> 
                <img src="assessment-search-icon.png" alt="logo" className="header-logo"/>
                <img src="assessment-like.png" alt="logo" className="header-logo"/>
                <img src="assessment-purchase.png" alt="logo" className="header-logo"/>
                <img src="assessment-profile.png" alt="logo" className="header-logo"/>
                <select id="myDropdown" name="myDropdown" className="lang-dropdown">
                    <option value="option1"> ENG</option>
                    <option value="option2">TAM</option>
                    <option value="option3">HIND</option>
                </select>
                </div>
            </div>
            <div className="header-nav2">
                <h1 className="header-content">SHOP</h1>
                <h1 className="header-content">SKILLS</h1>
                <h1 className="header-content">STORIES</h1>
                <h1 className="header-content">ABOUT</h1>
                <h1 className="header-content">CONTACT US</h1>
            </div>
            <hr/>
        </div>
    )
}

export default Header