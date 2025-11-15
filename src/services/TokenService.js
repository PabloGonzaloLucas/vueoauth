import Global from "../Global"
import axios from "axios"

export default class TokenService{
    login(empleado){
        let url = Global.url + "Auth/Login"
        return new Promise(function(resolve){
            console.log(empleado)
            axios.post(url, empleado).then(res=>{
                console.log(res)
                resolve(res)
            })
        })
    }

    isLogeado(){
        if(localStorage.getItem("token") == "" || localStorage.getItem("token") == null){
            return false 
        }
        else{
            return true;
        }
    }

    getPerfil(token){
        let url = Global.url + "api/Empleados/PerfilEmpleado"
        console.log(token)
        return new Promise(function(resolve){
            axios.get(url, {
                headers:{
                    Authorization: "Bearer " + token
                }
            }).then(res=>{
                console.log(res)
                resolve(res)
            })
        })
    }

}