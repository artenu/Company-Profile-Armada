// Adding an article = adding one file in this folder (PROJECT_CONTEXT §9).
const modules = import.meta.glob(['./*.js', '!./index.js'], { eager: true, import: 'default' })

export const news = Object.values(modules)
