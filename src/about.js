import Element from "./DOMhelper.js";

export default class AboutPage {
  createAboutPage() {
    const aboutText = new Element(
      "h2",
      { class: "about-text" },
      "About Us"
    ).createElement();

    const aboutSubtext = new Element(
      "p",
      { class: "about-subtext" },
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae a cum in laudantium alias iure consequuntur aliquam atque ipsam! Vitae ullam nulla nam placeat eveniet deserunt eligendi? Distinctio similique earum, aperiam eos accusantium vero aut fuga iusto facere! Ad sunt aspernatur doloremque natus nobis commodi repudiandae sint sit, vitae facere!"
    ).createElement();

    const aboutTextContainer = new Element("div", {
      class: "about-textcontainer",
    }).createElement();

    const aboutImage = new Element(
      "div",
      {
        class: "about-imgplaceholder",
      },
      "Restaurant Iamge"
    ).createElement();

    aboutTextContainer.append(aboutText, aboutSubtext);

    const aboutContainer = new Element("div", {
      class: "about-container",
    }).createElement();

    aboutContainer.append(aboutTextContainer, aboutImage);
    return aboutContainer;
  }
}
