import React from "react";
import Register from "./modules/user/pages/Register";
import Login from "./modules/user/pages/Login";
import { Button } from "@radix-ui/themes";
import { Approutes } from "./shared/routes/App-routes";
import { useNavigate } from "react-router-dom";
import { UrlShort } from "./modules/url-shortener/urlshort";

function App(){
  const navigate=useNavigate();
  return (
    <>
    <Button onClick={()=>{
      navigate('/register');

    }} type="button" variant="classic" size="3" style={{margin:3}}>Register</Button>
    <Button onClick={()=>{
      navigate('/login');

    }}type="button" variant="surface" size="3" style={{margin:3}}>Login</Button>
    <Approutes/>
  
    </>
  );
}
export default App;