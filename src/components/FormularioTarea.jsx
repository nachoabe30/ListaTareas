import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ListaTarea from "./ListaTarea.jsx";
import { useForm} from "react-hook-form"

const FormularioTarea = () => {
    const{
        register,
    handleSubmit,
    reset,
    formState: { errors },
    } = useForm();

    const posteriorValidacion = (data) => {
        console.log(data.tarea)
        //Limpiar el formulario
        reset()
    }


    return (
        <section className='container'>
            <Form onSubmit={handleSubmit(posteriorValidacion)}> 
      <Form.Group className="mb-3 d-flex justify-content-between">

        <Form.Control type="text" placeholder="Ingresa una Tarea" className='w-100' 

        {...register("tarea", {required: "La tarea es un campo obligatorio",
            minLength:{
                value:2,
                message: "La tarea deber tener al menos 2 caracteres"
            },
             maxLength:{
                value:50,
                message: "La tarea deber tener como maximo 50 caracteres"
            }
        })} />

        <Button variant="primary" type="submit">
        +
      </Button>
      </Form.Group>
        <Form.Text className="text-danger">{errors.tarea?.message} </Form.Text>
    </Form>

    <ListaTarea></ListaTarea>
        </section>
    );
};

export default FormularioTarea;