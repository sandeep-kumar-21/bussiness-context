# StartupDeals | Premium SaaS Benefits Marketplace

StartupDeals is a high-end Full-Stack platform that bridges the gap between early-stage founders and premium SaaS tools. Built to satisfy the rigorous requirements of the Startup Benefits Platform assignment, it features a robust MERN architecture, JWT-secured transactions, and a custom 3D particle system.

## Visual Tour

### Landing page
![alt text](image.png)

### Deals page
![alt text](image-1.png)

### Dashboard
![alt text](image-2.png)

---

## End-to-End Application Flow

1. **Discovery & Onboarding**: Founders land on a premium SaaS-style landing page featuring a custom HTML5 Canvas 3D sphere.
2. **Secure Identity**: Registration and Login flows utilize Bcrypt hashing on the backend and JWT issuance for stateless session management.
3. **The Marketplace**: A dynamic Deals Listing page allows users to search and filter benefits by categories like "Cloud," "Marketing," and "Productivity".
4. **The Verification Gate**: High-value deals are "Locked." The frontend visually communicates restrictions, while the backend middleware prevents unverified founders from claiming these perks.
5. **Real-time Claiming**: Clicking "Claim" initiates a `POST` request that validates eligibility and creates a persistent `Claim` record linked to the user's profile.
6. **Founder Dashboard**: A centralized hub where users manage their profile and track claim statuses (Pending/Approved).

---

## Technical Architecture

### Authentication Strategy
* **JWT Persistence**: Tokens are stored in `localStorage` and synchronized across the App Router using a `ClientLayout` wrapper.
* **Axios Interceptor**: A centralized API instance automatically attaches the `Bearer` token to every outgoing request.
* **Route Protection**: The backend `protect` middleware decodes the JWT and attaches the `User` object to the request, ensuring only authenticated users can access `/api/claims`.

### Data Modeling (Mongoose)
* **User**: Name, Email (Unique), Password (Hashed), Company, and `isVerified` status.
* **Deal**: Partner name, value (e.g., "$5k Credits"), `isLocked` flag, and category.
* **Claim**: A relational model linking `userId` and `dealId` with an `enum` status of `[pending, approved, rejected]`.

### UI/UX & Animations
* **3D Visuals**: The "Hero3D" component uses a particle system and rotating sphere logic to provide a high-value visual anchor.
* **Micro-interactions**: Every button and card utilizes `framer-motion` for `whileHover` and `whileTap` effects.
* **Skeleton Screens**: Custom `DealCardSkeleton` components prevent layout shift during API fetching, ensuring a smooth user experience.

---

## API Documentation (Key Endpoints)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Create a new founder account | No |
| POST | `/api/auth/login` | Authenticate and receive JWT | No |
| GET | `/api/deals` | Fetch all deals with optional filters | No |
| POST | `/api/claims` | Claim a deal (Locked deals check `isVerified`) | Yes |
| GET | `/api/claims/me` | Fetch claims for the logged-in user | Yes |

---

## Production Readiness & Scalability

* **Environment Safety**: Sensitive data like `MONGO_URI` and `JWT_SECRET` are managed via `.env` files.
* **Error Handling**: Implemented global error-handling middleware in Express to provide clean, standardized JSON responses.
* **Scalability**: Designed with a clear separation of concerns (Controllers vs. Routes vs. Models) to allow for easy extensibility.

## Installation & Setup

1. **Clone the repo**
2. **Server Setup**:
   ```bash
   cd server
   npm install
   # Add MONGO_URI and JWT_SECRET to .env
   node seeder.js # Seed initial deals
   npm start ```

3. **Frontend Setup**:
    ```bash
    cd client
    npm install   
    npm run dev ```