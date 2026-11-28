# Cloud-Native Application: Frontend Client Microservice

This is a web app created with React + Vite to illustrate a small microservice
as part of a cloud-native application developed for CIS 446 - CSC 446 - CSC 546 course
Principles of Cloud Computing.

## Step 1:
Clone this repository and add a .env and/or .env.local file defining `PORT`, `BASE_URL`, and `API_BASE_URL` to be used by this
microservice. This microservice relies on another microservice, the backend Express API which can be cloned from a separate 
repository.

## Step 2:
Make sure your MySQL database is up and running.
Start the backend Express API service as described in its reporitory.

## Step 3:
Start this microservice by running:

```
npm run start
```
## Step 4:
Point your webbrowser to `http://localhost:5173/` and observe the web app.

## Step 5:
Containerize the microservice using Docker.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
