import Element from "./DOMhelper.js";

export default class MenuPage {
  createMenuPage() {
    const foodList = [
      {
        Name: "Garlic Bread",
        Description: "Toasted baguette with garlic butter & herbs",
      },
      {
        Name: "Grilled Salmon",
        Description: "Served with lemon butter and roasted veggies",
      },
      {
        Name: "Margherita Pizza",
        Description: "Classic pizza with mozzarella, tomato, and fresh basil",
      },
      {
        Name: "Tiramisu",
        Description: "Traditional Italian coffee-flavored dessert",
      },
      {
        Name: "Cappuccino",
        Description: "Espresso with steamed milk and creamy foam",
      },
    ];

    const menuTitle = new Element(
      "h2",
      { class: "menu-title" },
      "Menu"
    ).createElement();

    const menuSubtext = new Element(
      "p",
      { class: "menu-subtext" },
      "Lorem ipsum dolor sit amet."
    ).createElement();

    const menuContainer = new Element("div", {
      class: "menu-container",
    }).createElement();

    const cardContainer = new Element("div", {
      class: "card-container",
    }).createElement();

    foodList.forEach((item, index) => {
      const itemContainer = new Element("div", {
        class: "menu-card",
        "data-index": index,
      }).createElement();

      const itemPic = new Element(
        "div",
        { class: "item-placeholder" },
        "Item Picture"
      ).createElement();

      const itemName = new Element(
        "h4",
        { class: "food-name" },
        item.Name
      ).createElement();

      const itemDesc = new Element(
        "p",
        { class: "food-desc" },
        item.Description
      ).createElement();

      const itemText = new Element("div", {
        class: "item-textcontent",
      }).createElement();

      itemText.append(itemName, itemDesc);

      itemContainer.append(itemPic, itemText);

      cardContainer.append(itemContainer);
    });

    menuContainer.append(menuTitle, menuSubtext, cardContainer);
    return menuContainer;
  }
}
