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

  const [publicF, setPublicF] = useState(false)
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
  function status(e) {

    let checked = e.target.checked
    if (checked) {
      setPublicF(true)
    } else {
      setPublicF(false)
    }
  }



  return (

    <div className='boxed'>
      <div className='formBox'>
        <form>
          <input type="string" placeholder="Autore" id="name" name="author" value={post.author} onChange={formControl} />
          <input type="string" placeholder="Titolo" id="title" name="title" value={post.title} onChange={formControl} />
          <br />
          <input type="string" placeholder="Scrivi qui" name="body" value={post.body} onChange={formControl} />
          <input type="checkbox" name="public" id='public' onChange={status} />
          <label htmlFor="public">{publicF ? "Pubblico" : "Bozza"}</label>
        </form>
      </div>
    </div>

  )
}

export default App
