"use strict";
const slider = document.querySelectorAll(".container");
const nextBtn = document.querySelector(".slider__btn--right");
const backBtn = document.querySelector(".slider__btn--left");
const links = document.querySelectorAll(".nav-link a");
const width = window.screen.availWidth;
const mainPge = document.querySelector("#home");
const imgOverlay = document.querySelector(".img-overlay");
const linkBtn = document.querySelector(".img-overlay button");
const submitBtn = document.querySelector(".contact-form form");
const navBtn = document.querySelector(".nav-btn");
const navBar = document.querySelector(".nav");
const closeNav = document.querySelector(".closeBtn");
const imgGallery = document.querySelectorAll(".portfolio-img");
const projectInfo = [
  {
    id: "1",
    link: "https://stranger771.github.io/Pig-Dice-Game/",
    name: "Pig Dice Game",
    content:
      "The goal of this project was to strengthen my design sense for clean, visually captivating layouts and to practice implementing simple mathematical operations through interactive gameplay.",
  },
  {
    id: "2",
    link: "https://stranger771.github.io/Data-entry/",
    name: "Event-Management App",
    content:
      "This project was designed to provide a practical solution for managing event registrations more efficiently.",
  },
  {
    id: "3",
    link: "https://stranger771.github.io/Global-Insights/index.html",
    name: "Global Insights",
    content:
      "Global Insights have a simple yet powerful mission — to provide a seamless experience for users to discover, explore, and gain insights into their global surroundings. With this Project I was able to hold a firm grip of the modern APIs",
  },
  {
    id: "4",
    link: "https://stranger771.github.io/Calculator/",
    name: "Calculator",
    content:
      "A Project that was specifcally focused on honing my JavaScript Skills",
  },
  {
    id: "5",
    link: "https://stranger771.github.io/RMMUN/index.html",
    name: "Roots Millennium Model United Nation",
    content:
      "Developed the first ever website for RMMUN to leverage digital tools for promotion and enhance awareness about the event",
  },
  {
    id: "6",
    link: "https://stranger771.github.io/TalkTune/",
    name: "TalkTune",
    content:
      "The purpose of this project was to enhance my proficiency in JavaScript by integrating and utilizing voice APIs, as well as incorporating functionality with local storage.",
  },
  {
    id: "7",
    link: "https://stranger771.github.io/Lexus-Clone/",
    name: "Lexus",
    content:
      "Cloning the website are always the best practice to sharpen skills which allows me to work with provided Designs From Figma or any other platform, with great precision. It Shows How I'm able to exactly copy the design and add Dynamics to it",
  },
  {
    id: "8",
    link: "https://stranger771.github.io/Bankist/",
    name: "Bankist",
    content:
      "This Project was focused on UX/UI designs and the ultimate focus was to solidfy DOM Manipulation with advance JavaScript, adding amazing dynamincs for the user to interact with",
  },
  {
    id: "9",
    link: "https://stranger771.github.io/Mapty/",
    name: "Mapty",
    content:
      "This project integrates interactive maps to create a dynamic and engaging user experience.",
  },
];
let loaded = false;
let heights = [];
//setting width for the images on smaller screen
if (width <= 532) {
  imgGallery.forEach((img) => {
    img.style.width = `${width - 40}px`;
    document.querySelector(".portfolio-description").style.width = `${
      (80 / 100) * width
    }px`;
  });
}
//emailJS
emailjs.init({
  publicKey: "gIimBWyIH-4lyOpY4",
});
//Hidding sections
// slider.forEach((container) => {
//   container.classList.add("section-hidden");
// });
// slider[0].classList.remove("section-hidden");
//slider
let currentSlide = 0;
let maxSlide = slider.length;
slider.forEach((slide, index) => {
  slide.style.transform = `translateX(${100 * index}%)`;
});
nextBtn.addEventListener("click", () => {
  if (currentSlide < maxSlide - 1) {
    currentSlide++;
    slider.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
    });
  } else {
    currentSlide = 0;
    slider.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
    });
  }
  //Revealing elements on click
  // slider[currentSlide].classList.remove("section-hidden");
  //This code calculates the orignal heights of all the divs only once then stores them in an array to be used later
  if (currentSlide === 2) {
  }

  if (!loaded) {
    slider.forEach((div) => {
      console.log("####", div.offsetHeight);
      heights.push(div.offsetHeight);
    });
    loaded = true;
  }
  slider.forEach((slide) => {
    slide.style.height = `${heights[currentSlide]}px`;
    slide.style.overflow = "hidden";
  });

  if (currentSlide === 2) {
    imgGallery.forEach((img) => {
      img.setAttribute("src", img.dataset.image);
      img.addEventListener("load", () => {
        img.classList.remove("lazy-img");
      });
    });
  }
  if (currentSlide === 2 && width > 1000) {
    console.log("working");
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  } else if (currentSlide !== 2 && width > 1000) {
    mainPge.style.overflow = "hidden";
  } else if (currentSlide !== 0 && width <= 1000) {
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  }
  links.forEach((link) => {
    link.classList.remove("active");
  });
  links[currentSlide].classList.add("active");
});

backBtn.addEventListener("click", () => {
  if (currentSlide === 0) {
    currentSlide = maxSlide - 1;
    slider.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
    });
  } else {
    currentSlide--;
    slider.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
    });
  }
  slider.forEach((slide) => {
    slide.style.height = `${heights[currentSlide]}px`;
    slide.style.overflow = "hidden";
  });
  console.log(currentSlide);
  if (currentSlide === 2 && width > 1000) {
    console.log("working");
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  } else if (currentSlide !== 2 && width > 1000) {
    mainPge.style.overflow = "hidden";
  } else if (currentSlide !== 0 && width > 1000) {
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  } else if (currentSlide === 0) {
    mainPge.style.overflow = "hidden";
  }
  links.forEach((link) => {
    link.classList.remove("active");
  });
  links[currentSlide].classList.add("active");
});
//clicking links
const navLinks = document.querySelector(".nav-links");
navLinks.addEventListener("click", (e) => {
  e.preventDefault();
  let id = e.target.getAttribute("href");
  let coords = document.querySelector(id);
  console.log(coords, id);
  let index = -1;
  slider.forEach((item, i) => {
    if (item.getAttribute("id") === coords.getAttribute("id")) {
      index = i;
      currentSlide = index;
      return;
    }
  });
  slider.forEach((slide, index) => {
    slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
  });
  console.log(currentSlide);
  if (!loaded) {
    slider.forEach((div) => {
      console.log("####", div.offsetHeight);
      heights.push(div.offsetHeight);
    });
    loaded = true;
  }
  if (currentSlide === 2) {
    imgGallery.forEach((img) => {
      img.setAttribute("src", img.dataset.image);
      img.addEventListener("load", () => {
        img.classList.remove("lazy-img");
      });
    });
  }
  slider.forEach((slide) => {
    slide.style.height = `${heights[currentSlide]}px`;
    slide.style.overflow = "hidden";
  });
  links.forEach((link) => {
    link.classList.remove("active");
  });
  links[currentSlide].classList.add("active");
  if (currentSlide === 2 && width > 1000) {
    console.log("working");
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  } else if (currentSlide !== 2 && width > 1000) {
    mainPge.style.overflow = "hidden";
  } else if (currentSlide !== 0 && width <= 1000) {
    mainPge.style.overflow = "visible";
    mainPge.style.overflowX = "hidden";
  }
});

const gallery = document.querySelector(".portfolio-image-gallery");
const images = document.querySelectorAll(".portfolio-img");
gallery.addEventListener("click", (e) => {
  let imgId = e.target.dataset.id;
  console.log(imgId);
  if (e.target.classList.contains("portfolio-img")) {
    images.forEach((img) => {
      img.classList.remove("img-active");
    });
    e.target.classList.add("img-active");
    e.target.setAttribute("src", `${e.target.dataset.src}`);
    images.forEach((img) => {
      if (img.classList.contains("img-active")) return;
      img.setAttribute("src", `Image/portfolio${img.dataset.id}.png`);
    });
  }
  let index = projectInfo.findIndex((img) => {
    return img.id === imgId;
  });
  if (index > -1) {
    console.log(projectInfo[index].name);
    document.querySelector(".img-overlay h1").textContent =
      projectInfo[index].name;
    document.querySelector(".img-overlay p").textContent =
      projectInfo[index].content;
    linkBtn.addEventListener("click", (e) => {
      location.assign(`${projectInfo[index].link}`);
    });
  } else {
    throw Error("No Project");
  }
  console.log(index);
});
//navbar btn
navBtn.addEventListener("click", () => {
  if (width <= 1000) {
    navBar.style.width = "40%";
    closeNav.style.display = "block";
  }
});
closeNav.addEventListener("click", () => {
  if (width <= 1000) {
    navBar.style.width = "0";
  }
});

//email
console.log(submitBtn);
submitBtn.addEventListener("submit", (e) => {
  e.preventDefault();
  let params = {
    userEmail: e.target.elements.userEmail.value,
    sender: e.target.elements.name.value,
    message: e.target.elements.text.value,
  };
  const serviceId = "service_87mk90i";
  const templateId = "template_8omsvni";
  emailjs
    .send(serviceId, templateId, params)
    .then((resolve) => {
      alert("Email send Successfuly");
    })
    .catch((err) => {
      alert("Error Occured");
    });
});
