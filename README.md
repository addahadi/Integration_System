# React + Express Enterprise Core Architecture

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Version: 1.0.0](https://img.shields.io/badge/Version-1.0.0-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg?logo=react)
![Express](https://img.shields.io/badge/Express-4.18.2-000000.svg?logo=express)

A production-ready, highly decoupled full-stack architecture designed for scale. This boilerplate establishes a bulletproof communication bridge between a Node.js/Express backend and a React frontend using standardized error keys, centralized API management, and seamless multilingual support.

---

## ✨ Core Features

* **Centralized API Pipeline (`ApiManager`):** Completely eliminates `try...catch` spaghetti in UI components. All data fetching, caching, and error handling route through a single chokepoint.
* **Smart Zod Validation:** The backend acts as the single source of truth for validation. 422 Unprocessable Entity errors are automatically caught, translated, and mapped directly to frontend form inputs.
* **Multilingual by Default:** The backend never sends human-readable text. It sends standardized Keys (e.g., `ERROR_USER_NOT_FOUND`), which the frontend instantly translates based on user preference.
* **Advanced UI Ergonomics:** Built-in support for Optimistic UI updates, file upload progress tracking, and an "Anti-Flash" delayed loading hook to prevent jarring UI strobes on fast networks.
* **Race Condition Protection:** Native request cancellation using `AbortController` to prevent memory leaks and state updates on unmounted components.
* **Clean Controllers:** The Express backend utilizes custom async wrappers and a global error chokepoint, keeping business logic incredibly clean.

---

## 📂 Architecture Overview

```text
📦 project-root
 ┣ 📂 backend
 ┃ ┣ 📂 controllers       # Pure business logic (No try-catch blocks)
 ┃ ┣ 📂 middleware        # globalErrorHandler.js (The chokepoint)
 ┃ ┗ 📂 utils             # AppError.js & catchAsync.js
 ┗ 📂 frontend
   ┗ 📂 src
     ┗ 📂 api
       ┣ 📜 ApiManager.js         # The centralized data pipeline
       ┣ 📜 apiClient.js          # Axios interceptor for payload extraction
       ┣ 📜 queryClientSetup.js   # Imperative React Query configuration
       ┣ 📜 translations.js       # Multilingual dictionary (English/Arabic)
       ┗ 📜 useDelayedLoading.js  # Anti-flash loading hook
```

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have Node.js (v18+) installed.

### 2. Backend Setup

Navigate to the backend directory, install dependencies, and start the development server.

```bash
cd backend
npm install
npm run dev

```

*The backend runs on `http://localhost:3000` by default.*

### 3. Frontend Setup

Navigate to the frontend directory, install dependencies, and start the Vite development server.

```bash
cd frontend
npm install
npm run dev

```

*Ensure you create a `.env` file in the frontend directory with `VITE_API_URL=http://localhost:3000`.*

---

## 💡 Usage Examples

### The UI Component (Frontend)

Notice how "dumb" the UI component is. It handles zero business logic, zero `try-catch` blocks, and knows nothing about the underlying HTTP client. It simply triggers the lifecycle.

```javascript
import ApiManager from '../api/ApiManager';
import apiClient from '../api/apiClient';

const CreateCategoryForm = ({ formData }) => {
  const handleSubmit = () => {
    ApiManager.executeMutation({
      mutationFn: () => apiClient.post('/categories', formData),
      invalidateKeys: [['categories']], // Auto-sync cache on success
      
      onStart: () => setButtonLoading(true),
      
      onSuccess: (data, localizedMessage) => {
        showToast(localizedMessage, 'success');
      },
      
      onError: ({ message, fields }) => {
        showToast(message, 'error');
        if (fields) mapErrorsToForm(fields); // Auto-maps translated Zod errors
      },
      
      onFinal: () => setButtonLoading(false)
    });
  };

  return <button onClick={handleSubmit}>Save</button>;
};

```

### The Controller (Backend)

No repetitive `try-catch` blocks. If Zod validation fails, or the database crashes, the `catchAsync` wrapper automatically sends the failure to the global error handler.

```javascript
import { z } from 'zod';
import catchAsync from '../utils/catchAsync.js';
import AppError from '../utils/AppError.js';

const schema = z.object({ name: z.string().min(3, { message: 'ERR_NAME_TOO_SHORT' }) });

export const createCategory = catchAsync(async (req, res, next) => {
  const validation = schema.safeParse(req.body);

  if (!validation.success) {
    const fields = {};
    validation.error.issues.forEach(i => fields[i.path[0]] = i.message);
    return next(new AppError('ERROR_VALIDATION_FAILED', 422, fields));
  }

  // Database action here...

  res.status(201).json({ 
    status: 'success', 
    messageKey: 'SUCCESS_CATEGORY_CREATED', 
    data: validation.data 
  });
});

```

---

## 🛠 Tech Stack

* **Frontend:** React 18, Vite, Axios, TanStack React Query (v5), React Hook Form
* **Backend:** Node.js, Express, Zod

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.