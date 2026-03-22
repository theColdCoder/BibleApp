# Bible App

A simple web application that displays random Bible verses using the [Bible API](https://bible-api.com/).

## Features

- Fetch random Bible verses on demand
- Clean, minimal dark theme UI
- Fast and responsive interface
- Built with Express.js and EJS

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: EJS templates, HTML, CSS
- **API**: Bible API (https://bible-api.com/)
- **Styling**: Custom CSS with dark theme

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/BibleApp.git
cd BibleApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
BibleApp/
├── app.js                 # Express server and routes
├── package.json           # Project dependencies
├── public/
│   └── styles/
│       └── main.css       # Stylesheet
├── views/
│   ├── app.ejs            # Main template
│   └── partials/          # Reusable template components
└── README.md              # This file
```

## Usage

1. Visit the homepage to see the initial empty verse card
2. Click the "Get Random Verse" button to fetch a random Bible verse
3. A new verse will be displayed each time you click the button

## API Endpoint

The app uses the public Bible API endpoint:
- `https://bible-api.com/data/web/random` - Returns a random verse

## Dependencies

- `express` - Web framework
- `body-parser` - Middleware for parsing request bodies
- `axios` - HTTP client for API requests
- `ejs` - Templating engine

## License

ISC

## Author

Jackson Ngwane
