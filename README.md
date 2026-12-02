# CampusOne

A no-sign-in website for first-year MBBS 2026 students at Ajay Sangaal Institute of Medical Science and Research.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

## Publish on GitHub Pages

Push the contents of this directory to the repository root. In **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, then save. The Pages settings show the published URL once deployment finishes. On GitHub Free, a public repository is needed for Pages. Files and the shared site content are visible to anyone with access to the published site.

## Update the shared information

Edit `content.js` in GitHub and commit to the deployment branch. The repository owner's write access controls what can be published. Keep student data and private WhatsApp invitations out of published files.

- **Menus** use dates in YYYY-MM-DD format. Under `menus`, add a date and name each meal exactly as listed in `mealTimes`, for example `'2026-12-07': {Breakfast: ['Poha', 'Tea']}`. The meal feature uses Asia/Kolkata and switches at the serving start and end times.
- **Timetable** uses reusable weekday rows under `timetable` and dated replacements under `timetableOverrides`. List every session for a replacement day. Use an empty array for a holiday. Session columns are start time, end time, subject, format, optional audience and optional detail. Use 24-hour HH:MM times. `departmentUpdates` lists supplement details by actual date and optional practical group A, B or C. Where a department update changes the general schedule, put that day's final class list into `timetableOverrides`.
- **Notices** can include a title, text, audience, date and link. Audiences are filters on publicly visible content.
- **Resources** use the same fields. Set the audience to a subject name to show a resource on that subject's card.
- **Events** can link a registration form using their URL. Set kind to Exam or Assignment for academic entries. Clubs, lost and found, directory and WhatsApp group links use the same title, text, date, audience and URL fields.
- **Polls** need a unique ID, title and array of options. Votes are browser-local. Shared vote counts require a backend.

## Student records

Each browser profile receives a stable ID. Students can track attendance with or without filling out their profile. Lecture and practical targets are 75% and 80%. Each record counts once, regardless of session duration. For mixed sessions, students should use the bucket their college uses. Attendance, profile photos and poll selections stay in browser storage. Download and restore personal backups under My profile. Save a backup before switching devices, browsers or site addresses. Backups are versioned to support a future account migration. Google sign-in and account migration require a future backend.
