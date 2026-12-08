# HealthHub — Multi-page frontend version

This version keeps the same HealthHub visual identity but changes the navigation to separate pages.

## Pages
- `index.html` — Home
- `dashboard.html` — Dashboard and illustrative ratio bar chart
- `appointments.html` — Add and remove demo appointment reminders
- `directory.html` — Search healthcare service categories and save services
- `waiting.html` — Waiting-time information and official NHS links
- `assistant.html` — General wellbeing topic assistant

## Run in VS Code
1. Extract the ZIP file.
2. Open the `HealthHub-Multipage` folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Use the header links to open the other pages.

No Node.js, npm, database or backend is required.

## Bar chart
The dashboard contains a responsive animated CSS bar chart with illustrative category percentages:
GP 35%, Pharmacy 25%, Dental 18%, Wellbeing 14%, Eye care 8%.
These values are fictional demo data, not NHS statistics.

## Important
This is an educational frontend prototype, not a real healthcare service. Appointment and saved-service entries use browser local storage. There is no real appointment booking, authentication, patient record access, live waiting-time feed, or NHS integration. Do not enter sensitive personal or medical information.
