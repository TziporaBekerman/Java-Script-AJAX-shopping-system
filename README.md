# Shopping List Management System

A client-side shopping list application built with Vanilla JavaScript, featuring a custom AJAX implementation, user authentication, and full CRUD operations — all powered by localStorage for data persistence.

⚠️ This app runs entirely in the browser with no backend server required.

## Features

**User Authentication** — Login and registration system with session management  
**Shopping List Management** — Full CRUD operations for products  
**Search Functionality** — Real-time product search across user lists  
**Multi-User Support** — Each user maintains their own isolated shopping list  
**Custom AJAX Library** — FAJAX (Fake AJAX) simulates HTTP requests with localStorage  
**Single Page Application** — Smooth navigation without page reloads  

## Tech Stack

**Frontend:**
- HTML5
- CSS3 with gradient backgrounds and modern UI
- Vanilla JavaScript (ES6+)

**Architecture:**
- Custom AJAX implementation (FAJAX)
- Client-side routing (SPA)
- localStorage for data persistence
- MVC-inspired structure

## Project Structure

```
java-script-ajax-shopping-system/
├── html/
│   └── main.html           # Main application page
├── css/
│   └── app.css             # Styling and UI design
├── js/
│   ├── app.js              # Helper functions
│   ├── FAJAX.js            # Custom AJAX library
│   ├── Client.js           # HTTP request handlers
│   ├── ListServer.js       # Shopping list server logic
│   ├── dbList.js           # Shopping list database
│   ├── Product.js          # Product class
│   ├── logInSignUp.js      # Authentication UI
│   ├── userServer.js       # User server logic
│   ├── userDB.js           # User database
│   ├── network.js          # Network simulation layer
│   └── spa.js              # Single Page Application routing
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or Node.js required

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd java-script-ajax-shopping-system
   ```

2. Open the application:
   ```bash
   # Simply open the HTML file in your browser
   open html/main.html
   # Or on Windows:
   start html/main.html
   ```

## Usage

1. **Register** — Create a new account with name, email, and password
2. **Login** — Access your personal shopping list
3. **Add Products** — Click the ➕ button to add items with name and quantity
4. **Update Quantity** — Use the ✏️ button to modify product amounts
5. **Delete Products** — Remove items with the 🗑️ button
6. **Search** — Use the search bar to filter products by name
7. **Logout** — Exit your session securely

## Key Features Breakdown

### Custom AJAX (FAJAX)
Simulates HTTP requests (GET, POST, PUT, DELETE) with:
- Asynchronous callbacks
- Status codes (200, 400, 404)
- Response handling
- Network delay simulation

### Data Management
- **Users Database** — Stores user credentials and profiles
- **Shopping Lists Database** — Maintains product lists per user
- **Session Management** — Tracks current logged-in user

## Architecture

```
Client Layer (UI)
    ↓
Client.js (HTTP Requests)
    ↓
FAJAX.js (AJAX Simulation)
    ↓
Network.js (Routing)
    ↓
Server Layer (ListServer.js / userServer.js)
    ↓
Database Layer (dbList.js / userDB.js)
    ↓
localStorage (Persistence)
```

## Data Schema

**Users:**
```javascript
{
  name: string,
  mail: string,
  password: string
}
```

**Products:**
```javascript
{
  name: string,
  amount: number
}
```

**Storage Structure:**
```javascript
{
  users: [User],
  usersStorage: {
    [userEmail]: [Product]
  },
  currentUser: string
}
```

## Limitations

- Data stored in localStorage (cleared when browser cache is cleared)
- No server-side validation
- Passwords stored in plain text (demonstration purposes only)
- Single-device usage (no cloud sync)

## Author

Developed as part of a Fullstack JavaScript development course.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
