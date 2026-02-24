function gerarTudo() {
  const dominio = document.getElementById("tipoEmail").value;

  const palavras = [
    "user", "conta", "oficial", "real",
    "dev", "app", "tech", "nex",
    "web", "cloud", "digital"
  ];

  const base = palavras[Math.floor(Math.random() * palavras.length)];
  const numero = Math.floor(Math.random() * 9999);

  const email = base + numero + dominio;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*?";
  let senha = "";

  for (let i = 0; i < 14; i++) {
    senha += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  document.getElementById("email").innerText = email;
  document.getElementById("senha").innerText = senha;
}