window.addEventListener("DOMContentLoaded", function () {
  const dataAtendimento = document.getElementById("servicedata");
  const hoje = new Date();

  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  const dataMinima = `${ano}-${mes}-${dia}`;
  dataAtendimento.min = dataMinima;
});

function register() {
  const form = document.getElementById("formdata");

  const camposObrigatorios = {
    guardian: "Nome do tutor",
    telephone: "Telefone",
    address: "Endereço",
    servicedata: "Data do atendimento",
    petsname: "Nome do pet",
    mien: "Porte",
    age: "Idade",
  };

  const camposVazios = [];

  for (const campo in camposObrigatorios) {
    const valor = form[campo].value.trim();

    if (valor === "") {
      camposVazios.push(camposObrigatorios[campo]);
    }
  }

  if (camposVazios.length > 0) {
    alert(
      `Por favor, preencha os seguintes campos:\n\n- ${camposVazios.join(
        "\n- "
      )}`
    );
    return;
  }

  const dados = {
    guardian: form.guardian.value,
    telephone: form.telephone.value,
    address: form.address.value,
    servicedata: form.servicedata.value,
    petsname: form.petsname.value,
    mien: form.mien.value,
    age: form.age.value,
  };

  let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

  cadastros.push(dados);

  localStorage.setItem("cadastros", JSON.stringify(cadastros));

  alert("Cadastro realizado com sucesso!");
  form.reset();
}
