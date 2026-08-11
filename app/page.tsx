import type { ReactNode } from "react";
import FormSection from "./components/FormSection";
import InputField from "./components/Input";
import CheckboxField from "./components/Checkbox";
import SelectField from "./components/Select";
import TextAreaField from "./components/TextArea";


export default function Home() {
  const estados: string[] = [
  "Rio de Janeiro", "São Paulo", "Minas Gerais", "Bahia",
  "Espírito Santo", "Rio Grande do Sul", "Maranhão", "Acre",
  "Amazonas", "Pará", "Amapá", "Rondônia", "Roraima",
  "Tocantins", "Piauí", "Ceará", "Rio Grande do Norte",
  "Paraíba", "Pernambuco", "Alagoas", "Sergipe", "Goiás",
  "Mato Grosso", "Mato Grosso do Sul", "Distrito Federal",
  "Paraná", "Santa Catarina",
];

const cargos: string[] = ["Gerência", "Administração", "Recepção", "Jurídico"];

const areas: string[] = ["Computação", "Biologia", "Meio Ambiente", "Engenharia", "História"];

   return (
    <div className="page-shell">
      <form className="form-card">
        <FormSection title="Dados Pessoais">
          <InputField label="Nome" id="nome" placeholder="Seu nome completo" />
          <InputField label="Endereco" id="endereco" placeholder="Rua, numero" />
          <InputField label="Cidade" id="cidade" placeholder="Sua cidade" />
          <SelectField label="Estado" id="estado" options={estados} />
        </FormSection>

        <FormSection title="Dados Profissionais">
          <SelectField label="Natureza do Cargo" id="cargo" options={cargos} />

          <div className="form-group">
            <p>Área de Interesse:</p>
            {areas.map((area) => (
              <CheckboxField
                key={area}
                id={area.toLowerCase().replace(/\s+/g, "-")}
                label={area}
              />
            ))}
          </div>

          <TextAreaField
            label="Mini Currículo"
            id="bio"
            placeholder="Fale um pouco sobre você..."
          />
        </FormSection>

        <div className="botoes">
          <button type="submit">Enviar</button>
          <button type="reset">Limpar</button>
        </div>
      </form>
    </div>
  );
}


