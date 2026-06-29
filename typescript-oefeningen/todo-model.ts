type Categoria = "trabalho" | "estudo" | "pessoal" | "compras";

type Status = "aberta" | "em andamento" | "concluida";

interface Tarefa {
  id: number;
  titulo: string;
  descricao?: string;
  status: Status;
  categoria: Categoria;
  dataCriacao: string;
}

type ListaDeTarefas = Tarefa[];

const tarefas: ListaDeTarefas = [
  {
    id: 1,
    titulo: "Aprender TypeScript",
    descricao: "Estudar interfaces, types e union types",
    status: "em andamento",
    categoria: "estudo",
    dataCriacao: "2025-03-20",
  },
  {
    id: 2,
    titulo: "Fazer compras",
    status: "aberta",
    categoria: "compras",
    dataCriacao: "2025-03-21",
  },
  {
    id: 3,
    titulo: "Reuniao de projeto",
    descricao: "Discutir o andamento do projeto com a equipe",
    status: "concluida",
    categoria: "trabalho",
    dataCriacao: "2025-03-19",
  },
];

function filtrarPorStatus(lista: ListaDeTarefas, status: Status): ListaDeTarefas {
  return lista.filter((tarefa) => tarefa.status === status);
}

function adicionarTarefa(lista: ListaDeTarefas, novaTarefa: Tarefa): ListaDeTarefas {
  return [...lista, novaTarefa];
}

function atualizarStatus(lista: ListaDeTarefas, id: number, novoStatus: Status): ListaDeTarefas {
  return lista.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, status: novoStatus } : tarefa
  );
}

const tarefasAbertas = filtrarPorStatus(tarefas, "aberta");
console.log("Tarefas abertas:", tarefasAbertas);

const novaLista = adicionarTarefa(tarefas, {
  id: 4,
  titulo: "Praticar generics",
  status: "aberta",
  categoria: "estudo",
  dataCriacao: "2025-03-22",
});
console.log("Lista com nova tarefa:", novaLista);

const listaAtualizada = atualizarStatus(tarefas, 1, "concluida");
console.log("Lista atualizada:", listaAtualizada);
