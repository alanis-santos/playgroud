import { useState } from "react";

function Contador() {
//Lógica da função pode ficar apenas aqui
//hook useState => manipula o Estado do Componente
const [valor, setValor] = useState(0); //variavel de estado | let nao é uma variavel de estado
//Metodo set para valor

//handle é uma teminologia; mexer 
function handleClick(){
  setValor(valor + 1);
}
  return (
    <div>
      <h1>Componente Contador</h1>
      <p>O valor atual é: {valor} </p>
      <button onClick={handleClick}>Adicionar +1</button>
    </div>
    
  )
}

export default Contador