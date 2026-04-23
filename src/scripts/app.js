import Form from "./Form.js";
import Input from "./Input.js";
import Label from "./Label.js";
import Button from "./Button.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = new Form();

  const nameLabel = new Label("Nome: ");
  const nameInput = new Input("text", "Escreva seu nome");
  nameInput.element.id = "name";
  form.addChild(nameLabel);
  form.addChild(nameInput);

  const pizzaLabel = new Label("Escolha seu sabor de pizza ");
  const pizzaInput = new Input("text", "Ex: calabresa, portuguesa...");
  pizzaInput.element.id = "pizza";
  form.addChild(pizzaLabel);
  form.addChild(pizzaInput);

  const quantityLabel = new Label("Quantidade: ");
  const quantityInput = new Input("number", "Ex: 1,2,3,1/2");
  quantityInput.element.id = "quantity";
  form.addChild(quantityLabel);
  form.addChild(quantityInput);

  const submitButton = new Button("fazer Pedido");
  form.addChild(submitButton);

  form.element.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const pedido = {
      nome: nameInput.element.value,
      pizza: pizzaInput.element.value,
      quantity: quantityInput.element.value,
    };
    localStorage.setItem("ultimoPedido", JSON.stringify(pedido));
    alert("Pedido salvo com sucesso");
  });

  form.render(document.body);
});
