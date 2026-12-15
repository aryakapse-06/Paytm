# Paytm Wallet

A Paytm-inspired demo wallet built with React, Express and MongoDB. Create an account, find another user by name or email, and send them demo money. Each new wallet starts with a random balance between ₹1 and ₹10,000.

This is a learning project. All balances are simulated. The app has no connection to Paytm, UPI or a bank.

## Try a transfer

1. Sign up with a test email and sign in to see your balance.
2. Sign out and create a second account with a different email.
3. Sign in to the second account and search for the first account on the dashboard.
4. Select **Send**, enter ₹1, review the recipient and confirm.
5. The **Money sent** page shows the amount and recipient. Choose **Back to dashboard** to see the updated balance.
6. Sign back in to the first account to check that its balance increased by ₹1.

Transfers use whole rupees. MongoDB applies the debit and credit in one transaction, so both balances change together. The server rejects self-transfers and payments that exceed the available balance.

## Run locally

Use Node.js 22 or newer, npm and a MongoDB deployment that supports transactions. MongoDB Atlas works, and a Windows local setup is included below.

### 1. Get the code

```sh
git clone https://github.com/aryakapse-06/Paytm.git
cd Paytm
```

If you already have the project, start in the folder containing `backend` and `frontend`.

### 2. Configure the backend

Create `backend/.env` and replace the placeholders with your own values. Keep this file out of Git.

```dotenv
MONGO_URI=mongodb+srv://<username>:<encoded-password>@<cluster-host>/
JWT_SECRET=<random-secret>
PORT=3000
```

For Atlas, use the connection string from your cluster, allow your current IP address and give the database user read/write access to the `paytm` database. URL-encode special characters in the password.

Generate a value for `JWT_SECRET` with this command.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

### 3. Start the API

In the first terminal, run these commands from the project root.

```sh
cd backend
npm ci
npm start
```

Express starts on port 3000 once MongoDB connects.

**Windows local database option**

If you have MongoDB Server installed locally, you can skip the Atlas settings. Set `JWT_SECRET` in `backend/.env`, install dependencies as above and run `node local.js` in place of `npm start`.

The helper starts a separate single-node replica set on port 27027 and stores its data in `backend/.demo-db/`. It looks for MongoDB Server 8.0 in the default Windows installation directory. Set the `MONGOD_PATH` environment variable to the full path of `mongod.exe` if installed elsewhere.

### 4. Start the frontend

Open a second terminal at the project root.

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or the URL printed by Vite. Keep both terminals running.

## How the app works

- **Frontend** — React and Vite power the [sign-up](frontend/src/pages/signup/Signup.jsx), [sign-in](frontend/src/pages/signin/Signin.jsx), [dashboard](frontend/src/pages/Dashboard.jsx) and [receipt](frontend/src/pages/money-sent/MoneySent.jsx) pages.
- **Authentication** — The backend hashes passwords with bcrypt. Signing in returns a JWT that the frontend keeps in session storage until sign-out or the end of the tab session.
- **Transfers** — The [account routes](backend/routes/account.js) identify the sender from the JWT and resolve the recipient's user ID to a wallet. The [transaction helper](backend/transactions.js) updates both accounts.

## API reference

The base URL is `http://localhost:3000/api/v1`. Send request bodies as JSON. Protected routes expect an `Authorization: Bearer <token>` header.

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/user/signup` | Public | Create a wallet with `firstName`, `lastName`, `username` (email) and `password` |
| POST | `/user/signin` | Public | Exchange `username` and `password` for a token |
| PUT | `/user/update` | Protected | Update first name, last name or password |
| GET | `/user/bulk?filter=an` | Protected | Find other users by first or last name |
| GET | `/account/balance` | Protected | Read the signed-in user's balance |
| POST | `/account/transfer` | Protected | Send a positive integer `amount` to a recipient's user ID in `to` |

The dashboard loads the user list and filters it locally, so it also supports email searches.

## Development checks

Run `npm run lint` and `npm run build` from `frontend/`. The transfer walkthrough above doubles as a manual integration test.

## Troubleshooting

- **Cannot reach the server** — Check that the backend connected to MongoDB. If you changed `PORT`, update the proxy target in [vite.config.js](frontend/vite.config.js) and restart Vite.
- **Transfers fail on local MongoDB** — A standalone MongoDB server cannot run these transactions. Use Atlas or a replica set.
- **No recipients appear** — The dashboard excludes your own account. Create another account in the same database.
