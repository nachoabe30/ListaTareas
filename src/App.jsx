import Footer from "./components/Footer";
import FormularioTarea from "./components/FormularioTarea";

function App(){
  return(
    <>
    <main className="conatiner my-4">
      <h1 className="text-center">Lista de Tareas</h1>
      <FormularioTarea></FormularioTarea>
  
    </main>

    <Footer></Footer>
    </>
  )
}

export default App;