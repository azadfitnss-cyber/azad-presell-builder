# AZAD Presell Builder

Aplicação Next.js para organizar e criar presells editoriais originais para campanhas de afiliados.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000.

## Variáveis de ambiente
Copie `.env.example` para `.env.local` e configure `GEMINI_API_KEY` no ambiente de servidor quando a integração Gemini for implementada. Nunca exponha a chave no navegador.

## Estado atual
Este repositório contém a base visual inicial. Autenticação, persistência, integração Gemini, importação de fontes, editor, publicação e métricas ainda precisam ser implementados e testados.

## Regras editoriais e de segurança
- Não copiar integralmente páginas protegidas.
- Não inventar benefícios, ingredientes, preços, depoimentos, estudos, garantias ou promessas médicas.
- Manter disclosure de afiliado claro.
- Não usar cloaking, redirecionamentos enganosos ou cliques invisíveis.
- Importar apenas materiais autorizados.
- Validar URLs e bloquear endereços locais/privados ao buscar conteúdo remoto.
- Toda peça deve passar por revisão humana antes da publicação.
