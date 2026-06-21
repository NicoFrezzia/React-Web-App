# Overview

This web app is a simple Personal Goal Tracker. I wrote this project to practice building an interactive web app using React. My goal was to learn more about how user input can change what is displayed on a web page without needing to reload the page.

The app lets a user add personal goals, add tasks under those goals, mark tasks as complete, and view a progress dashboard. The dashboard updates automatically based on how many goals and tasks the user has added. This helped me practice using React state, functions, and basic components.

To start the test server on my computer, I open the project folder in VS Code and run:

```bash
npm install
npm start
```

After the server starts, I can open the app in my browser at:

```bash
http://localhost:3000
```

My purpose for writing this software was to improve my understanding of React and web apps. I wanted to create something simple but useful, where the user can type information and see the page update right away.

[Software Demo Video](http://youtube.link.goes.here)

# Web Pages

This React app is a single-page web app, but it has different sections that work like separate pages or views.

The first section is the **Add a Goal** section. This is where the user can type a new goal and add it to the app. When the user clicks the button, the goal is dynamically added to the page.

The second section is the **Add a Task** section. The user can choose one of their goals from a dropdown menu and then add a task under that goal. The dropdown is created dynamically from the goals the user has already added.

The third section is the **Progress Dashboard**. This section shows the total number of goals, total tasks, completed tasks, and the progress percentage. This information changes automatically when the user adds a goal, adds a task, or marks a task as complete.

The last section is the **My Goals** section. This section shows all the goals and tasks that the user has created. The user can check off tasks when they are done, and the app will update the task status and progress dashboard.

# Development Environment

I used Visual Studio Code to write and edit the project files. I also used the terminal to install the project packages and run the local React server.

The programming language I used was JavaScript. I used React as the web app framework. I also used HTML and CSS for the page structure and styling.

The main tools and technologies I used were:

* Visual Studio Code
* React
* JavaScript
* HTML
* CSS
* Node.js and npm

# Useful Websites

* [React Documentation](https://react.dev/)
* [Create React App Documentation](https://create-react-app.dev/)
* [MDN Web Docs](https://developer.mozilla.org/)

# Future Work

* Add a way to save goals and tasks so they do not disappear when the page refreshes.
* Add a better design with more colors and improved spacing.
* Add an edit button so the user can change a goal or task after creating it.
* Add due dates for tasks.
* Add different categories for goals.