# Polyline Editor

An interactive, canvas-based web application for creating, editing, and managing multiple polylines. The **Polyline Editor** provides intuitive drawing tools and real-time visual feedback, allowing users to create, modify, style, and export polylines.

---

## 🌟 Key Features

### Drawing and Editing
- **Draw Mode:** Click on the canvas to add points and create polylines.
- **Move Mode:** Select and drag existing points to reposition them.
- **Delete Mode:** Remove individual points from polylines.
- **Undo / Redo:** Undo or restore previous drawing actions.
- **Clear Canvas:** Remove all polylines and start a new drawing.
- **Refresh Canvas:** Redraw polylines while maintaining their styles.

### Styling and Export
- **Line Styling:** Customize line color and width.
- **Point Styling:** Customize point color and radius.
- **PNG Export:** Download the current canvas as a PNG image.

### Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + Z` | Undo |
| `Ctrl + Y` | Redo |
| `Ctrl + S` | Export as PNG |
| `Ctrl + Delete` | Clear canvas |
| `B` | Switch to Draw mode |
| `M` | Switch to Move mode |
| `D` | Switch to Delete mode |
| `R` | Refresh canvas |
| `Q` | Quit |

---

## 🛠 Implementation Details

- **Canvas-Based Rendering:** Uses HTML5 Canvas and JavaScript for dynamic drawing and rendering.
- **Mouse Interactions:** Hovering over points highlights them with a glow effect and tooltip status.
- **Real-Time Preview:** Displays point previews while drawing.
- **State Management:** Maintains undo/redo stacks, the current polyline, and saved polylines.
- **Performance:** Supports a maximum of 100 polylines.
- **Responsive Layout:** Uses CSS Flexbox and relative units to adapt the editor interface to different screen sizes.

---

## 🎨 User Interface

- Modern interface with gradient headers and soft shadows.
- Left-side panel for line and point styling controls.
- Top toolbar for drawing modes, editing actions, and export options.
- Bottom status bar for real-time interaction feedback and hovered-point information.

---

## 📂 Project Structure

```text
project-root/
│
├── backend/            # Node.js and Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── code/               # Frontend application
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── doc/                # Project documentation (Markdown and PDF)
├── assets/             # Images, screenshots, and diagrams
└── README.md           # Project overview and setup instructions
```

---

## 🚀 Frontend Setup

### Prerequisites
A modern web browser such as Google Chrome, Microsoft Edge, or Firefox.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Sana-212/hci-lab-polyline-editor.git
   ```

2. Open the project folder.

3. Navigate to the `code` directory.

4. Open `index.html` in your preferred browser.

### Usage

- Select a drawing mode from the toolbar.
- Create polylines by adding points to the canvas.
- Move or delete points using the corresponding modes.
- Customize line and point styles using the styling panel.
- Export your drawing using the Export button or `Ctrl + S`.

---

## ⚙️ Backend Setup

The backend is built with **Node.js, Express.js, and MongoDB Atlas**. It currently provides user authentication and JWT-based protection for API routes.

### Technology Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv
- CORS

### Prerequisites

Install the following before running the backend:

- Node.js and npm
- Git
- A MongoDB Atlas account and database

### Installation

1. Clone the repository if you have not already:

   ```bash
   git clone https://github.com/Sana-212/hci-lab-polyline-editor.git
   ```

2. Navigate to the backend directory:

   ```bash
   cd hci-lab-polyline-editor/backend
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env` file inside the `backend` directory.

Add the following environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
PORT=5000
```

Replace the placeholder values with your own MongoDB connection string and a securely generated JWT secret.

**Important:** The `.env` file contains sensitive credentials and is excluded from version control. Never commit or upload it to GitHub.

### Running the Backend

Start the development server:

```bash
npm run dev
```

To start the server without Nodemon:

```bash
npm start
```

When the server starts successfully, the terminal should display:

```text
MongoDB connected successfully
Server running on port 5000
```

The backend test route can be accessed at:

`http://localhost:5000`

---

## 🔐 Authentication API

The backend currently provides the following authentication endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Authentication and Security

- User passwords are hashed using bcryptjs before being stored.
- JWT tokens are generated after successful registration and login.
- Protected API routes use JWT authentication middleware.
- Protected requests require a valid Bearer token in the Authorization header.

**Authorization Header Example:**

```text
Authorization: Bearer <your_jwt_token>
```

---

## ⚡ Project Notes

- The editor supports a maximum of 100 polylines.
- Exceeding the polyline limit displays a warning.
- The `Q` shortcut clears the canvas and closes the application interface.
- Drawing interactions are reflected immediately in the status bar.
- Backend authentication requires a valid MongoDB connection and environment configuration.

---

## 👨‍💻 Technologies Used

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Canvas API
- CSS Flexbox

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)