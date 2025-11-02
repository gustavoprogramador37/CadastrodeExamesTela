// Importando o componente de formulário
import CadastroExames from "../../components/CadastroExames/CadastroExames.jsx";

// Importando o componente do bootstrap
import Container from "react-bootstrap/Container";

const EditarExames = () => {
  return (
    <div>
      <Container>
        <h1 className="text-center"> Editar Exame</h1>
        <CadastroExames page="editar" />
      </Container>
    </div>
  );
};

export default EditarExames;
