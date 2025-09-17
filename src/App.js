import logo from './logo.svg';
import './App.css';
import {useState} from "react";
import Cell from './component/cell.tsx';

export default function App() {
  const [cells, setCells] = useState(['','','','','','','','',''])
  const [go , setGo] =useState('circle')

  console.log(cells)

  return (
    <div className='container'>
    <div className="gameBoard">
{cells.map((cell, index)=>(
  <Cell id={index} go={go} setGo={setGo} key={index} cells={cells} setCells={setCells} cell={cell}/>
))}
    </div>
    {`its now ${go} turn!`}
    </div>  
  );
}


