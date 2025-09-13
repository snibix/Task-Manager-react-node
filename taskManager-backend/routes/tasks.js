const express = require("express");
const router = express.Router();

let tasks = [
  {
    id:1,
    title:"Apprendre express / node",
    completed:false
  },
  {
    id:2,
    title:"Faire un back Express",
    completed:false
  },
  {
    id:3,
    title:"Faire un Checkbox qui appel le back",
    completed:false
  }
]

router.get("/",(req,res) => {
  res.json(tasks);
});

router.put("/:id",(req,res) => {
  const taskId = parseInt(req.params.id);
  const {completed} =req.body;

  const task = tasks.find(t =>t.id === taskId);
  
  if (!task) {return res.status(404).json({message:"Tâches non trouvée"});}

  task.completed = completed;

  res.json(task);
})

router.delete("/:id",(req,res)=>{
  const taskId = parseInt(req.params.id);
  const task = tasks.findIndex(t=>t.id === taskId);

  if (task === -1) {
    return res.status(404).json({ message: "Erreur de suppression de la tâche" });
  }
 
  tasks.splice(task,1);
  res.status(200).json({message:"Tâches supprimé"});

})

router.post("/", (req, res) => {
  const { title, completed = false } = req.body;
  
  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Le titre est requis" });
  }
  
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: title.trim(),
    completed,
    createdAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = router;