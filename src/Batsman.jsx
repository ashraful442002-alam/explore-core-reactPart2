import { useState } from "react"

export default function Batsmen(){
    const [four, setFour]= useState(0);
    const [six, setSix] = useState(0);

    


    const[runs, setRuns]=useState(0);
    const handleSingle = () =>{
        const updatedRun = runs+1;
        setRuns(updatedRun);
    }

    const handleFour =()=>{
        const updatedRun = runs+4;
        setRuns(updatedRun);
        const updatedFour = four+1;
        setFour(updatedFour);
    }

    const handleSix = ()=>{
        const updatedRun = runs +6;
        setRuns(updatedRun);
        const updatedSix = six +1;
        setSix(updatedSix);
    }

    return(
        <div>
            <h3>Player : Shakib Al Hasan</h3>
            <h4>Score: {runs}</h4>
            <p>Four: {four}</p>
            <p>Six: {six} </p>

            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>

        </div>
    )
}