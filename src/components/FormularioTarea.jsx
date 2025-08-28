import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ListaTarea from "./ListaTarea.jsx";

const FormularioTarea = () => {
    return (
        <section className='container'>
            <Form> 
      <Form.Group className="mb-3 d-flex justify-content-between">

        <Form.Control type="email" placeholder="Ingresa una Tarea" className='w-100'/>
        <Button variant="primary" type="submit">
        +
      </Button>
      </Form.Group>
        <Form.Text className="text-danger">
          Error al cargar una tarea
        </Form.Text>
    </Form>

    <ListaTarea></ListaTarea>
        </section>
    );
};

export default FormularioTarea;