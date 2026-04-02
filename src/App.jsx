import { useState } from 'react'

function App() {
  const [color, setColor] = useState("lemonchiffon")

  return (
    <>
    <div className="w-full h-screen duration-200" style={{ backgroundColor: color}}>
    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("red")}>
        red
      </button>
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("lavender")}>
        lavender
      </button>
       <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("pink")}>
        pink
      </button>
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("yellow")}>
        yellow
      </button>
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("blue")}>
        blue
      </button>
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("green")}>
        green
      </button>
      <button className="outline-none px-3 py-2 rounded-xl text-black shadow-lg" onClick={() => setColor("white")}>
        default
      </button>


      </div>
    </div>
    </div>
  
    </>
  )
}

export default App
