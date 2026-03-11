import { useState } from 'react'

function App() {

  /* const [author, setAuthor] = useState("")
   const [title, setTitle] = useState("")
   const [body, setBody] = useState("")
   const [publicF, setPublicF] = useState("")
 
   function authorName(e) {
     setAuthor(e.target.value)
   }
   function titleName(e) {
     setTitle(e.target.value)
   }
   function bodyPost(e) {
     setBody(e.target.value)
   }*/

  const [post, setPost] = useState({

    author: "",
    title: "",
    body: ""

  })

  function formControl(e) {

    let postSection = e.target.name
    let newPost = { ...post }
    newPost[postSection] = e.target.value
    setPost(newPost)

  }

  return (

    <div>
      <form>
        <input type="string" placeholder="Author" name="author" value={post.author} onChange={formControl} />
        <input type="string" placeholder="Title" name="title" value={post.title} onChange={formControl} />
        <input type="string" placeholder="Body" name="body" value={post.body} onChange={formControl} />
        <input type="boolean" placeholder="Public" name="publicF" value={post.publicF} onChange={formControl} />
      </form>
    </div>

  )
}

export default App
