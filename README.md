# EDSA_POWER_PULSE_GROUP_PROJECT

EDSA PowerPulse - Project Documentation and README
Project Title
EDSA PowerPulse (early planning alias: EDSA-infoNET)
Repository: kromansonjoseph-debug/EDSA_POWER_PULSE_GROUP_PROJECT
Live Deployment: https://edsapowerpulse.netlify.app
Project Members
•	Joseph Lawrence Kromanson - Project Lead / Developer (GitHub: kromansonjoseph-debug)
•	Joshua Bunduka
•	Samuel Victor Amara
•	Cordelia Wyse
•	Ruth John

Project Proposal
Electricity consumers, operational staff, and community members in Sierra Leone often need a single, easy-to-navigate place to check service capabilities, billing and payment workflows, grid and maintenance updates, contact channels, and control-room information related to the Electricity Distribution and Supply Authority (EDSA). EDSA PowerPulse proposes a lightweight, responsive, multi-page static web portal built with HTML, CSS, and JavaScript that can be maintained in VS Code, versioned on GitHub, and continuously deployed to Netlify.


Project Structure and How the Project Was Built
Rather than building a heavy backend application, the team structured EDSA PowerPulse as a modular static web portal so each operational topic has its own dedicated page while sharing consistent styling and client-side behavior.
•	index.html (Landing and Navigation Hub) - Built as the entry point to introduce EDSA PowerPulse and guide visitors across all six sections via shared navigation links.
•	features.html (Service Capabilities) - Created to explain customer-facing platform features and service expectations in a clear, scannable layout.
•	payment.html (Billing and Payments) - Structured to walk users through billing guidance and payment workflows without cluttering the home screen.
•	grid and maintenance.html (Grid Status and Outages) - Designed to separate live grid context, outage notices, and maintenance schedules from general marketing content.
•	contact.html (Support and Inquiries) - Dedicated to customer support channels, reporting entry points, and follow-up communication.
•	staff and control.html (Internal Operations View) - Separated from public pages to represent internal coordination and control-room workflows.
•	CSS/ (Visual System and Responsiveness) - Organized into dedicated stylesheets so layout, typography, colors, and mobile breakpoints could be updated in one place.
•	Javascript/ (Interactive Behavior) - Kept separate from markup to handle navigation toggles, UI state transitions, and client-side interactions.
In practice, the build followed an iterative local-to-cloud workflow: pages and assets were authored and inspected in VS Code, committed to GitHub under the main branch, and wired to Netlify so updates could be published continuously and demonstrated via a scannable link.


Solution
The project delivers a six-page static portal backed by GitHub version control and Netlify continuous deployment. To keep team contributions intact while restoring broken files, the workflow relies on rebasing remote main changes before pushing, resolving conflicts in favor of verified local restores when needed, and verifying published builds in the Netlify Deploys dashboard.
Deployment and Collaboration Workflow
Pull and rebase remote main changes before pushing:
git pull origin main --rebase
git push origin main
If a rebase conflict occurs on restored local files:
git checkout --ours .
git add .
git rebase --continue
git push origin main


Challenges Faced During the Project
•	Empty or corrupted collaborator pushes: Required restoring a complete local version of the six-page site while preserving commit history via git pull origin main --rebase.
•	Empty Netlify Deploys view: Investigated by verifying the active project/team switcher, confirming GitHub repository and main branch linkage, triggering manual deploys, and checking browser shields/extensions.
•	QR code generation and verification: Image-generation attempts produced visual mockups rather than guaranteed scannable encodings, so browser-based QR generation (Edge/Chrome) and phone camera testing were required for presentations.
•	Laptop-specific connection timeouts: When the live site loaded on mobile data or another computer but timed out on the laptop, troubleshooting focused on local DNS/socket cache clearing (edge://net-internals/#dns, ipconfig /flushdns), VPN/proxy checks, and mobile hotspot testing.
Screenshots and Visual Reference
Full-page live screenshots of the six rendered pages were not available in the working directory or attached to the session. Capture desktop and mobile views of each page and save them under docs/screenshots/ (index.png, features.png, payment.png, grid-and-maintenance.png, contact.png, staff-and-control.png) to embed them in the final repository README.

Home page
<img width="1763" height="3067" alt="Home" src="https://github.com/user-attachments/assets/6da24871-1048-4af4-b785-cf2bac7bda3a" />

Features page
<img width="1763" height="2193" alt="features" src="https://github.com/user-attachments/assets/e3bd2007-266b-4163-8173-ff78a7633318" />

Payments page
<img width="1763" height="2127" alt="payments" src="https://github.com/user-attachments/assets/6d03bd88-1620-49b8-ba11-6cdc161db76d" />

Grid and Maintenance page
<img width="1763" height="2325" alt="grid" src="https://github.com/user-attachments/assets/94484285-2065-4d1f-a75b-5cf8906aa086" />

Contact page
<img width="1763" height="1557" alt="contact" src="https://github.com/user-attachments/assets/67e752a7-8520-4d98-980f-ea634978a47b" />

Staff and Control pannel
<img width="1763" height="2126" alt="staff" src="https://github.com/user-attachments/assets/32e9a48e-5386-493d-9df1-a951efcd521c" />







