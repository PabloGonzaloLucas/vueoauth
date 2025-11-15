<template>
  <div>
    <h1>Perfil</h1>
    <div>
        <h1>{{empleado.apellido}}</h1>
        <h1>{{empleado.oficio}}</h1>
        <h1>{{empleado.salario}}</h1>
    </div>
  </div>
</template>

<script>
import TokenService from '../services/TokenService'
const service = new TokenService();
export default {
    name:"PerfilComponent",
    data(){
        return{
            empleado: {}
        }
    },
    mounted(){
        service.getPerfil(localStorage.getItem("token")).then(res=>{
            this.empleado = res.data
        })
    }
}
</script>

<style>

</style>