# Kanban Board - Freelancer Task Manager

A minimal, distraction-free Kanban board application built for freelancers to manage their tasks efficiently.

## Features

- ✅ **Drag and Drop**: Native browser DragEvent API implementation
- ✅ **Task Management**: Add, edit, and delete tasks
- ✅ **Client Color-Coding**: Automatic color assignment for client identification
- ✅ **Data Persistence**: Automatic localStorage synchronization
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile
- ✅ **Clean UI**: Professional, minimal design with Tailwind CSS

## Tech Stack

- React 18 (with hooks)
- Tailwind CSS
- React Router
- Parcel bundler
- Native DragEvent API (no external libraries)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:1234`

### Build

```bash
npm run build
```

## Project Structure

```
/src
  /components
    - Board.jsx       # Main board component
    - Column.jsx      # Column component with drop zones
    - Card.jsx        # Task card component
    - AddCardForm.jsx # Form for adding new tasks
  /context
    - BoardContext.jsx # State management with Context API
  /pages
    - Home.jsx        # Home page
  - App.jsx           # Main app component with routing
  - index.js          # Entry point
  - index.html        # HTML template
  - styles.css        # Tailwind CSS imports
```

## Usage

1. **Add Tasks**: Click the "+ Add Task" button below any column
2. **Edit Tasks**: Click on any task card to edit it
3. **Delete Tasks**: Click the delete icon on a task card
4. **Move Tasks**: Drag and drop tasks between columns
5. **Client Tagging**: Add a client name to automatically color-code tasks

## Default Columns

- **Backlog**: New tasks
- **In Progress**: Active work
- **Review**: Tasks awaiting review
- **Completed**: Finished tasks

## Browser Support

Works in all modern browsers that support:
- ES6+
- DragEvent API
- localStorage
