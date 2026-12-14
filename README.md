# Campus Life Super App

## Project description and purpose
Campus Life Super App is a responsive campus information website designed to help college students find useful campus information in one place. It includes a home dashboard, a searchable events page, and a dining and campus map page.

## Pages and features
- **Home (`index.html`):** Campus announcements, featured events, dining snapshots, and current local weather.
- **Events (`events.html`):** Search events by keyword and filter by date or category. The event list is sample project data.
- **Dining & Map (`dining.html`):** Search sample dining locations and hours, and select map pins or search for a campus building. Dining details and map locations are examples, not official live campus data.
- **Current weather:** The home page requests current conditions for Belmont, North Carolina from the Open-Meteo API. Weather data updates when the page loads and displays a message if the service cannot be reached.

## Technologies used
- HTML5 and semantic page structure
- CSS3, custom responsive styling, and media queries
- Bootstrap 5.3.3 for the navigation, grid, forms, and responsive layout
- JavaScript for event search/filtering, dining search, map interactions, and API requests
- Open-Meteo Forecast API for current weather (no API key required)

## How to use the site
1. Open the home page to view campus information and current weather.
2. Choose **Events** to search or filter the example campus events.
3. Choose **Dining & Map** to search the example dining list or select a map pin.
4. Use the navigation menu on desktop or the menu button on smaller screens to move between pages.

## Run locally
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start the site with the Live Server extension, or open `index.html` in a browser.
4. Keep the internet connection on so Bootstrap, Google Fonts, and the weather API can load.

## Deployment with GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. Wait for the Pages deployment to finish. The expected site address is:
   https://mylescsmith-boop.github.io/campus-life-super-app/
6. Open the deployed address and test all three pages, navigation links, search controls, map buttons, and the weather panel.

## Accessibility and responsive design
The pages use semantic landmarks, descriptive page headings, form labels, accessible navigation labels, and live status text for dynamic results. Bootstrap's responsive grid and the custom mobile media query support desktop, tablet, and phone layouts. Keyboard focus styles are included for interactive controls.

## Future improvements
- Connect an official campus events feed instead of the sample event list.
- Replace sample dining hours and map locations with verified campus information.
- Add real campus map directions and more building details.
- Add filters for event dates, locations, and student interests.
