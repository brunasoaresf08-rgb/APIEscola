import express from "express"; // framework web  
import db from "./config/db.js"
// cria a aplicação express 
const app = express(); 

app.use(express.json()); 

const PORT = 3000;

//***************GET*****************/
app.get("/",(req, res)=>{
    res.json({
        mensagem: "Hello World"
    })
})

app.get("/alunos",async (req, res)=>{

    const [resultado] = await db.execute("SELECT * FROM tbaluno")
    res.json(resultado);
})

app.get("/alunos/:id", async (req, res)=>{
    const id = Number(req.params.id) 
    console.log(`Valor recebido ${id}`); 
    // const [aluno] =await db.execute(`SELECT * FROM tbaluno WHERE id = ${id} `)

    const [aluno] =await db.execute(`SELECT * FROM tbaluno WHERE id = ? `, [id])

    // const aluno = ALUNOS.filter( (aluno) => aluno.id === id )
    if(aluno.length >= 1){
        res.status(200).json(aluno)
    }else{
        res.status(404).json({msg: "Aluno não encontrado"})
    }


})


//********************POST*************************/
app.post("/alunos",async (req, res) => {
  const { nome } = req.body;

  const sql = "INSERT INTO tbaluno (nome) VALUES (?)";

  const novoAluno = await db.query(sql, [nome])
  


    res.json({mensagem: "Aluno cadastrado!"});
  });


//*************DELETE*******************/
app.delete("/alunos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const sql = "DELETE FROM tbaluno WHERE id = ?";

        const [resultado] = await db.query(sql, [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.status(200).json({
            mensagem: "Aluno deletado com sucesso!"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

app.put("/alunos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome } = req.body;

        const sql = "UPDATE tbaluno SET nome = ? WHERE id = ?";

        const [result] = await db.query(sql, [nome, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.status(200).json({
            mensagem: "Aluno atualizado com sucesso!"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

/******TURMAS**********/

app.put("/alunos/:id/turma", async (req, res) => {

    const id = Number(req.params.id);
    const { turma_id } = req.body;

    console.log("ID:", id);
    console.log("TURMA:", turma_id);

    const sql = "UPDATE tbaluno SET turma_id = ? WHERE id = ?";

    const [result] = await db.query(sql, [turma_id, id]);

    res.json(result);

});

app.listen(PORT, ()=>{
console.log(`Servidor rodando em http://localhost:${PORT}`);
})
    