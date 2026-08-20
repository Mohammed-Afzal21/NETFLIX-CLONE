import Navbar from "./components/Navbar"
import Trends from "./components/Trends"
import Reasons from "./components/Reasons"
import Footer from "./components/Footer"
import Question from "./components/Question"
import Subscription from "./components/Subscription"
const App = () => {
  return (
  <>
    <div className=" bg-black px-30 text-white">
  <Navbar/>
  <Trends/>
  <Reasons/>
  <Footer/>
  <Question/>
  <Subscription/>
</div>

  </>
  )
}

  export default App;