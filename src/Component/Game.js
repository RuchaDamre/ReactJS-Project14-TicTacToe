import React from "react";
import './game.css';
import Range from "./util";

function Game() {
    const [turn, setTurn] = React.useState(true);
    const [result, setResult] = React.useState('');
    const [array, setArray] = React.useState(Array(9).fill(''));
    const [stop, setStop] = React.useState(false);

    function getResult(newArray) {
        const winningPattern = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
            [0, 3, 6],
            [1, 4, 7],
        ];

        for (let i = 0; i < winningPattern.length; i++) {
            const [x, y, z] = winningPattern[i];

            if (newArray[x] && newArray[x] === newArray[y] && newArray[x] === newArray[z]) {
                setResult(newArray[x]);
                setStop(true);
                return newArray[x];
            }
        }
        return null;
    }

    function handleClick(index) {
        if (array[index])
            return;
        else {
            const newArray = [...array];
            newArray[index] = turn ? 'X' : 'O';
            setArray(newArray);
            setTurn(!turn);
            getResult(newArray);
        }
    }

    function handleRestart() {
        setArray(Array(9).fill(''));
        setStop(false);
        setTurn(true);
        setResult('');
    }

    return (
        <main>
            <h2>Tic Tac Toe</h2>
            <div className="container">
                {
                    Range(3).map((_, row) => {
                        return <div key={`row-${row}`} className="row">
                            {
                                Range(3).map((_, col) => {
                                    let index = row * 3 + col;
                                    return <div key={index} onClick={() => handleClick(index)} className='column'>
                                        {array[index]}
                                    </div>
                                })
                            }
                        </div>
                    })
                }
            </div>
            {stop ? (
                <h3>Winner is {result}! Please restart the Game</h3>
            ) : (array.every((num) => num !== '') ? (
                <h3>This is a draw! Please restart the game.</h3>
            ) : (
                <h3>Next Player is {turn ? 'X' : 'O'}</h3>
            ))}

            <button onClick={handleRestart}>Restart</button>
        </main>
    )
}

export default Game;