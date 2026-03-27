const express = require(`express`);
const app = express();
const port = 3000;
const posts = [
  {
    title: "Ciambellone",
    body: "questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,",
    image: "./data/img/ciambellone.jpeg",
    tags: ["dolce", "facile"],
  },
  {
    title: "Cracker barbabietola",
    body: "questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,",
    image: "./data/img/cracker_barbabietola.jpeg",
    tags: ["salatao", "facile"],
  },
  {
    title: "Pane fritto_dolce",
    body: "questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,",
    image: "./data/img/pane_fritto_dolce.jpeg",
    tags: ["dolce", "intermedio"],
  },
  {
    title: "Pasta barbabietola",
    body: "questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,",
    image: "./data/img/pasta_barbabietola.jpeg",
    tags: ["salatao", "intermedio"],
  },
  {
    title: "Torta paesana",
    body: "questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,questo è il contenuto del post,",
    image: "./data/img/torta_paesana.jpeg",
    tags: ["salato", "difficile"],
  },
];

app.use(express.static(`public`));

app.get(`/`, (req, res) => {
  res.send("Server del mio blog");
});

app.get(`/bacheca`, (req, res) => {
  res.json(posts);
});

app.listen(port, () => {
  console.log(`Server attivo su ${port}`);
});
