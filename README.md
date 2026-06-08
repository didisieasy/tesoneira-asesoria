# Tesoneira Asesoría

Proxecto académico desenvolvido para un Traballo Fin de Máster (TFM). Web profesional e responsive para unha asesoría ficticia de orientación laboral e empregabilidade en Vimianzo e a Costa da Morte.

> **Importante:** Esta web é unha simulación académica. Non representa unha asesoría real nin envía datos a ningún servizo externo.

## Tecnoloxías

- [Next.js](https://nextjs.org/) 15 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Estrutura do proxecto

```
src/
├── app/
│   ├── globals.css      # Estilos globais e utilidades Tailwind
│   ├── layout.tsx       # Layout raíz con metadata SEO
│   └── page.tsx         # Páxina principal
└── components/
    ├── Header.tsx       # Cabeceira e navegación
    ├── Hero.tsx         # Sección hero principal
    ├── Services.tsx     # Servizos ofrecidos
    ├── Employability.tsx # Empregabilidade
    ├── Resources.tsx    # Recursos gratuítos
    ├── ChatPreview.tsx  # Asistente simulado
    ├── ContactForm.tsx  # Formulario de contacto simulado
    ├── AcademicNotice.tsx # Aviso académico
    └── Footer.tsx       # Pe de páxina
```

## Instrucións

### 1. Instalar dependencias

```bash
npm install
```

### 2. Executar en local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) no navegador.

### 3. Crear repositorio en GitHub

1. Entra en [https://github.com](https://github.com) e crea un repositorio novo chamado `tesoneira-asesoria`.
2. Non inicialices o repositorio con README (xa está incluído no proxecto).

### 4. Subir o proxecto

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin URL_DO_TEU_REPOSITORIO
git push -u origin main
```

Substitúe `URL_DO_TEU_REPOSITORIO` pola URL do teu repositorio de GitHub (por exemplo: `https://github.com/o-teu-usuario/tesoneira-asesoria.git`).

### 5. Despregar en Vercel

1. Entra en [https://vercel.com](https://vercel.com)
2. Crea unha conta gratuíta (podes usar a túa conta de GitHub)
3. Fai clic en **Add New Project** e importa o repositorio de GitHub
4. Vercel detectará automaticamente que é un proxecto **Next.js**
5. Preme **Deploy** sen cambiar a configuración predeterminada
6. Ao finalizar, recibirás unha URL gratuíta tipo: `https://tesoneira-asesoria.vercel.app`

### 6. Dominio propio (opcional)

**Non é necesario comprar un dominio.** A URL gratuíta de Vercel é suficiente para o TFM. Se no futuro quixeras un dominio personalizado, podes configuralo nas opcións do proxecto en Vercel.

## Scripts dispoñibles

| Comando        | Descrición                          |
|----------------|-------------------------------------|
| `npm run dev`  | Servidor de desenvolvemento         |
| `npm run build`| Compilación para produción          |
| `npm run start`| Servidor de produción               |
| `npm run lint` | Verificación de código con ESLint   |

## Características

- Deseño responsive (móbil, tablet e escritorio)
- Identidade visual galega con cores azul escuro e verde suave
- Formulario e chatbot simulados (sen backend real)
- Metadata SEO configurada
- Listo para despregar gratis en Vercel

## Licenza

Proxecto académico con fins educativos.
