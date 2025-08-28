import ListGroup from 'react-bootstrap/ListGroup';
import ItemTarea from "./ItemTarea.jsx"
import { Button } from 'react-bootstrap';

const ListaTarea = () => {
    return (
        <ListGroup className='mt-5'>
            <ItemTarea></ItemTarea>
            <ItemTarea></ItemTarea>
            <ItemTarea></ItemTarea>
            <ItemTarea></ItemTarea>
    </ListGroup>
    );
};

export default ListaTarea;