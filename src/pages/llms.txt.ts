/**
 * /llms.txt: el resumen del sitio para buscadores con IA. El contenido lo
 * arma lib/llms.ts; aqui solo se sirve.
 */
import type { APIRoute } from 'astro'
import { marcas } from '../data/marcas'
import { productos } from '../data/productos'
import { llmsTxt } from '../lib/llms'

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('Astro.site no esta definido: revisa el campo `site` en astro.config.mjs')
  }
  return new Response(llmsTxt({ productos, marcas, sitio: site }), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
