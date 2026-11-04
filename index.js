import express from "express";
import db from "./repository/index.js";

const app = express();
app.use(express.json());

http://localhost:3000/api/cadastro/livro
app.post("/api/cadastro/livro", (req, res) => {
    const { id, nome, autor, editora } = req.body

    if (! id ||! nome || !autor || !editora) {
        return res.status(400).json({ error: "Envie todos os campos obrigatórios" });
    }

    db.push({ id, nome, autor, editora });
    return res.status(201).json({ message: "Livro criado com sucesso!" });
});

// {
//   "id": 1,
//   "nome": "curso de node",
//   "autor": "Autor 1",
//   "editora": "Editora 1"
// }



http://localhost:3000/api/consulta/livro:id
app.get("/api/consulta/livro/:id", (req, res) => {
    const { id } = req.params;
    const livro = db.find((l) => l.id == Number(id));
    if (!livro) {
        return res.status(404).json({ error: "Livro não encontrado" });
    }
    return res.status(200).json(livro);
});



//http://localhost:3000/api/v1/pessoa/id
app.put("/api/atualizacao/livro/:id", (req, res) => {
const { id } = req.params;
const { nome, autor, editora } = req.body;
const livroIndex = db.findIndex((l) => l.id == Number(id));
if (livroIndex == -1) {
    return res.status(404).json({ error: "Livro não encontrado" }); 
}

db[livroIndex] = { id: Number(id), nome, autor, editora };
return res.status(200).json({
    message: "Livro atualizado com sucesso!",
    livro: db[livroIndex],
    });

});
3
// {
//   "nome": "cu2",
//   "autor": "autor1",
//   "editora": "editoracu2" 
// }




    
//http://localhost:3000/api/deletar/livro/:id
app.delete("/api/deletar/livro/:id", (req, res) => {
    const { id } = req.params;
    const livroIndex = db.findIndex((l) => l.id === Number(id)); 
    if(livroIndex === -1) {
        return res.status(404).json({ error: "Livro não encontrado" });
    }
    return res.status(200).json({
        message: "Livro deletado com sucesso!",
        livro: db.splice(livroIndex, 1),
    });
});



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

