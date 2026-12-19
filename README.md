# Haldoor Hospital Management System

Full-stack Hospital Management System with a public website, online appointment booking, authentication (login/register), and dedicated role-based dashboards for **Admin**, **Doctor**, and **Patient**.

## Stack

- **Frontend (`127.0.0.1:3080`)**: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, `lucide-react`
- **Backend (`127.0.0.1:4185`)**: Node.js, Express 5, TypeScript, MongoDB (`haldoor_hospital`) with automatic in-memory fallback

## Demo Accounts (Password: `haldoor123`)

- **Admin**: `admin@haldoor.org` -> `/admin`
- **Doctor**: `amina@haldoor.org` -> `/doctor`
- **Patient**: `patient@haldoor.org` -> `/patient`

## Run Locally

~~~bash
# Backend
cd backend && npm install && npm test
HOST=127.0.0.1 PORT=4185 MONGODB_URI=mongodb://127.0.0.1:27017 MONGODB_DB=haldoor_hospital npm run start

# Frontend
cd ../frontend && npm install && npm run dev
~~~
