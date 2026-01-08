import  {createContext, useEffect, useState} from 'react'
import { callApi } from '../Api/productApi'
export const ProContext=createContext()
const ProductDataContext = ({children}) => {
    let [data,setData]=useState([])
    let callingApi=async () => {
        setData(await callApi())
    }
    useEffect(()=>{
        callingApi()
    },[])
  return (
    <div>
      <ProContext.Provider value={data} >
        {children}
      </ProContext.Provider>
    </div>
  )
}

export default ProductDataContext