interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
}

interface Comentario {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

// funcao generica: funciona com qualquer tipo T
async function fetchDados<T>(url: string): Promise<T> {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`Erro: ${resposta.status} ${resposta.statusText}`);
  }
  return resposta.json() as Promise<T>;
}

async function fetchLista<T>(url: string): Promise<T[]> {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`Erro: ${resposta.status}`);
  }
  return resposta.json() as Promise<T[]>;
}

async function main() {
  const post = await fetchDados<Post>("https://jsonplaceholder.typicode.com/posts/1");
  console.log("Post:", post.title);

  const usuario = await fetchDados<Usuario>("https://jsonplaceholder.typicode.com/users/1");
  console.log("Usuario:", usuario.name, "-", usuario.email);

  const comentarios = await fetchLista<Comentario>(
    "https://jsonplaceholder.typicode.com/comments?postId=1"
  );
  console.log(`${comentarios.length} comentarios encontrados`);
  console.log("Primeiro:", comentarios[0].name);
}

main().catch(console.error);
