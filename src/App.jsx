import { useState, useEffect } from 'react'
import axios from 'axios'
import "bootstrap/dist/css/bootstrap.min.css"

function App() {
  const [arr, setArr] = useState([])
  const [text, setText] = useState("")
  const [url, setUrl] = useState("")

  useEffect(() => {
    if (text.trim() === "") return;

    axios.get("https://www.googleapis.com/youtube/v3/search", {
      params: {
        part: "snippet",
        q: text,
        type: "video",
        maxResults: 10,
        key: "AIzaSyApaVYf0DC52utIq3s8G3xmKNAwleNpbVg"
      }
    })
      .then(response => {
        setArr(response.data.items)
        console.log("Fetched Videos:", response.data.items);
      })
      .catch(error => {
        console.error("Error fetching YouTube data", error)
      })
  }, [text])

  return (
    <>
      <div className="container p-3">
        <input
          type="text"
          className='form-control mb-3'
          placeholder="Search videos..."
          onChange={e => setText(e.target.value)}
        />

        {url &&
          <iframe
            width="100%"
            height="400"
            src={url}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        }

        <div className='col-md-12'>
          {
            arr.map((a, index) => (
              <div className='row p-3 bg-light mb-2' key={index}>
                <div className='col-md-4'>
                  <img src={a.snippet.thumbnails.default.url} alt="thumbnail" height="100" />
                </div>
                <div className='col-md-8'>
                  <a
                    href="#"
                    onClick={e => {
                      e.preventDefault();
                      setUrl("https://www.youtube.com/embed/" + a.id.videoId + "?autoplay=1")
                    }}
                  >
                    {a.snippet.title}
                  </a>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default App
