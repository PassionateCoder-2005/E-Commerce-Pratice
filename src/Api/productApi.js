import axios from 'axios'
export let callApi=async () => {
    let res=await axios.get('https://fakestoreapi.com/products')
    return res.data
}