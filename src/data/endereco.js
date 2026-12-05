import { loja } from './loja.js'

const { logradouro, numero, bairro, cidade, uf } = loja.endereco

export const enderecoCompleto = `${logradouro}, ${numero} — ${bairro}, ${cidade}/${uf}`

// Usa o link oficial, se houver; senão, monta uma busca com o endereço.
export const linkMapa =
  loja.mapaUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto)}`
