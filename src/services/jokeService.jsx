export const getAllJokes = () => {
    return fetch(`http://localhost:8088/jokes`).then((res) => res.json())
}

export const createJoke = (jokeObject) => {
  return fetch("http://localhost:8088/jokes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(jokeObject)
  })
}

export const updateJoke = (editedJoke) => {
  return fetch (`http://localhost:8088/jokes/${editedJoke.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(editedJoke)
  })
}