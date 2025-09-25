import "./style.css";

import HomePage from "./home.js";
import MenuPage from "./menu.js";
import AboutPage from "./about.js";

const content = document.querySelector("#content");

function render(page) {
  content.innerHTML = "";
  content.append(
    page.createHomePage?.() ||
      page.createMenuPage?.() ||
      page.createAboutPage?.()
  );

  if (page instanceof HomePage) {
    const btn = page.getButton();
    btn.addEventListener("click", () => render(new MenuPage()));
  }
}

// Home
const home = document.querySelector("#home");
home.addEventListener("click", () => render(new HomePage()));

// Menu
const menu = document.querySelector("#menu");

menu.addEventListener("click", () => render(new MenuPage()));

// About
const about = document.querySelector("#about");
about.addEventListener("click", () => render(new AboutPage()));

render(new HomePage());
