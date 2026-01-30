import { useState } from "react";
import type { ColumnType } from "../types/kanban";
import Column from "./Column";
import "./kanban.css";

const initialColumns: ColumnType[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "t1", title: "Complete IKIGAI book" },
      { id: "t2", title: "Mouthwash" },
      { id: "t3", title: "Review trip itinerary" },
    ],
  },
  {
    id: "inprogress",
    title: "In Progress",
    cards: [
      { id: "i1", title: "Learning guitar chords" },
      { id: "i2", title: "Learning django" },
      { id: "i3", title: "Gym workout" },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "d1", title: "Book 2 " },
      { id: "d2", title: "Breaking bad series" },
    ],
  },
];

function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns);

  return (
    <div className="board">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          columns={columns}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
}

export default KanbanBoard;
