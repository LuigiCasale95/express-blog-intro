/* import del framework express */
const express = require("express");
/* Creazione instanza di express */
const app = express();
/* Impostiamo un ref per il numero della porta*/
const port = 3000;

/*usiamo il middleware static di express (per remdere disponibile il file statico ovvero le img in questo caso)*/
app.use(express.static("public"));

/* Impostazione della rotta di index */
app.get("/", (req, res) => {
    res.send('<h1>Server del mio blog</h1>')
})

/* creazione di una seconda rotta  */
app.get("/bacheca", (req, res) => {
    const contenuti = [
        {
            titolo: "prova",
            contenuto: "prova contenuto",
            image: "public\img\ciambellone.jpeg",
            tags: ["prova 1", "prova 2", "prova 3"]
        },
        {
            titolo: "prova",
            contenuto: "prova contenuto",
            image: "C:\Users\Luigi\Desktop\BOOLEAN\express-blog-intro\public\img\cracker_barbabietola.jpeg",
            tags: ["prova 1", "prova 2", "prova 3"]
        },
        {
            titolo: "prova",
            contenuto: "prova contenuto",
            image: "C:\Users\Luigi\Desktop\BOOLEAN\express-blog-intro\public\img\pane_fritto_dolce.jpeg",
            tags: ["prova 1", "prova 2", "prova 3"]
        },
        {
            titolo: "prova",
            contenuto: "prova contenuto",
            image: "public/img/pasta_barbabietola.jpeg",
            tags: ["prova 1", "prova 2", "prova 3"]
        },
        {
            titolo: "prova",
            contenuto: "prova contenuto",
            image: "C:\Users\Luigi\Desktop\BOOLEAN\express-blog-intro\public\img\torta_paesana.jpeg",
            tags: ["prova 1", "prova 2", "prova 3"]
        }
    ];
    res.json(contenuti)
})

/* mettiamo in ascolto il server sulla porta definitiva */
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});