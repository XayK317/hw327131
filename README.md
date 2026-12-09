# Classroom Student Directory

A responsive student directory for HW 327131. Add a student's name, age, phone number, email address, and classes. The app saves the records in browser `localStorage` with `JSON.stringify` and reads them back with `JSON.parse` so all saved students can be displayed on the page.

## Run locally

1. Install Node.js 18 or newer.
2. From this folder, run `npm install`.
3. Run `npm start`.
4. Open [http://localhost:3000](http://localhost:3000).

## Using the directory

- Fill in the required student details.
- Enter class codes as a comma-separated list, such as `N215, N220, N423`.
- Select **Save student** to store the record on this device.
- Select **Show students** to read and display every saved student.

Student data stays in the browser on this device and is not uploaded to a server. Browser storage may be removed when site data is cleared. This demo is intended for sample data, not sensitive student records.

## Project files

- `public/index.html` — accessible form and directory layout
- `public/js/app.js` — validation, JSON/localStorage persistence, and rendering
- `scss/main.scss` — responsive Sass source
- `public/css/main.css` — compiled stylesheet
- `app.js` — local Express static server
