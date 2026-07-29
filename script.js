const prompt = require('readline-sync');

let alunos = [];

console.log('=== Cadastro de Alunos ===');

for (let i = 0; i < 5; i++) {
  console.log(`\nAluno ${i + 1}:`);

  let nome = prompt.question('Nome: ');
  let nota = parseFloat(prompt.question('Nota (0 a 10): '));

  alunos.push({ nome: nome, nota: nota });
}

let opcao;

do {
  console.log('\n--- MENU ---');
  console.log('1 - Listar todos os alunos');
  console.log('2 - Mostrar aprovados');
  console.log('3 - Mostrar reprovados');
  console.log('4 - Procurar aluno pelo nome');
  console.log('5 - Encerrar');

  opcao = parseInt(prompt.question('Escolha uma opcao: '));

  switch (opcao) {
    case 1:
      console.log('\n--- Lista de Todos os Alunos ---');
      for (let i = 0; i < alunos.length; i++) {
        console.log(`${alunos[i].nome} - ${alunos[i].nota}`);
      }
      break;

    case 2:
      console.log('\n--- Alunos Aprovados ---');
      for (let i = 0; i < alunos.length; i++) {
        if (alunos[i].nota >= 7) {
          console.log(`${alunos[i].nome} - ${alunos[i].nota}`);
        }
      }
      break;

    case 3:
      console.log('\n--- Alunos Reprovados ---');
      for (let i = 0; i < alunos.length; i++) {
        if (alunos[i].nota >= 7) {
        } else {
          console.log(`${alunos[i].nome} - ${alunos[i].nota}`);
        }
      }
      break;

    case 4:
      let nomeBusca = prompt.question('\nDigite o nome do aluno: ');
      let encontrado = false;

      for (let i = 0; i < alunos.length; i++) {
        if (alunos[i].nome.toLowerCase() === nomeBusca.toLowerCase()) {
          encontrado = true;
          console.log('\nAluno encontrado!');
          console.log(`Nome: ${alunos[i].nome}`);
          console.log(`Nota: ${alunos[i].nota}`);

          let situacao;
          switch (true) {
            case alunos[i].nota >= 7:
              situacao = 'Aprovado';
              break;
            default:
              situacao = 'Reprovado';
          }

          console.log(`Situação: ${situacao}`);
          break;
        }
      }

      if (!encontrado) {
        console.log('Aluno não encontrado.');
      }
      break;

    case 5:
      console.log('Sistema encerrado.');
      break;

    default:
      console.log('Opção inválida! Tente novamente.');
  }
} while (opcao !== 5);
