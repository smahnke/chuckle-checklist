import "./Jokes.css"
import { useState, useEffect } from "react"
import { getAllJokes, createJoke, updateJoke } from "../../services/JokeService"

export const JokeList = () => {
    const [allJokes, setAllJokes] = useState([])
      const [newJokes, setNewJokes] = useState("")
      const [toldJokes, setToldJokes] = useState([])
      const [untoldJokes, setUntoldJokes] = useState([])
      const [showToldOnly, setShowToldOnly] = useState(false)
    
      const toggleToldJoke = (joke) => {
        const editedJoke = {
          ...joke,
          told: !joke.told
        }
    
        updateJoke(editedJoke)
          .then(() => getAllJokes())
          .then((jokesArray) => {
            setAllJokes(jokesArray)
          })
      }
    
      const handleDelete = (id) => {
        const updatedJokes = allJokes.filter(joke => joke.id !==id);
        setAllJokes(updatedJokes);
      }
    
      useEffect(() => {
        getAllJokes().then((jokesArray) => {
        setAllJokes(jokesArray)
        console.log("joke set!")
      })
      }, [])
    
      useEffect(() => {
        const told = allJokes.filter((joke) => joke.told === true)
        const untold = allJokes.filter((joke) => joke.told === false)
    
        setToldJokes(told)
        setUntoldJokes(untold)
      }, [allJokes])
    
      // useEffect(() => {
      //   if (showToldOnly) {
      //     const toldJokes = allJokes.filter((joke) => joke.told === true 
      //   )
      //   setFilteredJokes(allJokes)
      //   } else {
      //     setFilteredJokes(newJokes)
      //   }
      // }, [showToldOnly, newJokes])
    
    
      return ( 
        <div className="app-heading">
          <h1 className="app-heading-text">Chuckle Checklist</h1>
          <h2>Add Joke</h2>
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
          <p>{newJokes}</p>
      
        <div className="joke-lists-container">
          <div className="joke-list-container">
            <article>
              <h2>Told Jokes <span className="told-count">({toldJokes.length})</span></h2>
    
              {toldJokes.map((joke) => {
                return (
                  <li className="joke-list-item" key={joke.id}>
                    <p className="joke-list-item-text">{joke.text}</p>
    
                    <button 
                      onClick={() => toggleToldJoke(joke)}>
                        <i className="fa-regular fa-face-laugh" />
                    </button>
    
                    <button onClick={() =>      handleDelete(joke.id)}><i className="fa-solid fa-trash"></i>
                    </button>
                  </li>
                )
              })}
            </article>
          </div>
          <div className="joke-list-container">
            <article>
              <h2>
                Untold Jokes <span className="untold-count">({untoldJokes.length})</span>
              </h2>
    
              {untoldJokes.map((joke) => {
                return (
                  <li className="joke-list-item" key={joke.id}>
                    <p className="joke-list-item-text">{joke.text}</p>
    
                    <button
                      onClick={() => toggleToldJoke(joke)}
                    >
                      <i className="fa-regular fa-face-meh" />
                    </button>
    
                    <button onClick={() => handleDelete(joke.id)}><i className="fa-solid fa-trash"></i></button>
                  </li>
                )
              })}
            </article>
          </div>
        </div>
      </div>
      )
}