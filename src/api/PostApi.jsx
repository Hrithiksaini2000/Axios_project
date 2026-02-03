import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/",
})

// Get Method in AXIOS
export const getpost=()=>{
    return api.get("/posts")
}

// Delete Method in AXIOS
export const deletepost=(id)=>{
    return api.delete(`/posts/${id}`)
}

// Post Method in AXIOS
export const postData=(post)=>{
    return api.post("/posts",post)
}

// Update Method in AXIOS
export const updatedata=(id, post)=>{
    return api.put(`/posts/${id}`, post)
}