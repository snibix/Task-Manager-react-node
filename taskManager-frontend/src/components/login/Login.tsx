import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

type LoginProps ={
  onLoginSucess:()=>void;
}

export function Login({onLoginSucess}:LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const handleLogin = async () => {
    const res = await fetch("http://localhost:8080/api/auth/login",{
      method: "POST",
      headers: {
        'Content-Type':'application/json'
      },
      body : JSON.stringify({email,password})})

      if(res.ok){
        onLoginSucess()
      }else{
        alert("Identifiant ou mot de passe erroné")
      }
  }

  return (
    <Card className="w-full max-w-sm m-auto flex">
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form >
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Mot de passe</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Mot de passe oublié ?
                </a>
              </div>
              <Input id="password" type="password" required value={password}
                onChange={(e)=>{setPassword(e.target.value)}}/>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full" onClick={()=>{handleLogin()}}>
          Connexion
        </Button>
      </CardFooter>
    </Card>
  )
}
