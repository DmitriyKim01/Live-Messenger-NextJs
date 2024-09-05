# Messenger Next.js

## Overview

**Messenger Next.js** is a full-stack web application that enables real-time messaging, user friendly interface, responsive design, and so much more! 

## Demo

[Go to Web Demo](https://messenger.dmitriykim.ca)

[Go to Screenshots](#screenshots)

![App Screenshot](./screenshots/home_view.png)

## Why I Chose Next.js for This Project

I chose Next.js because it offers powerful flexibility in deciding which parts of an application are rendered on the server (SSR) versus the client (CSR). This flexibility is impressive because it allows for optimal resource allocation, significantly enhancing the website's performance by ensuring that resources are used where they are needed most.

Here is a small example of how I implemented this feature in the login page:

![App Screenshot](./screenshots/login_demo.png)


## Personal Note

This is my second project using the Next.js framework. Due to time constraints and limited experience, some features from the original planning were not implemented. As a result, there may be a few missing features or minor bugs. Thank you for your understanding.

* If you are interested in which features were implemented or not, please refer to the [Goals](#goals) section.


## Goals

### Achieved
- [x] User authentication with JWT tokens
- [x] Social login with Google and GitHub
- [x] Get used to NextJs workflow
- [x] Real-time messaging
- [x] Light/Dark mode
- [x] Chat management
- [x] "Seen by ..." functionality
- [x] MongoDB integration (This project is also my first experience with document-based databases)
- [x] Loading states
- [x] Route protection
- [x] Home deployment without using Vercel services
- [x] Smooth and responsive design without losing any functionalities

### Unimplemented
- [ ] Group chat
- [ ] Multi-factor authentication
- [ ] Settings functionality
- [ ] Sending images feature
- [ ] Different color themes
- [ ] Online/Offline states

## Deployment (Docker)

The network infrastructure of my demo:

![App Screenshot](./screenshots/network.png)

### Basic Instructions for Local Deployment

1. **Clone the project**

    ```bash
    git clone https://gitlab.com/DmitriyKim01/live-messenger-nextjs.git
    ```

2. **Change to the project directory**

    ```bash
    cd live-messenger-nextjs
    ```

3. **Add a `.env` file in the root directory**

    ```bash
    nano .env
    ```

4. **Add all necessary environment variables by following this template**

    ```bash
    SERVER_URL="http://localhost:3000/"

    # Get this URL for VSCode by following official MongoDB instructions:
    # https://www.mongodb.com/docs/atlas/mongodb-for-vscode/
    DATABASE_URL="changeme"

    # Generate a random secret key using <keygen> or any other command of your choice
    # This variable is used for JWT token hashing  
    NEXTAUTH_SECRET="changeme"

    # Generate GitHub ID and secret by following instructions:
    # https://www.freecodecamp.org/news/how-to-set-up-a-github-oauth-application/
    GITHUB_ID="changeme"
    GITHUB_SECRET="changeme"

    # Generate Google ID and secret by following instructions:
    # https://support.google.com/cloud/answer/6158849?hl=en
    GOOGLE_ID="changeme"
    GOOGLE_SECRET="changeme"

    # Important! Use React as your frontend and Node.js as your backend during project registration
    # Get the variables by registering a new project: https://pusher.com/
    # Used for Pusher API (real-time features)
    NEXT_PUBLIC_PUSHER_APP_KEY="changeme"
    PUSHER_APP_ID="changeme"
    PUSHER_SECRET="changeme"
    ```

5. **Generate Prisma Client**

    ```bash
    npx prisma generate
    ```
    ```bash
    npx prisma db push
    ```

6. **Install Dockerfile**

    For my deployment, I used the official [Dockerfile](https://github.com/vercel/next.js/tree/canary/examples/with-docker) provided by [Vercel](https://vercel.com/).

    ```http
    https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile
    ```

7. **Build the Docker container**

    ```bash
    docker build ./ -t <container name>
    ```

8. **Run the Docker container**

    *If you want to run your container in detached mode, add the `-d` option before `<container name>`*

    ```bash
    docker run -p <external port>:<docker local port> <container name>
    ```

9. **Check in the browser if the website is working**

    ```http
    http://localhost:3000
    ```

## Used Libraries and Components

- [**TypeScript**](https://www.typescriptlang.org/): A statically typed superset of JavaScript that compiles to plain JavaScript.

- [**Tailwind CSS**](https://tailwindcss.com/): A utility-first CSS framework that provides low-level utility classes for building custom designs directly in your markup.

- [**NextAuth.js**](https://next-auth.js.org/): Manages user authentication, session handling, and social login integration.

- [**Shadcn UI**](https://ui.shadcn.com/) and [**Aceternity UI**](https://ui.aceternity.com/): Provide a collection of responsive UI components, including Cards, Dialog Boxes, Forms, and more.

- [**React Query**](https://tanstack.com/query/latest/docs/framework/react/overview) and [**Axios**](https://www.digitalocean.com/community/tutorials/react-axios-react): Simplify data fetching, caching, and synchronization in web applications.

- [**Prisma**](https://www.prisma.io/): An advanced ORM (Object-Relational Mapping) tool that simplifies database access and management.

- [**Pusher**](https://pusher.com/): A real-time communication service that enables developers to easily add real-time features to their applications.

## Screenshots

### Desktop (Home View)

![App Screenshot](./screenshots/home_view.png)

### Desktop (Light Mode)

![App Screenshot](./screenshots/home_view_light.png)

### Desktop (Dynamic Navbar)

![App Screenshot](./screenshots/home_view_navbar.png)

### Desktop (Login/Register)

![App Screenshot](./screenshots/login.png)

### Mobile (Home View)

![App Screenshot](./screenshots/mobile_home.png)

### Mobile (Dynamic Navbar)

![App Screenshot](./screenshots/mobile_navbar.png)

### Mobile (Profile Drawer)

![App Screenshot](./screenshots/mobile_profile.png)

### Mobile (Chats)

![App Screenshot](./screenshots/mobile_chats.png)

## Authors

- [@DmitriyKim01](https://gitlab.com/DmitriyKim01)
