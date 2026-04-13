import React from 'react'

async function getPage(slug: string) {
  if (!slug) return null

  const serverURL = process.env.NEXT_PUBLIC_SERVER_URL

  const res = await fetch(
    `${serverURL}/api/pages?where[slug][equals]=${slug}`,
    { cache: 'no-store' }
  )

  if (!res.ok) {
    throw new Error(`Error cargando página: ${res.status}`)
  }

  const data = await res.json()
  return data?.docs?.[0] || null
}

export default async function Page({ params }: any) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page || page.published === false) {
    return <div className="p-10 text-center">No disponible</div>
  }

  return (
    <main>
      {page.layout?.map((block: any, i: number) => {
        switch (block.blockType) {
          case 'hero': {
            const alignClass =
              block.layout?.align === 'left'
                ? 'items-start text-left'
                : 'items-center text-center'

            const heightClass =
              block.layout?.height === 'full'
                ? 'min-h-screen'
                : 'min-h-[80vh]'

            const backgroundStyle: any = {}

            if (block.design?.backgroundType === 'color') {
              backgroundStyle.background = block.design.backgroundColor
            }

            if (block.design?.backgroundType === 'gradient') {
              backgroundStyle.background =
                'linear-gradient(135deg, #0f172a, #2563eb, #3b82f6)'
            }

            if (
              block.design?.backgroundType === 'image' &&
              block.design?.backgroundImage?.url
            ) {
              backgroundStyle.backgroundImage = `url(${
                block.design.backgroundImage?.sizes?.hero?.url ||
                block.design.backgroundImage.url
              })`
              backgroundStyle.backgroundSize = 'cover'
              backgroundStyle.backgroundPosition = 'center'
            }

            return (
              <section
                key={i}
                className={`relative flex ${heightClass} text-white`}
                style={backgroundStyle}
              >
                {block.design?.overlay && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                )}

                <div
                  className={`relative z-10 flex flex-col justify-center px-6 w-full ${alignClass}`}
                >
                  <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
                      {block.content?.title}
                    </h1>

                    <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
                      {block.content?.subtitle}
                    </p>

                    {block.cta?.label && (
                      <div className="mt-8 flex flex-wrap gap-4 justify-center">
                        <a
                          href={block.cta.url}
                          className="btn btn-primary btn-lg shadow-xl hover:scale-105 transition"
                        >
                          {block.cta.label}
                        </a>

                        <a
                          href="#"
                          className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-black transition"
                        >
                          Ver más
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )
          }

          case 'text': {
            const alignClass =
              block.align === 'left' ? 'text-left' : 'text-center'

            const widthClass =
              block.width === 'lg' ? 'max-w-5xl' : 'max-w-3xl'

            const bgClass =
              block.background === 'gray'
                ? 'bg-base-200'
                : block.background === 'dark'
                ? 'bg-neutral text-white'
                : 'bg-base-100'

            const columnClass =
              block.columns === '2' ? 'md:grid md:grid-cols-2 gap-10' : ''

            return (
              <section key={i} className={`py-24 px-6 ${bgClass}`}>
                <div className={`${widthClass} mx-auto ${alignClass}`}>
                  {block.title && (
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">
                      {block.title}
                    </h2>
                  )}

                  <div
                    className={`space-y-6 text-lg leading-relaxed opacity-80 ${columnClass}`}
                  >
                    {block.content?.root?.children?.map(
                      (child: any, idx: number) => (
                        <p key={idx}>
                          {child.children?.map((c: any) => c.text).join('')}
                        </p>
                      )
                    )}
                  </div>
                </div>
              </section>
            )
          }

          case 'button': {
            return (
              <section
                key={i}
                className="py-24 text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
              >
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    ¿Listo para transformar tu plataforma?
                  </h2>

                  <p className="mb-8 opacity-90">
                    Empieza a construir experiencias dinámicas con una arquitectura moderna.
                  </p>

                  <a
                    href={block.url}
                    target={block.newTab ? '_blank' : '_self'}
                    className={`btn btn-lg shadow-xl
                      ${block.variant === 'primary' ? 'btn-primary' : ''}
                      ${block.variant === 'secondary' ? 'btn-secondary' : ''}
                      ${block.variant === 'outline' ? 'btn-outline border-white text-white' : ''}
                    `}
                  >
                    {block.label}
                  </a>
                </div>
              </section>
            )
          }

          default:
            return null
        }
      })}
    </main>
  )
}