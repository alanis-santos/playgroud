import { useEffect, useState } from "react";

function Tarefa() {
//logica de Prog. do Componente

//Variavel
const [tarefa, setTarefa] = useState("");
const [completado, setCompletado] = useState(false);

//Utilizar o hook useEffects
useEffect(() => {
  if(completado){ // => completado == true
    setTarefa("Tarefa Finalizada com Sucesso")
  }
}, [completado]);
  return (
    <div>
      <div>
        <h2>Componente Tarefa</h2>
        <h3>{tarefa}</h3>
        <p>Conclua a tarefa</p>
        <button onClick={() => setCompletado(true)}>Concluir Tarefa</button>
      </div>
    </div>
  )
}

export default Tarefa