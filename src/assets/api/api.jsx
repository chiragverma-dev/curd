import axios from "axios";



const Api = axios.create({
  baseURL : "https://jsonplaceholder.typicode.com" 
})


export const getdata = ()=>{
return Api.get("/posts")
}

export const deletedata = (id) =>{
return Api.delete(`/posts/${id}`)
}



export const postdata = (payload) =>{
return Api.post("/posts", payload)
}



export const updateapidata = (id,post) =>{
return Api.put(`/posts/${id}`,  post )
}