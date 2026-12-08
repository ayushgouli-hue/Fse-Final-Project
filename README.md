# Local Bite & Brew — Local & Traveler Food & Cafe Review Guide

1. Project Description

**Local Bite & Brew** is a lightweight, client-side web application built using pure **HTML5, CSS3, and vanilla JavaScript** (with zero external libraries or backend dependencies). Designed for both local students and foreign visitors exploring Nepal (Kathmandu, Bhaktapur, Madhyapur Thimi, and Lalitpur), the platform curates authentic cafes and local food spots with clear landmark-based walking directions, transparent pricing, spice/dietary guidance, and one-click sharing.

The interface uses a single-page tabbed architecture (functioning similarly to a desktop tabbed notebook) so users can seamlessly browse cafes, explore local dishes, or submit new reviews without page reloads.

2. Key Features

 * **Tabbed Single-Page Navigation:** Organizes content into three distinct views (**Best Cafes**, **Best Food**, and **+ Add Review**) using dynamic DOM class toggling (`openTab()`).
 * **Multi-Criteria Search, Filter & Sort:**
 * **Live Keyword Search:** Filters venues in real time by name, landmark, or signature dish.
 * **City / Area Filter:** Narrows results by neighborhood (*Kathmandu*, *Bhaktapur*, *Madhyapur Thimi*, and *Lalitpur*).
 * **Price & Rating Sorting:** Dynamically reorders listings by **Price: Low to High**, **Price: High to Low**, or **Highest Rated**, alongside a * **4.5★+ Top Rated** filter toggle.


* **Traveler-Friendly Currency Switcher (`NPR Rs.` ↔ `USD $`):** Converts all average prices across cards and detail views between Nepali Rupees and US Dollars with one click.
* **Interactive Spot Detail Modal & Google Maps Directions:** Clicking any card opens a detailed spotlight pop-up displaying landmark-based walking directions, signature must-try items, spice levels, accepted payment methods (*Cash, QR, Card*), and a direct **Get Directions on Google Maps** link.
* **One-Click "Copy Spot Card to Share":** Uses the browser Clipboard API (`navigator.clipboard.writeText()`) to copy a neatly formatted summary card (including rating, price, landmark direction, and Google Maps URL) ready to paste into WhatsApp, Messenger, or notes.
* **Interactive Review Submission Form:** Allows users to submit new cafe or food reviews with landmark hints, spice ratings, and payment details, immediately updating the live listings.


3. Project File Structure

Ensure all three files are saved inside the same root folder:

``` text
local-bite-and-brew/
├── index.html   # Page structure, tabbed sections, review form, and detail modal
├── style.css    # Responsive card grid layout, matte editorial theme, and modal styling
└── script.js    # Venue data arrays, filtering/sorting logic, currency converter, and DOM rendering

```
---
4. Instructions for Running the Project

Because this project runs entirely in the browser using standard web technologies, no server installation, database setup, or package manager is required.

* Option A: Run Directly in Any Web Browser (Fastest)

1. Create a new folder on your computer named `local-bite-and-brew`.
2. Save `index.html`, `style.css`, and `script.js` inside that folder.
3. Double-click **`index.html`** (or right-click it and select **Open with → Chrome / Edge / Firefox / Safari**).

* Option B: Run Using VS Code Live Server (Recommended for Development)

1. Open the `local-bite-and-brew` folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click **`index.html`** in the VS Code Explorer sidebar and select **Open with Live Server**.
4. The application will open automatically at `[http://127.0.0.1:5500/index.html](http://127.0.0.1:5500/index.html)`.