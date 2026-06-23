import { useState } from "react"
import Home from "../home/Home";

const [estaLogado, setEstaLogado] = useState<boolean>(false);

function Login() {
  return (
    <>
      {estaLogado ? //SE ESTA LOGADO

       (
         <Home
          titulo="Compontente Home"
          texto="Exibindo componente"
        />
       )

        : // SENÂO

        (
        <div>
          <h2>Compontente Login</h2>
          <button onClick={() => setEstaLogado(true)}>Entrar</button>
        </div>
        )
      }

    </>
  )
}

export default Login