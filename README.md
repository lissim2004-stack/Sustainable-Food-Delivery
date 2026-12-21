# Sustainable-Food-Delivery
Exam project in PRO1001 Frontend Essentials. Making a sustainable food delivery webshop.


## Project overview

FRAM is a frontend prototype of a sustainable food delivery webshop, developed as an individual exam project for PRO1001 Frontend Essentials. The website is based on the provided figma design and focuses on seasonal produce, local farms and sustainable food delivery in Norway.

The project demonstrates frontend development using HTML, CSS and JavaScript, with an emphasis on responsive design, accessibility, API integration and user experience. 

### Features 
- Responsive layout for mobile and desktop devices.
- Accessible navigaion menu with keyboard support. 
- Product catalogue displaying seasonal produce.
- Interactive farm map using an external API.
- Newsletter form with HTML validation and submission feedback. 
- Rule-based chatbot with keyword-based responses, a typing indicator and error handling. 

### Technologies Used:
- HTML5
- CSS3
- JavaScript (ES6+)
- CSS Flexbox and Grid
- Leaflet
- OpenStreetMap
- Nominatim API
- Git and GitHub
- Visual Studio Code


## Installation and Usage

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install the Live Server extension if needed.
4. Open index.html using Live Server.
5. Navigate between the Home, Products and Chat pages. 

No package installation, backend server or API key is required. An internal connection is required for the external map services.


## Project Structure
```
Sustainable-Food-Delivery/
├── css/
|    └── style.css
├── images/
├── js/
│   ├── main.js
│   ├── map.js
│   ├── form.js
│   └── chat.js
├── .gitignore
├── chat.html
├── index.html
├── products.html
└── README.md
```

## API Integration

The project uses the Nominatim API to convert a predefined farm address into geographical coordinates. Leaflet displays the location on an interactive map using OpenStreetMap tiles.

The API integration uses asynchronous JavaScript with async/await, fetch and try/catch.

Loading messages and error feedback are provided to inform users about the status of the request. Retrieved coordinates are cached using localStorage to reduce repeated API requests.


## Etichal Considerations

The API integrations sends a predefined farm address rather than personal information entered by users. However, external map services may receive technical information such as IP addresses when requests are made. 

Caching reduces unnecessary API requests and helps minimise the load on external services. OpenStreetMap attribution is included on the map. 

Geographical information may be incomplete, inaccurate or outdated because OpenStreetMap relies on community-contributed data. Some geographical areas may have better data coverage than others, potentially resulting in less accurate or incomplete information about farms in less frequently mapped areas. 

Use of the public Nominatim and OpenStreetMap tile services is subject to their respective usage policies. 

The chatbot uses predefined responses rather than artificial intelligence. It does not send conversations to an external AI service. 

The Newsletter form is a frontend demonstration and does not create subscriptions or permanently store submitted personal information. 


## Accessibility and Responsive Design

The website was developed with WCAG 2.1 AA principles in mind.

Accessibility measures include: 
- Semantic HTML elements.
- Alternative text for images.
- Visible keyboard focus indicators.
- Accessible form labels and ARIA attributes.
- Keyboard navigation and focus management.
- Status messages for interactive features.
- Support for reduced motion preferences.
- Responsive layouts using Flexbox, Grid and media queries.

Manual accessibility testing and automated Lighthouse testing were performed. These tests do not constitute a complete WCAG compliance audit. 


## Testing 

The website was manually tested for navigation, form validation, chatbot functionality, API loading and error handling, caching, responsive layouts and keyboard accessibility

Testing was prerformed using Safari and Google Chrome.

### Lighthouse results 
The following results were obtained using mobile Lighthouse configuration: 

| Page | Performace | Accessibility | Best Practices | SEO 
| --- | ---: | ---: | ---: | ---: |
| Home | 74 | 100 | 96 | 91 |
| Products | 74 | 100 | 96 | 91 |
| Chat | 100 | 100 | 96 | 90 |


## Known Limitations

- The project is a frontend prototype without a backend.
- Shopping basket and checkout functionality are not implemented.
- The newsletter form does not create actual subscriptions.
- The chatbot only responds to predefined keywords and does not retain conversation history between pages.
- The map displays one example farm location rather than a verified network of partnering farms.
- Map functionality depends on external services and internet connectivity.
- Error handling covers the location request but not all potential failures of the map library or tile service.
- The current API implementation is intended for a low-traffic educational prototype and would require further review before production use.

## Future Improvements

- Implement shopping basket, checkout and backend functionality.
- Improve chatbot functionality and conversation persistence
- Expand the farm map with verified farm locations.
- Optimise performance and conduct further accessibility testing.
    

## Resources
- Provided Figma design (https://www.figma.com/design/hpVpjLxWZAVWdJy4jeEkvg/PRO1001--Frontend-Essentials---Project-Assignment--Community-?node-id=3-2&t=GifxFE2UbSablGTA-1)
- Leaflet documentation (https://leafletjs.com/)
- Leaflet quick start guide (https://leafletjs.com/examples/quick-start/)
- OpenStreetMap (https://www.openstreetmap.org/)
- Nominatim Usage Policy (https://operations.osmfoundation.org/policies/nominatim/)
- OpenStreetMap tile usage policy (https://operations.osmfoundation.org/policies/tiles/)


Lisa Simensen
PRO1001 Frontend Essentials - Exam Project.