import { useState,useEffect } from "react";


function myApi(curr){
    
  let[data,setCurr]=useState({});

  useEffect(()=>{
  fetch(`https://v6.exchangerate-api.com/v6/7c0d14247d98c2ceacf7126f/latest/${curr}`)
  .then((res)=>res.json())
  .then((res)=>setCurr(res["conversion_rates"]));
   
  },[curr]);
    
    return data;

}

export default myApi;