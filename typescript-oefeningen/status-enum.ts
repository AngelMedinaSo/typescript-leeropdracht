// Enum com valores string
enum StatusPedido {
  Pendente = "PENDENTE",
  Processando = "PROCESSANDO",
  Enviado = "ENVIADO",
  Entregue = "ENTREGUE",
  Cancelado = "CANCELADO",
}

// Enum com valores numericos
enum Prioridade {
  Baixa = 1,
  Media = 2,
  Alta = 3,
  Urgente = 4,
}

enum DiaDaSemana {
  Segunda,
  Terca,
  Quarta,
  Quinta,
  Sexta,
  Sabado,
  Domingo,
}

interface Pedido {
  id: number;
  produto: string;
  status: StatusPedido;
  prioridade: Prioridade;
}

// Literal Type para metodo de pagamento
type MetodoPagamento = "cartao" | "boleto" | "pix" | "transferencia";

interface Transacao {
  id: number;
  valor: number;
  metodo: MetodoPagamento;
  status: StatusPedido;
}

const pedidos: Pedido[] = [
  { id: 1, produto: "Teclado Mecanico", status: StatusPedido.Enviado, prioridade: Prioridade.Media },
  { id: 2, produto: "Monitor 27'", status: StatusPedido.Processando, prioridade: Prioridade.Alta },
  { id: 3, produto: "Mouse Gamer", status: StatusPedido.Pendente, prioridade: Prioridade.Baixa },
  { id: 4, produto: "Headset", status: StatusPedido.Entregue, prioridade: Prioridade.Urgente },
];

function filtrarPorStatus(lista: Pedido[], status: StatusPedido): Pedido[] {
  return lista.filter((p) => p.status === status);
}

function descricaoStatus(status: StatusPedido): string {
  switch (status) {
    case StatusPedido.Pendente: return "Aguardando processamento";
    case StatusPedido.Processando: return "Em processamento";
    case StatusPedido.Enviado: return "A caminho do destino";
    case StatusPedido.Entregue: return "Entregue com sucesso";
    case StatusPedido.Cancelado: return "Pedido cancelado";
  }
}

function isDiaUtil(dia: DiaDaSemana): boolean {
  return dia !== DiaDaSemana.Sabado && dia !== DiaDaSemana.Domingo;
}

console.log("=== Pedidos Enviados ===");
filtrarPorStatus(pedidos, StatusPedido.Enviado).forEach((p) =>
  console.log(`- ${p.produto}: ${descricaoStatus(p.status)}`)
);

console.log("\n=== Todos os pedidos ===");
pedidos.forEach((p) =>
  console.log(`#${p.id} (${p.produto}): ${descricaoStatus(p.status)} | Prioridade: ${Prioridade[p.prioridade]}`)
);

console.log("\nSegunda e dia util?", isDiaUtil(DiaDaSemana.Segunda));
console.log("Sabado e dia util?", isDiaUtil(DiaDaSemana.Sabado));

const transacao: Transacao = { id: 1, valor: 299.99, metodo: "pix", status: StatusPedido.Processando };
console.log(`\nTransacao via ${transacao.metodo}: R$ ${transacao.valor} - ${descricaoStatus(transacao.status)}`);
