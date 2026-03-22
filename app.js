import express from "express";
import bodyParser from "body-parser";
import axios from "axios";


const app = express();
const port = 3000;
const apiUrl = "https://bible-api.com/"; // Base URL for the Bible API

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.get("/", (req, res) => {
  res.render("app.ejs", { verse: null });
});

app.get("/verse/random", async (req, res) => {
  try {
    const response = await axios.get(`${apiUrl}data/web/random`);
    const data = response.data;
    res.render("app.ejs", {
      verse: {
        text: data.random_verse.text,
        reference: data.random_verse.book + " " + data.random_verse.chapter + ":" + data.random_verse.verse
      }
    });
  } catch (error) {
    console.error("Error fetching random verse:", error);
    res.status(500).send("Error fetching random verse");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
