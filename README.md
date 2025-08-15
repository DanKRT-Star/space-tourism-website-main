# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Screenshot

![desktop](./screenshot%20images/localhost_5173_.png)
![mobile](./screenshot%20images/localhost_5173_%20(1).png)

### Links

- Solution URL: https://github.com/DanKRT-Star/space-tourism-website-main
- Live Site URL: [Space tourism website](https://space-tourism-website-main-lemon.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup 
- CSS custom properties 
- Flexbox 
- Mobile-first workflow 
- [React](https://reactjs.org/) 
- JS library 
- [Tailwind CSS](https://tailwindcss.com/) 
- Utility-first CSS framework 
- [Vite](https://vitejs.dev/) - Build tool

### What I learned

- How to use React state to control tabs and update the UI dynamically without directly manipulating the DOM.
- Using Tailwind CSS to build responsive layouts for each page (Home, Destination, Crew, Technology).
- Fetching data from a data.json file in the public directory to display dynamic content for the tabs.
- Optimizing images by using the .webp format and organizing assets in the public/assets directory.
- Handling tab-switching effects by translating the layout instead of re-rendering the entire component.

```jsx
const [currentSection, setCurrentSection] = useState(0);

<ul>
  {sections.map((section, idx) => (
    <li
      key={section}
      className={currentSection === idx ? 'active' : ''}
      onClick={() => setCurrentSection(idx)}
    >
      {section}
    </li>
  ))}
</ul>
```

### Continued development

- Refactor components to completely remove direct DOM manipulation, switching to proper React state and props handling.
- Optimize performance during tab switching, especially for complex layouts.
- Add smoother animations for tab transitions.
- Improve accessibility for menus and tabs.

### Useful resources

- [React documentation](https://react.dev/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs/installation/using-vite)
- [MDN Web Docs - WebP](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#webp)

## Author

- Frontend Mentor - [@DanKRT-Star](https://www.frontendmentor.io/profile/DanKRT-Star)
- Facebook - [Lê Mạnh Đan](https://www.facebook.com/le.manh.an.887330)
- Gmail - [Lê Mạnh Đan](tonyle1207@gmail.com)
- Github - [Lê Mạnh Đan](https://github.com/DanKRT-Star)

## Acknowledgments

Thanks to Frontend Mentor for providing this challenge and to the community for their helpful feedback and resources!