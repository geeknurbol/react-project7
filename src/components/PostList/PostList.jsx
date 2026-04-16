import style from "./PostList.module.scss"


function PostList({posts}) {
  

  return (
    <>
      {posts.map((item) => {
        return (
          <div key={item.id} className={style.wrapper}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <p>-------------------------</p>
          </div>
        )
      })}
    </>
  )
}

export default PostList

