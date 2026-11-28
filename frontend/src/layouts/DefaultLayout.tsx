import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

function DefaultLayout() {
    return (
        <>
            <Navbar></Navbar>
            <Outlet />
        </>
    )
}

export default DefaultLayout;