# Capacity Connect — Digital Capacity Building Portal

A lightweight, client-side web portal for digital capacity building, training management, and competency assessment across meteorology, data science, instrumentation, and disaster management (SIH 26075 / SDP Project).

## Features

- **Role-Based Authentication (`login.html`)**: Login and registration supporting **Trainee**, **Trainer**, and **Admin** roles using `localStorage` for demo persistence.
- **Role-Specific Dashboards (`dashboard.html`)**:
  - **Trainee**: View enrolled course count, best assessment score, skill-gap status, and enrolled modules.
  - **Trainer**: Publish new training modules and view published courses.
  - **Admin**: Monitor portal metrics and view the Trainee Competency & Skill-Gap Report.
- **Course Catalog (`courses.html`)**: Browse default and trainer-published modules with keyword search, category filtering (*Meteorology*, *Data Science*, *Disaster Management*, *Instrumentation*), course detail modals, and enrollment actions.
- **Competency Assessment & Certificate (`quiz.html`)**: 5-question assessment with instant scoring and a printable **Certificate of Completion** modal upon scoring 60% (3/5) or higher.

## Project Structure

```text
├── index.html          # Entry redirect (checks cc_user session in localStorage)
├── login.html          # Login and registration portal
├── dashboard.html      # Role-specific Trainee / Trainer / Admin dashboard
├── courses.html        # Course catalog, search, filter, and enrollment
├── quiz.html           # Competency assessment and printable certificate modal
├── css/
│   └── style.css       # Custom styles and certificate layout
└── js/
    └── app.js          # Application logic, default data, and localStorage state
```

## Tech Stack

- HTML5 & CSS3
- Vanilla JavaScript (`localStorage` for client-side state)
- Bootstrap 5.3.3 & Bootstrap Icons 1.11.3 (CDN)

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/jayanth777creator/CAPACITY-CONNECT-SDP-PROJECT.git
   cd CAPACITY-CONNECT-SDP-PROJECT
   ```
2. Open `index.html` directly in a browser, or serve the folder with a local static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
