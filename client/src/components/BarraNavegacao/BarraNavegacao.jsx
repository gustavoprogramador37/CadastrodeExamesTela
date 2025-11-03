// Importando o css da barra de navegação
import styles from "./BarraNavegacao.module.css";

// Importar os componentes do bootstrap
import { Nav, NavDropdown, Image, Accordion } from "react-bootstrap";

// Importando os links do router
import { NavLink } from "react-router-dom";

// Importar as informações do contexto autenticação de usuário
import { AuthContext } from "../../contexts/UserContext.jsx";
import { useContext } from "react";

// Importando ícones (iguais ao código 1)
import { IoHomeSharp } from "react-icons/io5";
import { BsFillPeopleFill, BsPersonFillGear, BsPersonAdd } from "react-icons/bs";
import { FaClipboardList, FaClipboardCheck } from "react-icons/fa";
import { LuClipboardPlus } from "react-icons/lu";
import { GiTeacher } from "react-icons/gi";
import { TbReportSearch } from "react-icons/tb";
import { FaGear } from "react-icons/fa6";

const BarraNavegacao = () => {
  // Importar o nome de usuário logado e função logout
  const { usuarioNome, logout } = useContext(AuthContext);

  // Guarda o id e imagem do usuário atual
  const idAtual = localStorage.getItem("id");
  const imagemAtual = localStorage.getItem("imagemPerfil");

  // Imagem padrão
  const semImagem = "https://cdn-icons-png.flaticon.com/512/17/17004.png";

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-black bg-white min-vh-100 max-vh-100"
      style={{ width: "280px" }}
    >
      {/* Menu principal */}
      <Nav className="flex-column mb-auto">
        {/* Opção Home */}
        <Nav.Link as={NavLink} to="/home" className="text-black px-2">
          <IoHomeSharp className="fs-4" />
          <span className="fs-5 ms-2">Home</span>
        </Nav.Link>

        {/* Accordion principal */}
        <Accordion flush className="flex-column mb-auto" alwaysOpen>
          {/* Funcionários */}
          <Accordion.Item eventKey="0" className="bg-white text-black">
            <Accordion.Header className={styles.accordionHeader}>
              <BsFillPeopleFill className="fs-4" />
              <span className="ms-2 fs-5">Funcionários</span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-white ${styles.accordionBody}`}>
              <Nav className="flex-column">
                <Nav.Link as={NavLink} to="/funcionarios" className="text-black ps-4">
                  <BsPersonFillGear className="fs-5" />
                  <span className="ms-2 fs-5">Gerenciar</span>
                </Nav.Link>
                <Nav.Link as={NavLink} to="/funcionarios/cadastrar" className="text-black ps-4">
                  <BsPersonAdd className="fs-5" />
                  <span className="ms-2 fs-5">Cadastrar</span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>

          {/* Exames */}
          <Accordion.Item eventKey="1" className="bg-white text-black">
            <Accordion.Header className={styles.accordionHeader}>
              <FaClipboardList className="fs-4" />
              <span className="ms-2 fs-5">Exames</span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-white ${styles.accordionBody}`}>
              <Nav className="flex-column">
                <Nav.Link as={NavLink} to="/exames" className="text-black ps-4">
                  <FaClipboardCheck className="fs-5" />
                  <span className="ms-2 fs-5">Gerenciar</span>
                </Nav.Link>
                <Nav.Link as={NavLink} to="/exames/cadastrar" className="text-black ps-4">
                  <LuClipboardPlus className="fs-5" />
                  <span className="ms-2 fs-5">Cadastrar</span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>

          {/* Treinamentos */}
          <Accordion.Item eventKey="2" className="bg-white text-black">
            <Accordion.Header className={styles.accordionHeader}>
              <GiTeacher className="fs-4" />
              <span className="ms-2 fs-5">Treinamentos</span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-white ${styles.accordionBody}`}>
              <Nav className="flex-column">
                <Nav.Link as={NavLink} to="/treinamentos" className="text-black ps-4">
                  <GiTeacher className="fs-5" />
                  <span className="ms-2 fs-5">Gerenciar</span>
                </Nav.Link>
                <Nav.Link as={NavLink} to="/treinamentos/cadastrar" className="text-black ps-4">
                  <GiTeacher className="fs-5" />
                  <span className="ms-2 fs-5">Cadastrar</span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        {/* Relatórios */}
        <Nav.Link as={NavLink} to="/relatorios" className="text-black px-2">
          <TbReportSearch className="fs-4" />
          <span className="fs-5 ms-2">Relatórios</span>
        </Nav.Link>

        {/* Configurações */}
        <Nav.Link as={NavLink} to="/configuracoes" className="text-black px-2">
          <FaGear className="fs-4" />
          <span className="fs-5 ms-2">Configurações</span>
        </Nav.Link>
      </Nav>

      <hr className="border-secondary" />

      {/* Perfil */}
      <Nav className="dropdown pb-4">
        <NavDropdown
          title={
            <span className="text-black align-items-center">
              <Image
                src={imagemAtual === "null" ? semImagem : imagemAtual}
                width={66}
                height={66}
                roundedCircle
                className="me-2"
              />
              {usuarioNome}
            </span>
          }
          menuVariant="dark"
        >
          <NavDropdown.Item as={NavLink} to={`/funcionarios/editar/${idAtual}`}>
            Editar Perfil
          </NavDropdown.Item>

          <NavDropdown.Item as={NavLink} to="/login" onClick={logout}>
            Sair
          </NavDropdown.Item>
        </NavDropdown>
      </Nav>
    </div>
  );
};

export default BarraNavegacao;
