import { useLayoutEffect } from 'react'

/**
 * Anima os elementos com `data-revelar` quando eles entram na tela.
 * Sem JavaScript, ou com "reduzir movimento" ligado, tudo fica visível.
 */
export function useRevelar() {
  // useLayoutEffect roda antes da pintura: evita o conteúdo "piscar".
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const elementos = document.querySelectorAll('[data-revelar]')
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue
          entrada.target.dataset.visivel = 'true'
          observador.unobserve(entrada.target) // anima uma vez só
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    )

    for (const elemento of elementos) {
      elemento.dataset.visivel = 'false'
      observador.observe(elemento)
    }

    return () => {
      observador.disconnect()
      for (const elemento of elementos) delete elemento.dataset.visivel
    }
  }, [])
}
