import React,{useState,useEffect} from "react";
function App(){
  //time ->state variable to hold the current time
  //setTime ->function to update the time state variable
  //useState(new Date()) initializes the time state variable with 
  //the current date and time
  const [time, setTime]= useState(new Date());
  //useEffect is a React hook that allows you to perform side
  //effects in functional components.
  //In this case, it sets up an interval to update the time
  //every second
  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date());
      
    }, 1000);
    //cleanup function to clear the interval when the component
    //unmounts
    //[]as the second argument to useEffect means that this effect
    //will only run once when the component mounts and will not run
    //on subsequent re-renders.
    return () => clearInterval(timerID);
  },[]);
  return (
    <div className="App">
      <h1>Live Clock</h1>
      <p>{time.toLocaleDateString()}</p>
    </div>
  )
}
export default App;