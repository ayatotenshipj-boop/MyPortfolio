// Posts do blog/writeups. Placeholder por enquanto — estrutura pronta p/ posts.
// Quando houver post real, adicionar objeto aqui e o card vazio some.

export interface Post {
  title: string
  date: string
  tags: string[]
  link: string
}

export const posts: Post[] = []

export const emptyMessage = 'Os registros ainda estão sendo escritos.'
