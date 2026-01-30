import { useState } from "react";
import type { CardType, ColumnType } from "../types/kanban";

type Props = {
  card: CardType;
  index: number;
  columnId: string;
  columns: ColumnType[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
};

function Card({ card, index, columnId, columns, setColumns }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  const deleteCard = () => {
    const updated = columns.map((col) =>
      col.id === columnId
        ? { ...col, cards: col.cards.filter((c) => c.id !== card.id) }
        : col,
    );
    setColumns(updated);
  };

  const saveEdit = () => {
    const updated = columns.map((col) =>
      col.id === columnId
        ? {
            ...col,
            cards: col.cards.map((c) =>
              c.id === card.id ? { ...c, title: value } : c,
            ),
          }
        : col,
    );
    setEditing(false);
    setColumns(updated);
  };

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData(
      "text/plain",
      JSON.stringify({
        cardId: card.id,
        fromColumn: columnId,
        fromIndex: index,
      }),
    );
  };

  return (
    <div className="card" draggable onDragStart={onDragStart}>
      {editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={saveEdit}
          autoFocus
        />
      ) : (
        <p onDoubleClick={() => setEditing(true)}>{card.title}</p>
      )}

      <button onClick={deleteCard}>🗑</button>
    </div>
  );
}

export default Card;
