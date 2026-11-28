import { NavLink } from "react-router";

function Navbar() {
    return (
        <>
            <nav>
                <ul>
                    <li>
                        <NavLink to='/'>Home</NavLink>
                    </li>
                </ul>
                <ul>
                    <li>
                        <NavLink to='/settings'>Settings</NavLink>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar;