import {useState} from 'react';
import {navlinks} from  'react-router-dom';

function sidebar() {

    const [collapsed, setcollapsed] = useState(false);

    return(
       < aside className={'sidebar ${collapsed ? "collapsed" : ""}'}>
        {/*Encabezado*/}
        <div className ='sidebar-header'>

            <h2>Innovacenter</h2>

            <button
                onclick={() => setcollapsed (!collapsed)}
                className="toggle-button">
                {collapsed ? <menu/> : <chevroleft/>}
            </button>
        </div>

        {/*Links de navegación*/}
        <nav className="sidebar-nav">

            <navlink to="dashboard">
                <home/>
                <span>Inicio</span>
            </navlink>

            <navlinks to="dashboard/clientes">
                <user/>
                <span>Clientes</span>
            </navlinks>

            <navlink to="dashboard/cotizaciones">
                <file/>
                <span>Cotizaciones</span>
            </navlink>

            <navlink to="dashboard/tareas">
            <check/>
            <span>Tareas</span>
            </navlink>
             
             <navlink to="dashboard/reportes">
             <arguments/>
             <span>Reportes</span>
             </navlink>
            </nav>

            <navlink to="dashboard/cuenta">
            <profile/>
            <span>Cuenta</span>
            </navlink>


       </aside>

    );
}