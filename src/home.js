import Element from "./DOMhelper.js";

export default class HomePage {
  createHomePage() {
    const h2 = new Element(
      "h2",
      { class: "title" },
      "Welcome to Baratie Restaurant"
    ).createElement();
    const p = new Element(
      "p",
      { class: "subtext" },
      "Lorem ipsum dolor sit amet."
    ).createElement();

    const ctaBtn = new Element(
      "button",
      { class: "cta-btn" },
      "Check Our Menu"
    ).createElement();

    const textWrapper = new Element("div", {
      class: "text-wrapper",
    }).createElement();
    textWrapper.append(h2, p, ctaBtn);

    const imageHolder = new Element(
      "div",
      { class: "image-holder" },
      "Image Placeholder"
    ).createElement();

    const homeContainer = new Element("div", {
      class: "home-container",
    }).createElement();

    homeContainer.append(textWrapper, imageHolder);

    this.ctaBtn = ctaBtn;

    return homeContainer;
  }

  getButton() {
    return this.ctaBtn;
  }
}
