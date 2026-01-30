# Kanban Board Assignment

This project implements a Kanban Board using React, TypeScript, and Vite, focusing on clean component design and state management.

## Features

- Three columns: Todo, In Progress, Done
- Add and delete cards in any column
- Drag and drop cards between columns
- Preserve card order while moving
- Inline edit card title
- Responsive layout (columns stack on small screens)
- Initial mock data included

## Tech Stack

- React
- TypeScript
- Vite
- HTML5 Drag and Drop
- Basic CSS for styling

## Approach

The board state is managed at the top level and passed down to columns and cards.  
Drag and drop is implemented using native HTML5 APIs.  
The UI is kept clean and minimal to focus on functionality and component structure.

## Run the project

```bash
npm install
npm run dev
``
```
