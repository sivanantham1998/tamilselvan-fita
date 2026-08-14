import { NavLink, useNavigate } from "react-router-dom";

function Heading_page() {
    const navigate=useNavigate()
    const user="Sivananatha"
    const nav=()=>{
        navigate("reactforms",{state:user})
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Tamil_react</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" href="#">Services</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" href="#">Contact us</a>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>


            <div>
                <button onClick={nav}>
                    REACT FORMS
                </button>
                <NavLink to="callback">
                    <p>
                        Usememo hooks
                    </p>
                </NavLink>

                <NavLink to={"create"}>
                    <button>
                        Create form
                    </button>
                </NavLink>
            </div>
            
        </div>
    )
}

export default Heading_page;