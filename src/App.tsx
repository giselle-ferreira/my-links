import { Description } from "./Components/Description/Description"
import { Footer } from "./Components/Footer/Footer"
import { Header } from "./Components/Header/Header"
import { LinksContainer } from "./Components/LinksContainer/LinksContainer"

function App() {

  return (
    <>
      <Header />
      <main>
        <Description />
        <LinksContainer />
      </main>
      <Footer />
    </>
  )
}

export default App
