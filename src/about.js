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
      "Restaurant Image"
    ).createElement();

    aboutTextContainer.append(aboutText, aboutSubtext);

    const aboutContainer = new Element("div", {
      class: "about-container",
    }).createElement();

    // contact
    const contact = new Element(
      "h3",
      { class: "contact-text" },
      "Contact Us Here!"
    ).createElement();

    const contactAddress = new Element(
      "p",
      { class: "contact-address" },
      "B1 L2 Street, Void, 1234"
    ).createElement();
    const contactNumber = new Element(
      "p",
      { class: "contact-number" },
      "0123456789"
    ).createElement();
    const contactEmail = new Element(
      "p",
      { class: "contact-email" },
      "email@email.com"
    ).createElement();

    const contactContainer = new Element("address", {
      class: "contact-container",
    }).createElement();

    contactContainer.append(
      contact,
      contactAddress,
      contactNumber,
      contactEmail
    );

    const aboutWrapper = new Element("div", {
      class: "about-wrapper",
    }).createElement();

    aboutWrapper.append(aboutTextContainer, aboutImage)

    aboutContainer.append(aboutWrapper, contactContainer);
    return aboutContainer;
  }
}
