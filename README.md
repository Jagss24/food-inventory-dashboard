# Food Inventory Dashboard

A responsive inventory management dashboard built with React, TypeScript, and Vite. The project follows a production-minded structure while using `json-server` and `db.json` as a mock backend for demonstration.

## Functionality

- Dashboard summary for total, recently added, and low/out-of-stock items
- Food item listing with search, sorting, pagination, and status indicators
- Create, read, update, and delete food items
- Shared add/edit form with validation
- Responsive loading, empty, and error states

Some icons and controls are included to make the interface visually complete; only inventory-related actions are functional.

## Approach

- Features are grouped by page, with smaller UI components and feature-specific hooks kept close to where they are used.
- API endpoints, query keys, and route paths are stored in shared constants to avoid hard-coded values.
- Reusable UI components handle inputs, selects, buttons, modals, tables, and pagination.
- TypeScript request and response interfaces keep the data flow predictable.
- Server state, caching, refetching, and mutation invalidation are handled with TanStack React Query.
- The table is built with TanStack Table, while React Hook Form manages form state and validation.

## API and Mock Data

Axios is configured once, and reusable typed HTTP helpers wrap `GET`, `POST`, `PATCH`, and `DELETE` requests. Feature-level API functions use these helpers, while React Query hooks expose the data to the UI.

`json-server` provides the mock CRUD API from `db.json`. Since no real file-storage service is connected, image selection is demonstrated by saving a predefined image URL. In a production backend, the selected file would be uploaded first and the returned URL would be stored with the food item.

## Main Libraries

- React, TypeScript, Vite, Tailwind CSS
- TanStack React Query and TanStack Table
- React Hook Form
- Axios and JSON Server
- React Router
- Headless UI, Lucide React, and Sonner

## Run Locally

```bash
npm install
npm run server
npm run dev
```

The mock API runs on port `3001`; Vite prints the application URL in the terminal.
