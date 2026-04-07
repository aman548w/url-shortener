import { Route, Routes } from "react-router-dom"
import { Home } from "../../modules/user/pages/Home"
import  Login  from "../../modules/user/pages/Login"
import Register from "../../modules/user/pages/Register"
import { Dashboard } from "../../modules/dashboard/dashboard"
import { UrlShort} from "../../modules/url-shortener/urlshort"
import { AllUrls } from "../../modules/url-shortener/AllUrls"

export const Approutes=()=>{
    return (<Routes>
        <Route path="/"element={<Home/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}>
        <Route index element={<UrlShort/>} />
        <Route path ="shorten" element ={<UrlShort/>}/>
        <Route path ="links" element ={<AllUrls/>}/>

        </Route>

    </Routes>
    )
}