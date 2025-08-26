import { useState } from "react";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";
import Confetti from "react-confetti";


export default function Lottery({n, winningSum}){
    let [ticket, setTicket] = useState(genTicket(n));
    let isWinning = sum(ticket) === winningSum;
    let buyTicket = () =>{
        setTicket(genTicket(n));
    }
    return(
        <div>
            <h2>Lottery Game!</h2>
            <div className="ticket">
                <Ticket ticket={ticket}/>
            </div>
            <button onClick={buyTicket}>Buy New Ticket</button>
            <h3>{isWinning && "Congratulations, You Won a Lottery!"}</h3>
            {isWinning && <Confetti />}
        </div>
    );

}