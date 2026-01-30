import type { ColumnType } from "../types/kanban";
import Card from "./Card";

type Props = {
  column: ColumnType;
  columns: ColumnType[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
};

function Column({ column, columns, setColumns }: Props) {
  const addCard = () => {
    const title = prompt("Enter card title");
    if (!title) return;

    const updated = columns.map((col) =>
      col.id === column.id
        ? {
            ...col,
            cards: [...col.cards, { id: Date.now().toString(), title }],
          }
        : col,
    );

    setColumns(updated);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();

    const { cardId, fromColumn, fromIndex } = JSON.parse(
      e.dataTransfer.getData("text/plain"),
    );

    let movedCard: any;

    const updated = columns
      .map((col) => {
        if (col.id === fromColumn) {
          movedCard = col.cards[fromIndex];
          const newCards = [...col.cards];
          newCards.splice(fromIndex, 1);
          return { ...col, cards: newCards };
        }
        return col;
      })
      .map((col) => {
        if (col.id === column.id && movedCard) {
          return { ...col, cards: [...col.cards, movedCard] };
        }
        return col;
      });

    setColumns(updated);
  };

  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
    >
      <div
        className={`column-header ${
          column.id === "todo"
            ? "todo"
            : column.id === "inprogress"
              ? "inprogress"
              : "done"
        }`}
      >
        <span>{column.title}</span>
        <span className="counter">{column.cards.length}</span>
      </div>

      {column.cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          index={index}
          columnId={column.id}
          columns={columns}
          setColumns={setColumns}
        />
      ))}

      <button onClick={addCard}>+ Add Card</button>
    </div>
  );
}

export default Column;
