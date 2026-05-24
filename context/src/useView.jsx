import React, { useState } from 'react'

const useView = () => {
    const [view, setView] = useState("card");
    const toggleView = () => {
        setView(view === "card" ? "list" : "card")
    }
  return {view,toggleView}
}

export default useView
