import axios from "axios"
import { useState } from "react"
import { toast } from "react-toastify"
import style from "./PostForm.module.scss"
import { Spin } from "antd"

const PostForm = ({ onAddPost }) => {
    const [titleValue, setTitleValue] = useState("")
    const [bodyValue, setBodyValue] = useState("")
    const [userId, setUserId] = useState(1)
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)


    const submitHandle = (e) => {
        e.preventDefault()
        post()
    }

    const post = async () => {
        if (!titleValue.trim() || !bodyValue.trim()) {
            toast.error("All fields are required!")
            return
        }

        try {
            setLoading(true)
            const response = await axios.post("https://dummyjson.com/posts/add",{
                title: titleValue,
                body: bodyValue,
                userId,

            })


            console.log(response.data);
            const newPost = {
                ...response.data,
                id: Date.now()
            }
            onAddPost(newPost)

            setUserId(prev => prev + 1)

            setSuccess(true)
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
            
            setTitleValue("")
            setBodyValue("")
            
        } catch (error) {
            console.log(error);
            toast.error("Ошибка при отправке")
        } finally {
            setLoading(false)
        }
    }

    



  return (
    <div>
    <h2 className={style.postTitle}>POSTS</h2>
        {success && <p className={style.postSuccess}>Successfuly submit!</p>}
      <Spin spinning={loading}>
        <form onSubmit={submitHandle} className={style.postForm}>
            <label className={style.postLabel}>
                Title:
                <input type="text" value={titleValue} 
                onChange={(e) => setTitleValue(e.target.value)} 
                className={style.postInput}
                placeholder="text.."
                />
            </label>
            <label className={style.postLabel}>
                Body:
                <input type="text" value={bodyValue} 
                onChange={(e) => setBodyValue(e.target.value)} 
                className={style.postInput}
                placeholder="text.."
                />
                
            </label>
            <button type="submit" className={style.postBtn}>submit</button>
        </form>
      </Spin>
    </div>
  )
}

export default PostForm
