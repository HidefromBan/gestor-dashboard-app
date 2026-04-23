import { NavLink, Outlet } from "react-router"
import "./layout.css";

const navItems= [
    {to: "/dashboard", label : "Dashboard"},
    {to: "/clients", label : "Clientes"},
    {to: "/quotes", label : "Cotizaciones"},
    {to: "/jobs", label : "Trabajos"},
]

const Layout = ()=> {


    return (
        <>
        <div className="layout">
            <aside className="sidebar">
                <div className="sidebar-brand">Gestor Pro</div>
                <nav className="sidebar-nav">
                    {navItems.map(({ to , label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                isActive ? "nav-link nav-link--active" : "nav-link"
                            }
                        > 
                        { label} 
                        </NavLink>

                    ))}
                </nav>
            </aside>
            <main className="main-content">
                <Outlet/>
            </main>
        </div>
        </>
    )
}

export { Layout }