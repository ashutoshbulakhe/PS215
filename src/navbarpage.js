import { Link } from 'react-router-dom'
export const Navbar = () => {
    const mystyle = { backgroundColor: "black", color: "white" }
    return (
        <div>
            <nav style={mystyle}>
                <Link to='' >Home</Link> &nbsp;&nbsp;
                <Link to='/about' >About</Link> &nbsp;&nbsp;
                <Link to='/Cources' >Courses</Link> &nbsp;&nbsp;
                <Link to='/placement' >Placement</Link> &nbsp;&nbsp;
                {/* <Link to='/Nomatchp'>Nomatch</Link> */}
            </nav>
        </div>
    )
}