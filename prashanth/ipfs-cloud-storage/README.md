# Decentralized Cloud Storage System using IPFS

A full-stack, secure cloud storage platform where users can upload, store, and retrieve files using the InterPlanetary File System (IPFS) rather than a centralized server. Features a professional dashboard UI with dark-mode aesthetic.

## Features Checklist
- [x] Clean professional UI design
- [x] Fully working Node.js/Express APIs
- [x] MongoDB integration for user and file metadata
- [x] Secure authentication system (JWT & bcrypt)
- [x] IPFS file storage using Helia (`@helia/unixfs`)
- [x] Automatic AES-256 File encryption and SHA-256 hashing
- [x] CID based retrieval
- [x] File history dashboard with status indicators
- [x] File Self-Destruct Timer capabilities

---

## 🚀 Running Instructions

Follow these step-by-step instructions to run the application locally on your machine.

### 1. Prerequisites
- Install **[Node.js](https://nodejs.org/)** (v18 or higher recommended)
- Install **[MongoDB Community Server](https://www.mongodb.com/try/download/community)** (or use MongoDB Atlas)
- Ensure you have **Postman** installed for API testing (optional, but requested).

### 2. How to set up MongoDB
1. Make sure the MongoDB service is running on your machine.
   * On Windows: Open Services, find `MongoDB Server` and start it.
2. The backend is pre-configured to connect to `mongodb://localhost:27017/ipfs-cloud-storage`. 
   * If using MongoDB Atlas, update the `MONGO_URI` in `backend/.env`.

### 3. How to install and start IPFS (Kubo) & Configure Helia
> **Note on Architecture:** This project utilizes **Helia**, the modern JavaScript implementation of IPFS, tightly integrated into the backend Node.js process using `@helia/unixfs` and an in-memory blockstore. This eliminates the strict absolute requirement of running an external IPFS Kubo daemon manually, making development much cleaner! The files are served directly to the IPFS decentralized network through the Helia node spun up alongside the Express server.

*If you still wish to run a companion Kubo node:*
1. Download Kubo from the [IPFS Distributions Page](https://dist.ipfs.tech/#kubo).
2. Extract and run the installer.
3. Open Terminal/PowerShell and initialize IPFS: `ipfs init`
4. Start the daemon: `ipfs daemon`.

### 4. How to install Node.js dependencies
Open your PowerShell/Terminal and navigate to the project directory:

```bash
cd backend
npm install
```
This installs Express, Mongoose, Helia, Multer, JSONWebToken, and all core dependencies.

### 5. How to run the backend server
While still in the `backend` folder, run the following command:
```bash
node server.js
```
You should see output similar to:
```
Helia IPFS Node started
MongoDB Connected: 127.0.0.1
Server running on port 5000
```

### 6. How to start the frontend & access the Dashboard
The frontend uses standard HTML/CSS/JS with no build steps needed.
1. Open the `frontend` folder.
2. Simply double-click on `login.html` to open it in your browser.
3. **Register** a new account.
4. Once registered, you will be redirected to the **Dashboard**. From there, you can navigate to the Upload page and start encrypting/uploading files to the IPFS network!

### 7. How to test APIs using Postman

You can test the backend directly without the UI using these configurations:

**1. Register User**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Body (JSON):** 
  ```json
  { "name": "Test User", "email": "test@test.com", "password": "password123" }
  ```

**2. Login User**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Body (JSON):** 
  ```json
  { "email": "test@test.com", "password": "password123" }
  ```
*Note: Copy the `token` from the response to use in the following requests.*

**3. Upload File**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/files/upload`
- **Headers:** `Authorization: Bearer <YOUR_TOKEN>`
- **Body (form-data):**
  - Key: `file`, Value: Select a file, Type: File
  - Key: `expiryTime`, Value: `2027-12-31T23:59:59` (Optional)

**4. Get History**
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/files/history`
- **Headers:** `Authorization: Bearer <YOUR_TOKEN>`

**5. Retrieve Download**
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/files/retrieve/<CID_FROM_HISTORY>`
- **Headers:** `Authorization: Bearer <YOUR_TOKEN>`

## Tech Stack
* **Frontend Layer**: Vanilla HTML5, CSS3, JavaScript (ES6 modules via standard browser APIs)
* **Backend Layer**: Node.js (v18+ using ESM), Express.js
* **Storage & Encryption Layer**: Crypto (Node built-in for AES-256 and SHA-256)
* **Decentralization Layer**: Helia IPFS, `@helia/unixfs`
* **Database Layer**: MongoDB (Mongoose Schema Modeling)
