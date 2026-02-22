import React from "react";
import "./App.css";

function App() {
  const myName = "Ярослав";

  const favoriteSite = {
    name: "Google",
    url: "https://www.google.com/"
  };

  const num1 = 5;
  const num2 = 10;
  const sum = num1 + num2;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>{myName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>

      <img
        src={"https://bipbap.ru/wp-content/uploads/2017/04/1353475675_www.radionetplus.ru_1.jpg"}
        alt="Приклад зображення"
        style={{ display: "block", marginBottom: "20px" }}
      />

      <p>
        Улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank" rel="noreferrer">
          {favoriteSite.name}
        </a>
      </p>

      <p>Сума чисел {num1} + {num2} = {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;