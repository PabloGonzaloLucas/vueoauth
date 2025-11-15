<template>
  <form>
    <h1>Nombre</h1>
    <input type="text" v-model="empleado.userName">
    <h1>Contraseña</h1>
    <input type="text" v-model="empleado.password"><br>
    <button @click.prevent="tryLogin">iniciar sesion</button>
  </form>
</template>

<script>
import TokenService from '../services/TokenService'
const service = new TokenService();
export default {
    name:"LoginComponent",
    data(){
        return{
            empleado: {
                userName: "",
                password: ""
            }
        }
    },
    methods:{
        tryLogin(){
            service.login(this.empleado).then(res => {
                if(res.data.response){
                    localStorage.setItem("token", res.data.response)
                    console.log(localStorage.getItem("token"))
                    this.$router.push("/perfil")
                }
                else{
                    return false;
                }
            })
        }
    }

}
</script>

<style>

</style>