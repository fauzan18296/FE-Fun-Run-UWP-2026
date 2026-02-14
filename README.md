# 👨‍💻 FE-🏃‍➡️-Fun-Run-UWP-2026
UWP Fun Run is a platform for registering for running events organized by one of the campuses in Surabaya, namely Wijaya Putra University.
> 📓 **Note:** This repository is part of the front-end source code project. For the back-end source code, please see my other repository.
---
## 📖 Overview
**Fun Run UWP** is a running event registration platform at Wijaya Putra University, aimed at promoting an active and healthy lifestyle among the community. The event is more than just a casual gathering, but an experience that combines exercise, camaraderie, and a healthy competitive spirit. The project aims to make it easier for local residents and UWP students to register for running events using the platform's built-in features.

---

## ✨ Features
- Input data form for registration event.
- Login admin for survey the participants.
- Payment integration on event registration form.
- Export button to save data in Excel format.

---

## 🛠️ Tech Stack

**Front end**
- ReactJS
- TailwindCss

**Back end**
- NodeJs
- ExpressJs
- Mysql

**Others**
- Midtrans
- Feather Icons

---

## 📁 Project Structure
```text
📦frontend
 ┣ 📂public
 ┃ ┗ 📂icon
 ┃ ┃ ┗ 📜icon-run.png
 ┣ 📂src
 ┃ ┣ 📂assets
 ┃ ┃ ┗ 📜react.svg
 ┃ ┣ 📂web
 ┃ ┃ ┣ 📂components
 ┃ ┃ ┃ ┣ 📂layout
 ┃ ┃ ┃ ┃ ┣ 📂Footer
 ┃ ┃ ┃ ┃ ┃ ┗ 📜footer.jsx
 ┃ ┃ ┃ ┃ ┣ 📂Header
 ┃ ┃ ┃ ┃ ┃ ┣ 📂HeaderAdmin
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜headerAdmin.jsx
 ┃ ┃ ┃ ┃ ┃ ┗ 📜header.jsx
 ┃ ┃ ┃ ┃ ┗ 📂Sidebar
 ┃ ┃ ┃ ┃ ┃ ┗ 📜sidebar.jsx
 ┃ ┃ ┃ ┗ 📂ui
 ┃ ┃ ┃ ┃ ┣ 📂AdminLoginRoute
 ┃ ┃ ┃ ┃ ┃ ┗ 📜adminLoginRoute.jsx
 ┃ ┃ ┃ ┃ ┣ 📂Common
 ┃ ┃ ┃ ┃ ┃ ┣ 📂Alert
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜alert.jsx
 ┃ ┃ ┃ ┃ ┃ ┗ 📂Modal
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜modal.jsx
 ┃ ┃ ┃ ┃ ┣ 📂Dasboard
 ┃ ┃ ┃ ┃ ┃ ┣ 📂ChartBox
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜chartBox.jsx
 ┃ ┃ ┃ ┃ ┃ ┣ 📂LeaderBoard
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜leaderBoard.jsx
 ┃ ┃ ┃ ┃ ┃ ┣ 📂RegistrationTable
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜registrationTable.jsx
 ┃ ┃ ┃ ┃ ┃ ┗ 📂StatsCard
 ┃ ┃ ┃ ┃ ┃ ┃ ┗ 📜statsCard.jsx
 ┃ ┃ ┃ ┃ ┣ 📂FormRegistration
 ┃ ┃ ┃ ┃ ┃ ┗ 📜registrationForm.jsx
 ┃ ┃ ┃ ┃ ┣ 📂InformationEvent
 ┃ ┃ ┃ ┃ ┃ ┗ 📜eventInfo.jsx
 ┃ ┃ ┃ ┃ ┣ 📂Login
 ┃ ┃ ┃ ┃ ┃ ┗ 📜login.jsx
 ┃ ┃ ┃ ┃ ┗ 📂ParticipantCount
 ┃ ┃ ┃ ┃ ┃ ┗ 📜participantCounter.jsx
 ┃ ┃ ┣ 📂css
 ┃ ┃ ┃ ┣ 📜adminDasboard.css
 ┃ ┃ ┃ ┗ 📜login.css
 ┃ ┃ ┣ 📂hooks
 ┃ ┃ ┃ ┣ 📂UseDasboard
 ┃ ┃ ┃ ┃ ┗ 📜useDasboard.jsx
 ┃ ┃ ┃ ┗ 📂UseRegistrationForm
 ┃ ┃ ┃ ┃ ┗ 📜useRegistration.jsx
 ┃ ┃ ┣ 📂pages
 ┃ ┃ ┃ ┣ 📂DasboardAdmin
 ┃ ┃ ┃ ┃ ┗ 📂Admin
 ┃ ┃ ┃ ┃ ┃ ┗ 📜adminPage.jsx
 ┃ ┃ ┃ ┣ 📂LandingPage
 ┃ ┃ ┃ ┃ ┗ 📜landingPage.jsx
 ┃ ┃ ┃ ┗ 📂LoginPage
 ┃ ┃ ┃ ┃ ┗ 📜loginPage.jsx
 ┃ ┃ ┣ 📂routes
 ┃ ┃ ┃ ┗ 📜routesPage.jsx
 ┃ ┃ ┗ 📂utils
 ┃ ┃ ┃ ┗ 📂Helpers
 ┃ ┃ ┃ ┃ ┗ 📜helpers.jsx
 ┃ ┣ 📜App.css
 ┃ ┣ 📜App.jsx
 ┃ ┗ 📜main.jsx
 ┣ 📜.gitignore
 ┣ 📜README.md
 ┣ 📜eslint.config.js
 ┣ 📜index.html
 ┣ 📜package-lock.json
 ┣ 📜package.json
 ┣ 📜postcss.config.mjs
 ┗ 📜vite.config.js
```

---

## ⚙️ Installation & 📐 Setup
1. Clone repository

1.1 Clone repository with ssh method
```bash
git clone git@github.com:fauzan18296/FE-Fun-Run-UWP-2026.git
```

1.2 Clone repository with web url method

```bash
git clone https://github.com/fauzan18296/FE-Fun-Run-UWP-2026.git
```

2. Install dependecies
```bash
npm install
```
📍If you run `npm install`, it will create a directory named `node_modules/`

3. Setup environment  

```bash
cp .env.example .env
```

>📓 **Note:** You need setup **env(environment)** for configure applications by securely storing, environment, and sensitive information.

4. Run project
```bash
npm run dev
```
📍This will run the back-end project in the **Fun-Run-UWP** directory.

---

## 🔐 Configuration
This is very important because **configuration** relates to **env(environment)**, this **configuration** contains among others:
- **PORT**
- **USERNAME DATABASE**
- **HOSTNAME DATABASE**
- **PASSWORD DATABASE**
- **DATABASE NAME**
- **MIDTRANS CLIEN KEY**
- **MIDTRANS SERVER KEY**
- etc.

Example:

```
PORT=4000
MIDTRANS_CLIENT_KEY="YOUR_CLIENT_SERVER" # ? This client key from midtrans payment gateway in production status or sandbox status
MIDTRANS_SERVER_KEY="YOUR_SERVER_KEY" # ? This server key from midtrans payment gateway  in production status or sandbox status
```
