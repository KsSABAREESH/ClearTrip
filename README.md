<!-- # ClearTrip

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.19.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page. -->

# ClearTrip

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.19.

---

## 📌 Project Setup

Install all dependencies:

```bash
npm install
```

---

## 🗄️ Mock Backend using JSON Server

This project uses **JSON Server** to simulate a backend API for fetching data.

### Install JSON Server

You can install it globally:

```bash
npm install -g json-server
```

Or install it locally (recommended):

```bash
npm install json-server
```

---

### Run JSON Server

Make sure you have a `db.json` file in the project root directory.

If installed globally:

```bash
json-server --watch db.json --port 3000
```

If installed locally:

```bash
npx json-server --watch db.json --port 3000
```

The API will be available at:

```
http://localhost:3000/
```

> ⚠️ Important: Start JSON Server before running the Angular app.

---

## 🚀 Development Server

Start the Angular app:

```bash
ng serve
```

Open your browser at:

```
http://localhost:4200/
```

---

## ⚙️ Code Scaffolding

Generate a new component:

```bash
ng generate component component-name
```

See all available options:

```bash
ng generate --help
```

---

## 🏗️ Build

```bash
ng build
```

Build artifacts will be stored in the `dist/` directory.

---

## 🧪 Running Unit Tests

```bash
ng test
```

---

## 🔍 End-to-End Tests

```bash
ng e2e
```

---

## 📚 Additional Resources

* [Angular CLI Documentation](https://angular.dev/tools/cli)
