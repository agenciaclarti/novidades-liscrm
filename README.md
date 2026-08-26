# Novidades do Lis CRM

Site estático do caderno público de atualizações do Lis CRM, preparado para o domínio
`https://novidades.liscrm.com.br` e para publicação pelo GitHub Pages.

O projeto usa somente HTML5, CSS3 e JavaScript Vanilla. Não existe etapa de build,
backend, banco de dados, CMS ou dependência de framework.

## Estrutura

```text
.
├── index.html                    # página inicial e lista cronológica
├── 404.html                      # página de erro do GitHub Pages
├── CNAME                         # domínio público do site
├── robots.txt
├── sitemap.xml
├── css/
│   └── styles.css                # tokens, componentes e responsividade
├── js/
│   └── main.js                   # menu mobile e melhorias progressivas
├── assets/
│   ├── logo/
│   │   └── lis-logo.png
│   └── images/                   # screenshots das próximas releases
└── atualizacoes/
    └── v21-08-26.html             # primeira publicação oficial
```

A primeira publicação oficial apresenta a nova funcionalidade de Retenção de Clientes
na versão `v21.08.26`, marco que inaugura a fase de Inteligência do Lis CRM.

## Executar localmente

Como todos os caminhos são relativos, o site pode ser aberto diretamente pelo
`index.html`. Para simular melhor o comportamento publicado, prefira um servidor local:

```bash
python -m http.server 8000
```

No Windows, se `python` não estiver disponível como comando:

```bash
py -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador. Pare o servidor com `Ctrl+C`.

Para conferir metadados básicos, IDs duplicados e caminhos locais antes de publicar:

```bash
node scripts/validate-site.mjs
```

## Como publicar uma nova atualização

1. Duplique uma página existente dentro de `atualizacoes/`.
2. Renomeie o arquivo usando o padrão `vDD-MM-AA.html`, por exemplo
   `v30-08-26.html`.
3. Atualize o `<title>`, a meta description, a URL canonical, os dados Open Graph,
   versão, data, categoria, título, resumo e conteúdo da página.
4. No `index.html`, copie um card de atualização, ajuste as informações e posicione o
   novo card antes dos anteriores.
5. Atualize o menu “Atualizações recentes” no `index.html` e em cada página de release.
   Use `aria-current="page"` somente na versão aberta.
6. Se houver imagens, salve-as em uma subpasta de `assets/images/` e use caminhos
   relativos iniciados por `../assets/` nas páginas de atualização. Toda imagem precisa
   de texto alternativo (`alt`) ou `alt=""` quando for apenas decorativa.
7. Atualize os links de versão anterior/próxima no fim das páginas e inclua a nova URL
   no `sitemap.xml`.
8. Abra a home e a nova página localmente, teste os links, o menu e a leitura no celular.
9. Publique as alterações pelo fluxo normal do repositório.

Não remova a extensão `.html` das URLs. O GitHub Pages não oferece as regras de rewrite
que seriam necessárias para transformar essas páginas em URLs dinâmicas.

## Publicar com GitHub Pages

Este projeto foi preparado para publicação direta a partir da raiz, sem GitHub Actions:

1. Envie os arquivos para a branch principal do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch principal (normalmente `main`) e a pasta `/(root)`.
5. Salve e aguarde o endereço padrão `<conta>.github.io` ficar disponível.
6. Em **Custom domain**, informe `novidades.liscrm.com.br` e salve.
7. Depois que o certificado estiver disponível, habilite **Enforce HTTPS**.

O arquivo `.nojekyll` impede qualquer processamento desnecessário pelo Jekyll. O arquivo
`CNAME` já contém o domínio esperado e precisa continuar na raiz da fonte publicada.

Documentação oficial:

- [Configurar a fonte de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Gerenciar domínio personalizado](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Ativar HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Configurar `novidades.liscrm.com.br`

O domínio desejado é um subdomínio. No provedor DNS de `liscrm.com.br`, crie:

| Tipo | Nome/host | Destino |
| --- | --- | --- |
| `CNAME` | `novidades` | `<USUARIO-OU-ORGANIZACAO>.github.io` |

Substitua o valor entre `< >` pela conta que é dona do site no GitHub. O destino deve
ser somente o domínio `github.io`, sem `https://`, sem barras e sem o nome do
repositório. Exemplo: `liscrm.github.io`.

Para reduzir risco de tomada do subdomínio, configure e, se possível, verifique o
domínio na conta do GitHub antes de criar o registro DNS. Não use um registro curinga
(`*.liscrm.com.br`) para essa finalidade e remova registros conflitantes no host
`novidades`.

A propagação do DNS pode levar até 24 horas. Quando o GitHub reconhecer o domínio e
emitir o certificado, ative **Enforce HTTPS** em **Settings → Pages**.

## Caminhos e GitHub Pages

- A home usa caminhos como `./css/styles.css` e `./assets/...`.
- As páginas em `atualizacoes/` sobem um nível com `../css/...` e `../assets/...`.
- Não use caminhos locais do Windows nem caminhos iniciados por `/` para assets do
  projeto. Os caminhos relativos também mantêm o site funcional no endereço provisório
  do repositório antes da configuração do domínio.
- URLs absolutas são usadas apenas nos metadados públicos, canonical, Open Graph,
  `robots.txt` e `sitemap.xml`.

## Checklist antes de publicar

- Confirmar que não existem avisos ou textos provisórios nas páginas públicas.
- Confirmar data, versão, categoria e texto de todas as releases.
- Adicionar screenshots reais, se a publicação precisar deles.
- Conferir todos os links da home, menus laterais e paginação.
- Atualizar `sitemap.xml`.
- Confirmar o usuário ou organização que receberá o `CNAME` no DNS.
- Testar em 360, 390, 768, 1024 e 1366 pixels.
- Confirmar que não há dados privados ou informações internas nas publicações.
