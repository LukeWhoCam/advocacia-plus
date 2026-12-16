# Advocacia Plus

Modelo estático demonstrativo em português brasileiro. O escritório e os profissionais são fictícios. Abra `index.html` no navegador. Não há compilação, servidor obrigatório, banco de dados ou processamento de formulários.

## Arquivos

- `index.html` contém apresentação, escritório, equipe, áreas, galeria, perguntas, contatos e reserva para mapa.
- `paginas/direito-{civil,trabalhista,familia,empresarial}.html` contém as quatro especialidades, com perguntas próprias e links cruzados.
- `style.css` reúne cores, componentes, animações e regras responsivas.
- `script.js` controla submenu, demonstração do WhatsApp, animações e diálogo de fotografias.
- `images/` contém a foto do escritório, os dois retratos, a assinatura horizontal `logo.svg` e o símbolo `monograma.svg`. O ícone da aba é `favicon.svg` na raiz.
- Os dez ícones são SVGs incorporados ao HTML, extraídos dos glifos de Font Awesome Free 6.7.2 (© 2024 Fonticons, Inc.). A atribuição está no cabeçalho de cada arquivo. Preserve `fontawesome/LICENSE.txt` e a atribuição. Os SVGs incorporados seguem a [licença CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Personalização em uma cópia comercial

1. Preserve o modelo e crie uma cópia separada para cada cliente. Mantenha a demonstração identificada e bloqueada para indexação. Use acesso restrito na homologação.
2. No início de `style.css`, edite as variáveis de `:root`. Confira contraste em fundos, botões, foco e estados de interação. Adapte também as cores do SVG, que é um documento independente.
3. O cabeçalho e o rodapé são HTML estático repetido nas cinco páginas. Atualize links, nome, ano e marca conforme a seção de identidade visual. Use `images/` na inicial e `../images/` nas internas.
4. Revise apresentação, equipe, qualificações, especialidades, exemplos e perguntas com o escritório. Na cópia comercial, adapte as seis respostas institucionais (agendamento, documentos, modalidades, áreas, acompanhamento e canais) às práticas confirmadas e revise os avisos demonstrativos. As quatro páginas jurídicas têm duas perguntas cada. Preserve um H1 por página e a sequência H2 e H3. Ao renomear páginas ou IDs, corrija menu, cards, trilhas, rodapés e links cruzados. Ajuste `aria-current` em cada submenu.
5. Use somente fotografias autorizadas e sem informações confidenciais ou metadados de localização. Atualize `src`, `alt`, `width` e `height` em todas as ocorrências e também `href` e legenda na galeria. O diálogo usa o link da miniatura como original. Confira os recortes no computador e celular. Mantenha prioridade alta apenas na foto principal e carregamento tardio nas demais. Se houver imagens maiores, compare qualidade e tamanho de versões WebP ou AVIF antes de substituir. Evite duplicar arquivos idênticos.
6. Em `#contato`, substitua os exemplos pelo nome oficial, endereço público autorizado, número, complemento, bairro, CEP, cidade, UF, telefone, e-mail e horários confirmados. Adicione links `tel:` e `mailto:` somente com dados verificados. Não publique endereço residencial privado.

## Identidade visual

- Substitua `images/logo.svg` pela assinatura horizontal autorizada, com fundo transparente para uso sobre azul-marinho. O desenho atual tem proporção 510 × 100. Mantenha os links `.marca` e atualize o nome em `alt` nas dez ocorrências, além dos títulos internos dos SVGs. Se mudar a proporção, ajuste também `width` e `height` nos HTMLs. Em `:root` de `style.css`, defina `--largura-marca` e `--largura-marca-rodape`. A largura disponível limita ambas em telas pequenas.
- Substitua `images/monograma.svg` por um símbolo quadrado, sem fundo. Edite `--marca-agua` para mudar o arquivo ou use `none` para ocultá-lo. A decoração fica em `.hero-text::before`, sem foco nem cliques. A marca fica centralizada atrás do texto. Ajuste `--marca-agua-opacidade` (0.12), `--marca-agua-tamanho` (até 500 px no desktop) e `--marca-agua-posicao`. Até 768 px valem `--marca-agua-tamanho-celular` e `--marca-agua-posicao-celular`. Confira o contraste após trocar a arte ou o fundo.
- Atualize também `favicon.svg` com uma versão quadrada legível em 16 e 32 px, com fundo próprio. Os três SVGs são independentes e não carregam fontes externas. Para uma assinatura com tipografia fixa em todos os dispositivos, use uma arte autorizada com letras convertidas em curvas. Confira o favicon após limpar o cache da aba.

## Galeria e retratos

Em `#galeria .fotos`, mantenha apenas fotografias de ambientes. A sala do escritório é a única foto ampliável nesta versão. Fachada e ambientes internos usam blocos estáticos `.reserva-foto`, sem link ou foco. Para incluir uma foto aprovada, substitua o bloco correspondente por uma cópia do link da sala. Atualize o arquivo, as dimensões, o texto alternativo e a legenda, mantendo o ícone decorativo separado. Com duas ou mais fotos, os botões e as setas do teclado permitem navegar. Teste também Fechar, Escape e o retorno do foco.

Os retratos em `#equipe` usam WebP nas dimensões originais, 345 × 435 e 344 × 468.  Compare rosto, cores e detalhes em telas de diferentes densidades.

## Desempenho e auditoria local

O escritório usa três versões WebP com proporção 3:4 (480, 768 e 1224 px de largura). Na troca, atualize `src`, os descritores de largura de `srcset` e as dimensões nas duas ocorrências. Revise `sizes` se mudar a largura das colunas. A imagem principal tem `fetchpriority="high"`. A miniatura e os retratos usam `loading="lazy"`. O link da galeria aponta para a versão completa. A escolha do arquivo depende da tela, da densidade de pixels e do cache.

Para substituir um ícone, mantenha a classe `.icone`, a cor herdada, o atributo `aria-hidden="true"` para desenhos decorativos e o `viewBox` da arte. Ajuste a largura em em conforme a proporção do desenho com altura de 1em. Atualize também as páginas internas e os créditos aplicáveis. Não é preciso reativar as fontes.

O único script local é `script.js`, carregado com `defer`. As animações usam IntersectionObserver e respeitam movimento reduzido. As perguntas usam HTML nativo. A folha compartilhada permanece bloqueante para aplicar o layout desde a primeira pintura. Mantenha os arquivos-fonte legíveis e configure compressão de texto no servidor.

1. Para comparar auditorias, sirva apenas a pasta do projeto em loopback. Use um perfil limpo sem extensões, sem recarga automática do servidor e com a mesma versão do Lighthouse, dispositivo, limitação de rede e CPU. Faça três execuções por cenário com cache frio e compare medianas. Guarde o relatório JSON e o rastreamento fora do pacote público.
2. Em Rede, confira o iniciador, o tamanho transferido, a compressão e a resposta do documento. Compare os URLs de JavaScript com o HTML local. Separe scripts de extensão, ferramentas de desenvolvimento e recarga automática. Repita no perfil habitual alterando um fator por vez. Confira a imagem selecionada em `currentSrc` e qual elemento foi medido como LCP.
3. Em Performance, examine as pilhas das tarefas longas e dos recálculos de layout. No painel Application, teste o back/forward cache e anote os motivos por quadro. Verifique as diretivas HTTP reais do servidor antes de atribuir uma causa. Mantenha `noindex, nofollow` em toda auditoria desta demonstração.

## Contato e mapa

- **WhatsApp** — na cópia autorizada, troque o botão `#whatsapp-demo` por um link com classe `botao-whatsapp` e destino formado por `https://wa.me/` seguido de país, DDD e número, somente dígitos. Confirme o destinatário antes de liberar. Para mensagem inicial, use `?text=` e texto genérico codificado com `encodeURIComponent`. Remova o aviso e o manipulador de demonstração. Se abrir em nova aba, informe essa ação e use `rel="noopener noreferrer"`.
- **Google Maps** — valide o local com o cliente e revise privacidade e consentimento antes de carregar conteúdo de terceiros. Substitua o texto em `#mapa` por um link de localização ou pelo iframe oficial obtido em Compartilhar → Incorporar um mapa. Dê ao iframe título descritivo, largura de 100%, altura reservada e `loading="lazy"`. Mantenha o endereço legível fora do mapa e ofereça link de rota. Quando necessário, carregue apenas após consentimento.

## Domínio, hospedagem e SEO

1. Confirme titularidade e domínio preferido com o cliente. Na hospedagem estática, aponte o DNS conforme o provedor, preserve os registros de e-mail e habilite certificado HTTPS. Configure redirecionamentos permanentes para uma única versão de protocolo, host e página inicial. Teste a raiz, as quatro páginas e o retorno 404 para caminhos inexistentes. Ative compressão de texto e cache com revalidação para arquivos sem versão.
2. Escreva títulos e descrições exclusivos com informações comprovadas. Atualize `og:site_name`, `og:title`, `og:description`, tipo e idioma. No head de cada página inclua `link rel="canonical"` com `href` absoluto HTTPS da própria página final. Use a mesma URL em `og:url`. Defina `og:image` com imagem pública autorizada em URL absoluta e `og:image:alt` descritivo. Não aponte as quatro especialidades para a raiz como canônica.
3. Prepare `sitemap.xml` na raiz com `urlset` no namespace `http://www.sitemaps.org/schemas/sitemap/0.9`. Para cada página pública indexável, inclua um `url` com `loc` absoluto e canônico. Use `lastmod` só com datas reais de mudanças relevantes. Exclua âncoras, redirecionamentos, páginas privadas e demonstrações.
4. Prepare `robots.txt` na raiz do host, em texto UTF-8. Para um site inteiramente público use linhas separadas com `User-agent: *`, `Allow: /` e `Sitemap: ` seguido do endereço HTTPS completo do XML. Não bloqueie CSS, JS ou fontes. Bloquear o rastreamento pode impedir a leitura de noindex. Nenhum desses arquivos protege dados privados.
5. **Somente após aprovação formal da versão real**, confira se não restam informações fictícias. Remova apenas nessa cópia os avisos demonstrativos e a meta robots `noindex, nofollow` das páginas liberadas. Verifique também `X-Robots-Tag` no servidor e CDN. Mantenha o bloqueio nas versões de teste. Libere o site e os arquivos de rastreamento juntos, confira a resposta pública e limpe o cache se necessário.
6. No Search Console do titular, adicione a propriedade de domínio e valide pelo registro DNS indicado. Envie o sitemap e inspecione cada URL publicada, incluindo canônica, acesso e indexabilidade. Monitore erros e relatórios de experiência após haver dados. Não há garantia de indexação ou posição.

## SEO local

Use nome, endereço público, telefone e horários consistentes no site e no Perfil da Empresa no Google. Inclua município e estado naturalmente onde forem relevantes. Confirme elegibilidade, procure um perfil existente antes de criar outro, solicite acesso ao responsável e conclua a verificação oferecida pelo Google. Revise categoria, área atendida, endereço visível, horários especiais, site e fotos com o titular. Nunca crie perfil para a demonstração.

Quando aplicável, na página comercial que exibe os dados reais, inclua um bloco JSON-LD de tipo `application/ld+json` com `@context` igual a `https://schema.org` e `@type` igual a `LegalService`. Preencha apenas valores verificáveis.

| Campo | Origem |
| --- | --- |
| name, url, telephone | Nome oficial, URL canônica do escritório e telefone internacional |
| address | PostalAddress com streetAddress, addressLocality, addressRegion, postalCode e addressCountry |
| openingHoursSpecification | OpeningHoursSpecification por grupo de dias com dayOfWeek, opens e closes |
| image, logo | URLs absolutas de imagens públicas autorizadas |
| sameAs, hasMap | Perfis oficiais e link confirmado do mapa, se disponíveis |

Omita campos desconhecidos. Não crie avaliações, notas ou coordenadas fictícias. Confira a correspondência com o conteúdo visível e valide no Schema Markup Validator. Verifique recursos compatíveis no teste de resultados avançados do Google. A marcação não assegura destaque na busca.

## Checklist de entrega

- [ ] Aprovação da identidade, informações profissionais, textos, fotos, direitos de uso e privacidade.
- [ ] Enviar ao servidor somente HTML público, CSS, JS, favicon, imagens autorizadas, créditos e licença dos ícones e arquivos públicos de rastreamento. Excluir histórico do repositório, credenciais, contratos, processos, documentos pessoais, backups, logs e perfis de teste. Conferir o pacote final e desabilitar listagem de diretórios.
- [ ] Conferir as cinco páginas, links, âncoras, mapa, destinatários, favicon, console e rede sem recursos necessários ausentes.
- [ ] Validar de 320 px a desktop, zoom de 200%, teclado, toque, leitor de tela, foco visível, contraste e redução de movimento.
- [ ] Testar submenu, FAQ, ampliação, setas, Escape, retorno de foco e navegação sem JavaScript.
- [ ] Medir a versão hospedada em rede móvel, verificar carregamento da foto principal, deslocamentos de layout e tamanho transferido.
- [ ] Conferir HTTPS, redirecionamentos, canonical, Open Graph, dados locais, robots, sitemap e autorização para indexação. Guardar uma cópia segura para reversão.

Referências oficiais sobre [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Search Console](https://support.google.com/webmasters/answer/9008080), [Perfil da Empresa](https://support.google.com/business/answer/3038177) e [LegalService](https://schema.org/LegalService).
