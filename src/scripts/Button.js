import Component from "./Component.js";

export default class Button extends Component {
  constructor(text) {
    super("button");
    this.build();
    this.element.type = "submit";
    this.element.textContent = text;
  }
}
