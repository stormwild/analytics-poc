# Customer Analytics Component POC

This repository contains the Proof of Concept (POC) for the **Customer Analytics Component** (Task B1) of the Full-Stack Engineer Technical Assessment.

It demonstrates a modern, responsive, and type-safe implementation of a teacher's dashboard using **React**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Responsive Design:** Optimized for both desktop and mobile devices.
- **Data Visualization:** Clean, readable table displaying student performance.
- **Interactive Filtering:** Filter students by subject (Math, Science, etc.).
- **Real-time Aggregation:** Automatically calculates and updates the class average score based on the filtered view.
- **Reusable Components:** Built with a generic `DataTable` component for scalability.

## Tech Stack

- **Framework:** React (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Hooks (`useState`, `useMemo`)

## Screenshots

### Desktop View

![Desktop Dashboard](docs/img/localhost_5173_.png)

### Mobile View

![Mobile Dashboard](docs/img/localhost_5173_(Samsung%20Galaxy%20A51_71).png)

### Mobile View (Scrolled)

![Mobile Dashboard Scrolled](docs/img/localhost_5173_(Samsung%20Galaxy%20A51_71)%20(1).png)

## Getting Started

1. Install dependencies:

    ```bash
    npm install
    ```

2. Run the development server:

    ```bash
    npm run dev
    ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/components/dashboard.tsx`: Main container component.
- `src/components/dashboard-header.tsx`: Header component with summary stats.
- `src/components/dashboard-controls.tsx`: Filter controls component.
- `src/components/data-table.tsx`: Generic, reusable table component.
- `src/data/classData.ts`: Mock data source.
- `src/types/student.ts`: TypeScript definitions.

For the original Vite documentation, see [react-vite.md](docs/react-vite.md).
