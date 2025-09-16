import React from 'react';
import {Link} from "react-router-dom";
function NavBar() {
    return (
        <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#fff" }}>
            <div className="container p-2">
                <Link className="navbar-brand" to="/">
                    <img src="images/tradex.png" style={{ width: "30%" }} alt="Logo" />
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active text-black" to="/Signup">Signup</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active text-black" to="/Product">Product</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active text-black" to="/Pricing">Pricing</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active text-black" to="Support">Support</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;

