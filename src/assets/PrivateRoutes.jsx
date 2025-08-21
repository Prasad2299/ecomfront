import { useEffect, useState } from "react";
import { useAuth } from "../context/auth";
import { Outlet } from "react-router-dom";

export default function PrivateRoute()
{
  const [ok,setOk] = useState(false);
  const [auth,setAuth] = useAuth();

  useEffect(()=>{
    const authCheck = () =>{
      fetch("https://ecomback-1-csz1.onrender.com/user/userAuth",{
        headers:{
          "authorization":auth?.token
        }
      }).then((res)=>{
        res.json().then((res1)=>{
          console.log(res1);
          if(res1.ok){
            setOk(true)
          }else{
            setOk(false)
          }
        })
      })
    }

    if(auth.token){
      authCheck()
    }
  },[auth.token])
  return ok?<Outlet></Outlet>:null
}