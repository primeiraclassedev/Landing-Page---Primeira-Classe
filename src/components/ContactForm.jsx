"use client";
import { useRef, useState } from "react";

function formatPhone(value) {
  let digits = value.replace(/\D/g, "").substring(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return digits.replace(/^(\d{2})(\d{1,4})$/, "($1) $2");
  if (digits.length <= 10) return digits.replace(/^(\d{2})(\d{4})(\d{1,4})$/, "($1) $2-$3");
  return digits.replace(/^(\d{2})(\d{5})(\d{1,4})$/, "($1) $2-$3");
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    projeto: "",
    mensagem: "",
    _honey: "",
  });

  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const successRef = useRef(null);

  const validators = {
    nome: (val) => val.trim().length >= 3,
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val),
    telefone: (val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length === 10 || digits.length === 11;
    },
    projeto: (val) => val !== "",
    mensagem: (val) => val.trim().length >= 10,
  };

  const getFieldClass = (field, baseClass = "form-control") => {
    if (!touched[field]) return baseClass;
    return `${baseClass} ${validators[field](formData[field]) ? "is-valid" : "is-invalid"}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const formattedValue = name === "telefone" ? formatPhone(value) : value;

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));

    if (value.trim() === "") {
      setTouched((prev) => ({ ...prev, [name]: false }));
    }
    if (status === "success") setStatus(null);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const allTouched = {
      nome: true,
      email: true,
      telefone: true,
      projeto: true,
      mensagem: true,
    };
    setTouched(allTouched);

    const isFormValid = Object.keys(validators).every((key) =>
      validators[key](formData[key])
    );

    if (!isFormValid) return;

    setIsLoading(true);

    try {
      const payload = new FormData();
      payload.append("_captcha", "false");
      payload.append("_template", "table");
      payload.append(
        "_subject",
        "Nova mensagem pelo site da Primeira Classe - Desenvolvimento de Sistemas"
      );
      payload.append("_honey", formData._honey);
      payload.append("nome", formData.nome);
      payload.append("email", formData.email);
      payload.append("telefone", formData.telefone);
      payload.append("projeto", formData.projeto);
      payload.append("mensagem", formData.mensagem);

      const response = await fetch(
        "https://formsubmit.co/ajax/primeiraclassedev@gmail.com",
        {
          method: "POST",
          body: payload,
          headers: { Accept: "application/json" },
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({
          nome: "",
          email: "",
          telefone: "",
          projeto: "",
          mensagem: "",
          _honey: "",
        });
        setTouched({});
        setTimeout(() => {
          successRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} id="contactForm" noValidate>
        <input
          type="text"
          name="_honey"
          value={formData._honey}
          onChange={handleChange}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="row g-4">
          <div className="col-md-6">
            <label htmlFor="nome" className="form-label">
              Nome completo <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={getFieldClass("nome")}
              id="nome"
              name="nome"
              placeholder="Ex.: Maria Pereira"
              autoComplete="name"
              value={formData.nome}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            <div className="invalid-feedback">Informe seu nome completo.</div>
          </div>

          <div className="col-md-6">
            <label htmlFor="email" className="form-label">
              E-mail corporativo <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className={getFieldClass("email")}
              id="email"
              name="email"
              placeholder="nome@empresa.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            <div className="invalid-feedback">Informe um e-mail válido.</div>
          </div>

          <div className="col-md-6">
            <label htmlFor="telefone" className="form-label">
              WhatsApp / Telefone <span className="text-danger">*</span>
            </label>
            <input
              type="tel"
              className={getFieldClass("telefone")}
              id="telefone"
              name="telefone"
              placeholder="(86) 99999-9999"
              autoComplete="tel"
              maxLength={15}
              value={formData.telefone}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            <div className="invalid-feedback">Informe um telefone válido.</div>
          </div>

          <div className="col-md-6">
            <label htmlFor="projeto" className="form-label">
              Tipo de projeto <span className="text-danger">*</span>
            </label>
            <select
              className={getFieldClass("projeto", "form-select")}
              id="projeto"
              name="projeto"
              value={formData.projeto}
              onChange={(e) => {
                handleChange(e);
                setTouched((prev) => ({ ...prev, projeto: true }));
              }}
              onBlur={handleBlur}
              required
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              <option value="Sistema Web">Sistema Web</option>
              <option value="Site Institucional">Site Institucional</option>
              <option value="Landing Page">Landing Page</option>
              <option value="Aplicativo Mobile">Aplicativo Mobile</option>
              <option value="API e Integrações">API e Integrações</option>
              <option value="Consultoria">Consultoria</option>
              <option value="Outro">Outro</option>
            </select>
            <div className="invalid-feedback">Selecione o tipo de projeto.</div>
          </div>

          <div className="col-12">
            <label htmlFor="mensagem" className="form-label">
              Mensagem / Briefing <span className="text-danger">*</span>
            </label>
            <textarea
              className={getFieldClass("mensagem")}
              id="mensagem"
              name="mensagem"
              rows={5}
              placeholder="Conte um pouco sobre sua ideia, objetivos e necessidades..."
              value={formData.mensagem}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            ></textarea>
            <div className="invalid-feedback">Descreva brevemente seu projeto.</div>
          </div>

          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary-custom btn-submit w-100"
              id="submitButton"
              disabled={isLoading}
            >
              {!isLoading ? (
                <>
                  <span className="button-text">Enviar solicitação</span>
                  <i className="bi bi-arrow-up-right button-icon ms-2"></i>
                </>
              ) : (
                <span className="button-loading">
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Enviando...
                </span>
              )}
            </button>
          </div>
        </div>
      </form>

      {status === "success" && (
        <div
          ref={successRef}
          className="alert alert-success mt-4"
          id="successMessage"
          role="alert"
        >
          <i className="bi bi-check-circle-fill me-2"></i>
          Solicitação enviada com sucesso! Em breve entraremos em contato.
        </div>
      )}

      {status === "error" && (
        <div className="alert alert-danger mt-4" id="errorMessage" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Ocorreu um erro ao enviar a mensagem. Tente novamente em instantes.
        </div>
      )}
    </>
  );
}