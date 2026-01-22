const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

require("dotenv").config();
const API_KEY = process.env.API_KEY;

// Página inicial
app.get("/", (req, res) => {
  res.render("index");
});

// Recebe cidade e consulta API
app.post("/weather", async (req, res) => {
  const city = req.body.city;

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=pt`;

    const response = await axios.get(url);

    const tomorrowData = response.data.list[8];

    const description = tomorrowData.weather[0].description;
    const temp = tomorrowData.main.temp;
    const icon = tomorrowData.weather[0].icon;

    const willRain = description.includes("chuva");

    res.render("result", {
      city,
      description,
      temp,
      icon,
      willRain
    });

  } catch (error) {
  console.log(error.message);

  res.render("error", {
    message: "Cidade não encontrada 😢",
    suggestion: "Verifica o nome e tenta novamente."
  });
}
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
