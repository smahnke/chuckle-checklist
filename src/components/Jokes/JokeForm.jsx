import { useState } from "react"
import { getAllJokes, createJoke, updateJoke } from "../../services/JokeService"

    export const JokeForm = () => {
        const [showToldOnly, setShowToldOnly] = useState(false)
        const [newJokes, setNewJokes] = useState("")
        const [allJokes, setAllJokes] = useState([])

    return (
        <div className="joke-add-form">
            <input
              className="joke-input"
              type="text"
              placeholder="New One Liner"
              value={newJokes}
              onChange={(event) => {
              // What's the value of event?
              setNewJokes(event.target.value)
            }}
            />
            <button
                className='joke-input-submit'
                onClick={() => {
                  setShowToldOnly(true)
                  const jokeToSend = {
                    text : newJokes,
                    told: false
                  }
                  
                  createJoke(jokeToSend)
                    .then(() => getAllJokes())
                    .then((jokesArray) => {
                      setAllJokes(jokesArray)
                      setNewJokes("")
                    })
                }}
              >Submit</button>
          </div>
    )}