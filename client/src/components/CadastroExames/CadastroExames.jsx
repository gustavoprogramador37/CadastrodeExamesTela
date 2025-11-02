import { useForm } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useCadastrarExame } from "../../hooks/useExames";

const CadastroExames = (props) => {
  const { CadastrarExame } = useCadastrarExame();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    CadastrarExame(data);
    alert("Exame cadastrado com sucesso!");
  };

  return (
    <div
      style={{
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "80px",
        paddingBottom: "50px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          textAlign: "left",
        }}
      >
        <h2
          style={{
            fontWeight: "bold",
            fontSize: "36px",
            marginBottom: "50px",
            marginLeft: "150px",
          }}
        >
          Cadastrar no Exame
        </h2>

        <Form
          onSubmit={handleSubmit(onSubmit)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            alignItems: "center",
          }}
        >
          {/* Campo: Nome do colaborador */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              maxWidth: "700px",
            }}
          >
            <Form.Label
              style={{
                width: "30%",
                textAlign: "left",
                fontWeight: "500",
                fontSize: "18px",
                margin: 0,
              }}
            >
              Nome do colaborador
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Buscar colaborador ou Matrícula"
              {...register("colaborador", { required: true })}
              style={{
                width: "70%",
                height: "48px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                padding: "8px 12px",
              }}
            />
          </div>

          {/* Campo: Nome do Exame */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              maxWidth: "700px",
            }}
          >
            <Form.Label
              style={{
                width: "30%",
                textAlign: "left",
                fontWeight: "500",
                fontSize: "18px",
                margin: 0,
              }}
            >
              Nome do Exame
            </Form.Label>
            <Form.Control
              type="text"
              {...register("nomeExame", { required: true })}
              style={{
                width: "70%",
                height: "48px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                padding: "8px 12px",
              }}
            />
          </div>

          {/* Campo: Descrição */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              maxWidth: "700px",
            }}
          >
            <Form.Label
              style={{
                width: "30%",
                textAlign: "left",
                fontWeight: "500",
                fontSize: "18px",
                margin: 0,
              }}
            >
              Descrição
            </Form.Label>
            <Form.Control
              type="text"
              {...register("descricao", { required: true })}
              style={{
                width: "70%",
                height: "48px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                padding: "8px 12px",
              }}
            />
          </div>

          {/* Campo: Validade */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              maxWidth: "700px",
            }}
          >
            <Form.Label
              style={{
                width: "30%",
                textAlign: "left",
                fontWeight: "500",
                fontSize: "18px",
                margin: 0,
              }}
            >
              Validade (em meses)
            </Form.Label>
            <Form.Control
              type="number"
              {...register("validade", { required: true, min: 1 })}
              style={{
                width: "70%",
                height: "48px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                padding: "8px 12px",
              }}
            />
          </div>

          {/* Botão SALVAR */}
          <Button
            type="submit"
            style={{
              backgroundColor: "#15966B",
              border: "none",
              width: "180px",
              height: "48px",
              fontSize: "18px",
              marginTop: "40px",
            }}
          >
            SALVAR
          </Button>

          {/* Botão VOLTAR */}
          <div style={{ marginTop: "30px" }}>
            <Button
              variant="link"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "500",
                fontSize: "18px",
              }}
              onClick={() => window.history.back()}
            >
              VOLTAR
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default CadastroExames;
