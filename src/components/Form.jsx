import { useEffect, useState } from "react"
import { postData, updatedata } from "../api/PostApi"

export const Form = ({ datapost, setDatapost, updateDatapost, setUpdateDatapost }) => {
    const [addData, setaddData] = useState({
        title: "",
        body: ""
    })

    // handle input change
    const handleinputchange = (e) => {
        const name = e.target.name
        const value = e.target.value

        setaddData((prev) => {
            return {
                ...prev,
                [name]: value
            }
        })
    }

    // Through Object Keys Method we can easily access The length of the object
    let isEmpty = Object.keys(updateDatapost).length===0

    useEffect(()=>{
        updateDatapost && setaddData({
            title: updateDatapost.title || "",
            body: updateDatapost.body || ""
        })
    },[updateDatapost])
    
    // Handle Post API 
    const addpost = async () => {

        const res = await postData(addData)
        console.log("res", res)
        if (res.status === 201) {
            console.log(res.data)
            setDatapost([...datapost, res.data])
            setaddData({
                title: "",
                body: ""
            })
        }
    }

    // Update post data function
    const updatepostdata= async()=>{
        try {
        const res = await updatedata(updateDatapost.id, addData)
        console.log(res)
            if(res.status===200){
                setDatapost((prev)=>{
                    return prev.map((curElem)=>{
                        return curElem.id === res.data.id ? res.data : curElem
                    })
                })
                setaddData({
                title: "",
                body: ""
            })
            setUpdateDatapost({})
            }
        } catch (error) {
            console.log(error)
        }
    }

    // Handle submit function 
    const handlesubmit = (e) => {
        e.preventDefault()
        const action = e.nativeEvent.submitter.value
        if(action==="Add"){
            addpost()
        }else if(action==="Edit"){
            updatepostdata()
        }
    }
    return (
        <>
            <form onSubmit={handlesubmit}>
                <div>
                    <label htmlFor="title"></label>
                    <input type="text" id="title" autoComplete="off" name="title" placeholder="Add Title" value={addData.title} onChange={handleinputchange} />
                </div>
                <div>
                    <label htmlFor="body"></label>
                    <input type="text" id="post" autoComplete="off" name="body" placeholder="Add Post" value={addData.body} onChange={handleinputchange} />
                </div>
                <button type="submit" className="add_button" value={isEmpty ? "Add" : "Edit"}>{isEmpty ? "Add" : "Edit"}</button>
            </form>
        </>
    )
}