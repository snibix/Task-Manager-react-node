import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'

type Todo = {
  id:number,
  title:string,
  completed:boolean,
}

export default function TodoList() {
  
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        console.log("Backend renvoie :", data);
        if (Array.isArray(data)) {
          setTodos(data);
        } else {
          console.error("Les données reçues ne sont pas un tableau :", data);
          setTodos([]);
        }
      })
      .catch((error) =>
        console.error("Erreur de la récupération de la data :", error)
      );
  }, []);
  

  const toggleTodo = (id : number) => {
    const targetTodo = todos.find(todo => todo.id === id);
    if(!targetTodo) return;

    const updateCompleted = !targetTodo.completed;
    fetch(`http://localhost:8080/api/tasks/${id}`,{
      method: "PUT",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({completed : updateCompleted})
    })
    .then(()=>{
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, completed: updateCompleted } : todo
      ));
    })
    .catch((error)=>console.error("Erreur lors de la mise a jour",error,))
  };

  const handleDelete= (id:number)=>{
    if(!id) return;

    fetch(`http://localhost:8080/api/tasks/${id}`,{
      method: "DELETE",
  }

  ).then((res)=>{
    if(!res.ok)throw new Error("Erreur de suppression");
    setTodos(todos.filter(todo => todo.id !== id));
  })
  .catch((e)=>console.error("Erreur lors de la suppresion",e));
  };

  const handleAdd = ()=>{

    if(newTodo.trim()==="")return;

    const todoToAdd = {title:newTodo,completed :false};

    fetch("http://localhost:8080/api/tasks",{
      method: "POST",
      headers:{
        "Content-Type":"application/json",
      },
      body: JSON.stringify(todoToAdd )
    })
    .then((res)=>{
      if(!res.ok)throw new Error();
      return res.json();
    })
    .then((newTodo)=>{
      setTodos((todos)=>[...todos,newTodo]);
      setNewTodo("");
    })
    .catch((e)=>{
      console.error("Erreur lors de l'ajout de la tâches",e);
    })

  }

  const completedCount = todos.filter(todo => todo.completed ).length;

  return (
    <div className="w-200 mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl text-center w-full">Ma Todo List</CardTitle>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Formulaire d'ajout */}
          <div className="flex gap-2">
          <Input 
            placeholder="Ajouter une nouvelle tâche..."
            value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => {
              if (e.key === 'Enter') {
              handleAdd();
                }
              }}
  />
            <Button size="sm" onClick={()=>{handleAdd()}}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Separator />

          {/* Liste des todos */}
          <div className="space-y-2">
            {todos.map(todo => (
              <div key={todo.id} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => toggleTodo(todo.id)}
                />
                <Label className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                  {todo.title}
                </Label>
                <Button variant="ghost" size="sm" onClick={()=>{handleDelete(todo.id)}}>
                  <Trash2 className="h-4 w-4"/>
                </Button>
              </div>
            ))}
          </div>

          {/* Statistiques */}
          <Separator />
          <div className="text-center text-sm text-gray-600">
          {completedCount === 0 ? ( 
              "Aucune tâche terminée pour le moment."
            ) :(
              completedCount +  " Tâches terminés"
            )
          }          
          </div>
        </CardContent>
      </Card>
    </div>
  );
}