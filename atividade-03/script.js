const container = document.getElementById('cards');
const status = document.getElementById('status');

async function carregarUsuarios() {
  try {
    const resposta = await fetch('https://dummyjson.com/users?limit=0');
    if (!resposta.ok) throw new Error('Erro HTTP: ' + resposta.status);
    const dados = await resposta.json();
    const usuarios = dados.users
      .filter(usuario => usuario.age >= 18)
      .map(usuario => ({
        nome: usuario.firstName + ' ' + usuario.lastName,
        idade: usuario.age,
        email: usuario.email,
        cidade: usuario.address?.city || 'Não informado',
        empresa: usuario.company?.name || 'Não informado'
      }));
    container.replaceChildren();
    usuarios.forEach(usuario => {
      const card = document.createElement('div');
      card.className = 'card';
      const titulo = document.createElement('h3');
      titulo.textContent = usuario.nome;
      card.appendChild(titulo);
      const informacoes = [
        ['Idade', usuario.idade], ['E-mail', usuario.email],
        ['Cidade', usuario.cidade], ['Empresa', usuario.empresa]
      ];
      informacoes.forEach(([rotulo, valor]) => {
        const linha = document.createElement('p');
        linha.textContent = rotulo + ': ' + valor;
        card.appendChild(linha);
      });
      container.appendChild(card);
    });
    status.textContent = usuarios.length + ' usuários encontrados.';
  } catch (erro) {
    console.error('Erro ao carregar usuários:', erro);
    status.textContent = 'Não foi possível carregar os usuários.';
  }
}
carregarUsuarios();
