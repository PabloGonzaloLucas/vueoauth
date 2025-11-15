import { createRouter, createWebHistory } from "vue-router"
import LoginComponent from './components/LoginComponent.vue'
import PerfilComponent from './components/PerfilComponent.vue'
const myRoutes = [
    {path: '/login', component:LoginComponent},
    {path: '/perfil', component:PerfilComponent},
    
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router;