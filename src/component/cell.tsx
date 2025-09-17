type CellProps = {
  go: string;
  setGo: () => void;
  id: number;
  cells: string[];
  setCells;
  cell: string;
};

const Cell = ({ go, setGo, id, cells, setCells, cell }: CellProps) => {
  const handleClick = (e) => {
    const taken = !!cells[id];

    if (!taken) {
      if (go === "circle") {
        handleCellChange("circle");
        setGo("cross");
      } else if (go === "cross") {
        handleCellChange("cross");
        setGo("circle");
      }
    }
  };

  const handleCellChange = (cellToChange: string) => {
    let copyCells = [...cells];
    copyCells[id] = cellToChange;
    setCells(copyCells);
  };
    
  return (
    <div className="square" onClick={handleClick}>
      <div className={cell}>{cell ? (cell === "circle" ? "O" : "X") : ""}</div>
    </div>
  );
};

export default Cell;
