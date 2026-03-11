import { useState } from 'react'

function App() {

  const [author, setAuthor] = useState("")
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
  }


  return (

    <div>
      <form>
        <input type="string" placeholder="Author" name="author" value={author} onChange={authorName} />
        <input type="string" placeholder="Title" name="title" value={title} onChange={titleName} />
        <input type="string" placeholder="Body" name="body" value={body} onChange={bodyPost} />

      </form>
    </div>

  )
}

export default App
