import { useEffect, useState } from "react";
import { deletepost, getpost } from "../api/PostApi";
import "../App.css"
import { Form } from "./Form";

export const Posts = () => {
    // console.log(getpost())
    const [data, setData] = useState([])
    const [updateDataApi, setUpdateDataApi] = useState({})

    const getpostdata = async () => {
        const res = await getpost()
        console.log(res.data)
        setData(res.data)
    }

    useEffect(() => {
        getpostdata()
    }, [])

    // Handle Delete Post
    const handledeletepost = async (id) => {
        try {
            const res = await deletepost(id)
            console.log(res)
            if(res.status===200){
                const updatestatus = data.filter((curpost)=>{
                    return curpost.id !== id
                })
                setData(updatestatus)
            }
        } catch (error) {
            console.log(error)
        }
    }

    // Handle Update Post
    const handleupdatepost=(curElem)=>{
        setUpdateDataApi(curElem)
    }

    return (
        <>
        <section className="form_type">
            <Form datapost={data} setDatapost={setData} updateDatapost={updateDataApi} setUpdateDatapost={setUpdateDataApi} />
        </section>
            <ol className="ol-grid">
                {
                    data.map((curElem) => {
                        const { id, title, body } = curElem
                        return (
                            <li key={id}>
                                {/* <h5>{id}</h5> */}
                                <h5>{title}</h5>
                                <p>{body}</p>
                                <button className="edit_button" onClick={()=> handleupdatepost(curElem)}>Edit</button>
                                <button className="del_button" onClick={() => handledeletepost(id)}>Delete</button>
                            </li>
                        )
                    })
                }
            </ol>
        </>
    )
}