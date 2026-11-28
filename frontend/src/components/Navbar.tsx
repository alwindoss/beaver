import { NavLink } from "react-router";

function Navbar() {
    return (
        <>
            <nav>
                <ul className="flex flex-2 gap-1">
                    <li>
                        <NavLink to='/'>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/settings'>Settings</NavLink>
                    </li>
                </ul>
                <ul>
                </ul>
            </nav>
        </>
    )
}

export default Navbar;