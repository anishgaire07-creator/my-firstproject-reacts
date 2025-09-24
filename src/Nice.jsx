import './App.css';
import Nav from './Nev';
import { useState } from 'react';
import Capture from "./assets/Capture.PNG";
import harka from "./assets/harka.PNG";
import kpchor from "./assets/kp chor.PNG";
import sagar from "./assets/sagar.PNG";
import Progressbar from './progressbar';

function Hello() {
  const [number1, setNumber1] = useState(0);
  const [number2, setNumber2] = useState(0);
  const [number3, setNumber3] = useState(0);
  const [number4, setNumber4] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);

  const number5 = number1 + number2 + number3 + number4;

  const handleVote = (setter) => {
    if (!hasVoted) {
      setter(prev => prev + 1);
      setHasVoted(true);   
    }
  };

  return (
    <div>
      <Nav />
      <div className='contaner'>

        <div className="li" style={{ textAlign: "center" }}>
          <img src={Capture} alt='balan' style={{ height: '150px', width: "150px" }} />
          <br />
          <button disabled={hasVoted} onClick={() => handleVote(setNumber1)}>Balan</button>
          <br />
          <Progressbar value={number1} />
        </div>

        <div className="li" style={{ textAlign: "center" }}>
          <img src={harka} alt='Harka' style={{ height: '150px', width: "150px" }} />
          <br />
          <button disabled={hasVoted} onClick={() => handleVote(setNumber2)}>Harka</button>
          <br />
          <Progressbar value={number2} />
        </div>

        <div className="li" style={{ textAlign: "center" }}>
          <img src={sagar} alt='sagar' style={{ height: '150px', width: "150px" }} />
          <br />
          <button disabled={hasVoted} onClick={() => handleVote(setNumber3)}>Sagar</button>
          <br />
          <Progressbar value={number3} />
        </div>

        <div className="li" style={{ textAlign: "center" }}>
          <img src={kpchor} alt='kp oli' style={{ height: '150px', width: '150px' }} />
          <br />
          <button disabled={hasVoted} onClick={() => handleVote(setNumber4)}>KP-Chor</button>
          <br />
          <Progressbar value={number4} />
        </div>

        <div>
          Total VOT: {number5}
        </div>

      </div>
    </div>
  );
}

export default Hello;
