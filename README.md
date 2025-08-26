
# Search Food Recipe App

A modern web application for browsing, searching, and saving your favorite recipes. Built with React, Vite, and Tailwind CSS.

![App Screenshot](./public/2.png)


## Features

- Browse a grid of recipes with images and details
- Search for recipes by keyword
- View detailed recipe information
- Save favorite recipes to your favorites list
- Responsive design for mobile and desktop



## Tech Stack

- **React** (with hooks)
- **Vite** (for fast development)
- **Tailwind CSS** (for styling)
- **PostCSS**
- **ESLint** (for code linting)


## Getting Started


### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn



### Installation

1. Clone the repository:


		```bash
		git clone <https://github.com/yukti-says/search-food-recipe>
		cd api
		```

2. Install dependencies:


		```bash
		npm install
		# or
		yarn install
		```

3. Start the development server:


		```bash
		npm run dev
		# or
		yarn dev
		```

4. Open your browser at [http://localhost:5173](http://localhost:5173)



## Project Structure

```text
api/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```



## Customization

- Update API endpoints in `src/services/api.js` as needed.
- Change theme and styles in `tailwind.config.js` and `index.css`.



## License

This project is open source and available under the [MIT License](LICENSE).
