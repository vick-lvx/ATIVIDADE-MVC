import {Navigate} from "react-router-dom";

function ProtectedRoute ({children, regrasPermitidas}){

    const token = sessionStorage.getItem("token");
    const regra = sessionStorage.getItem("regra");

    //nao autenticado

    if(!token) {
        return <Navegate to="/login" />;
    }

    //sem permissão
    if(regrasPermitidas && !regrasPermitidas.includes(regra)){
        return <Navegate to="/home"/>
    }
    return children;

} 
export default ProtectedRoute;

