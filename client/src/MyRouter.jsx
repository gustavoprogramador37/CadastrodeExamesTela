import { createBrowserRouter } from "react-router-dom"

// Importação das páginas principais 
import App from "./App.jsx"
import PaginaErro from "./pages/PaginaErro.jsx"
import Login from "./pages/Login.jsx"
import RotasProtegidas from "./pages/RotasProtegidas.jsx"
import Home from "./pages/Home.jsx"

// Importação páginas exame
import VerExames from "./pages/Exames/VerExames.jsx"
import CadastrarExames from "./pages/Exames/CadastrarExames.jsx"
import EditarExames from "./pages/Exames/EditarExames.jsx"


const router = createBrowserRouter([
    {
        path:"/",
        element: <App />,
        errorElement: <PaginaErro />,
        children: [
            {
                index: true,
                element: <Login />
            },
            {
                path:"login",
                element: <Login />
            }
        ]
    },
    {
        path: "/",
        element: <RotasProtegidas />,
        errorElement: <PaginaErro />,
        children:[
            {
                path: "home",
                element: <Home />
            },
            {
                path: "exames",
                children:[
                    {
                        index: true,
                        element: <VerExames />
                    },
                    {
                        path: "cadastrar",
                        element: <CadastrarExames />
                    },
                    {
                        path: "editar/:id",
                        element: <EditarExames />
                    }
                ]
            }
        ]
    }
 ])

 export default router