import { ToastContainer } from "react-toastify";
import PostForm from "./components/PostForm/PostForm"
import PostList from "./components/PostList/PostList"
import axios from "axios"
import { useEffect, useState } from "react";


function App() {
  

  const [data, setData] = useState([])

  const post = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/posts/")
      console.log(response);
      setData(response.data.posts)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    post()
  }, [])


  const handleNewPost = (newPost) => {
    setData((prev) => [newPost, ...prev])
  }

  return (
    <>
      <ToastContainer/>
      <PostForm onAddPost={handleNewPost}/>
      <PostList posts={data}/>
    </>
  )
}

export default App
