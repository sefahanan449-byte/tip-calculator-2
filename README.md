# Frontend Mentor - Tip calculator app

![Design preview for the Tip calculator app coding challenge](./preview.jpg)

## Welcome! 👋



#Features

- Enter a bill amount and number of people
- Choose a tip of 5%, 10%, 15%, 25% or 50%, or type a custom percentage
- See the tip amount and total per person, updated instantly
- Error message when the number of people is zero
- Reset button to clear everything
- Responsive layout for mobile and desktop
- Hover and focus states on all interactive elements

## Built With

- HTML5
- Tailwind CSS v4
- TypeScript
- Vite

## Getting Started

# clone the repository
git clone https://github.com/your-username/tip-calculator-app.git

# go into the project folder
cd tip-calculator-app/tip-calculator

# install dependencies
npm install

# start the dev server
npm run dev
Open http://localhost:5173/ in your browser.

To create a production build:

npm run build
## How It Works

1. The app keeps track of the bill, the selected tip percentage and the number of people.
2. After every change, it calculates:
   - Tip per person = (bill × tip %) ÷ people
   - Total per person = (bill + tip) ÷ people
3. Results show only when the bill is above 0 and there is at least 1 person.

## What I Learned

- Building a responsive, mobile-first layout with Tailwind CSS
- Typing DOM elements and events in TypeScript
- Validating form input and handling edge cases such as empty fields and zero
- Using Vite for fast development and builds

## Author

- GitHub: [@sefahanan449-byte](https://github.com/sefahanan449-byte)