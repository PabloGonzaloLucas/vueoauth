<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Navbar</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item" v-if="!isLogeado">
            <router-link to="/login" class="nav-link" aria-current="page">Iniciar Sesion</router-link>
          </li>
          <li class="nav-item" v-if="isLogeado">
            <router-link to="/perfil" class="nav-link" aria-current="page">Perfil</router-link>
          </li>

          <li class="nav-item" v-if="isLogeado">
            <button class="nav-link" @click="logout" aria-current="page">Logout</button>
          </li>


          <li class="nav-item">
            <router-link class="nav-link" to="coches">Coches</router-link>
          </li>
          <!-- <li class="nav-item">
            <router-link class="nav-link" to="empleados">Empleados</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="customers">Customers</router-link>
          </li> -->
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Dropdown
            </a>
            <ul class="dropdown-menu">
              <li v-for="oficio in oficios" :key="oficio">
                <!-- <router-link class="dropdown-item" :to="'/empleados/' + oficio">{{oficio}}</router-link> -->
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled" aria-disabled="true">Disabled</a>
          </li>
        </ul>
        <form class="d-flex" role="search">
          <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
          <button class="btn btn-outline-success" type="submit">Search</button>
        </form>
      </div>
    </div>
  </nav>
</template>

<script>
import TokenService from '../services/TokenService'
const service = new TokenService();
export default {
    name: "MenuComponent",
    data(){
        return{
            updateTrigger: 0
        }
    },
    computed:{
        isLogeado(){
            // Forzar reactividad
            this.updateTrigger;
            return service.isLogeado()
        }
    },
    methods:{
        logout(){
            localStorage.removeItem("token")
            this.updateTrigger++
            this.$router.push("/login")
        }
    },
    watch:{
        $route(){
            this.updateTrigger++
        }
    }
}
</script>

<style>

</style>