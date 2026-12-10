const form = document.querySelector('#form');
const lista = document.querySelector('#lista');
const resumo = document.querySelector('#resumo');
const CHAVE = 'agenda-estudos';

let tarefas = [];
try { tarefas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch {}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(tarefas)); } catch {}
  mostrar();
}

function mostrar() {
  lista.replaceChildren();
  tarefas.forEach((tarefa, i) => {
    const item = document.createElement('li');
    item.className = tarefa.feita ? 'feita' : '';

    const caixa = document.createElement('input');
    caixa.type = 'checkbox';
    caixa.checked = tarefa.feita;
    caixa.ariaLabel = 'Concluir ' + tarefa.titulo;
    caixa.onchange = () => { tarefa.feita = caixa.checked; salvar(); };

    const texto = document.createElement('span');
    texto.textContent = tarefa.titulo;
    if (tarefa.prazo) {
      const data = document.createElement('small');
      data.textContent = 'Prazo: ' + tarefa.prazo.split('-').reverse().join('/');
      texto.append(data);
    }

    const excluir = document.createElement('button');
    excluir.textContent = 'Excluir';
    excluir.onclick = () => { tarefas.splice(i, 1); salvar(); };

    item.append(caixa, texto, excluir);
    lista.append(item);
  });

  const pendentes = tarefas.filter(t => !t.feita).length;
  resumo.textContent = tarefas.length
    ? `Pendentes: ${pendentes} de ${tarefas.length}`
    : 'Nenhuma tarefa ainda. Adicione a primeira abaixo.';
}

form.onsubmit = (evento) => {
  evento.preventDefault();
  const titulo = form.querySelector('#titulo').value.trim();
  if (!titulo) return;
  tarefas.push({ titulo, prazo: form.querySelector('#prazo').value, feita: false });
  form.reset();
  salvar();
};

mostrar();
