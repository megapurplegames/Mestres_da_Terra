# Mestres da Terra — Prévia 69

Esta é a versão mais recente da lógica e da interface do jogo publicada na Biblioteca em 20/12/2026. O HTML original tem 29.703.660 bytes e foi dividido em partes para permitir sua publicação neste repositório sem alterar nenhum byte do jogo.

## Windows
Execute `Abrir_Jogo_Previa_69.bat`. O script reúne as 37 partes no arquivo `Mestres_da_Terra_3.51_previa_69.html`, confere o tamanho e abre o jogo no navegador.

## Linux / macOS
Na raiz do repositório, execute:

```sh
cat Mestres_da_Terra_3.51_previa_69_parts/part-*.binpart > Mestres_da_Terra_3.51_previa_69.html
```

Depois, abra o HTML em um navegador.

## Integridade
- Arquivo reconstruído: `Mestres_da_Terra_3.51_previa_69.html`
- Tamanho esperado: `29.703.660 bytes`
- SHA-256 esperado: `d518b42994844cedb687aa78550b15e8f0a4d5e210419830bc8db7dca2f2429d`

A distribuição PWA otimizada da Fase 70 continua disponível como pacote separado na Biblioteca. Este repositório mantém a fonte jogável do projeto.

## Validação automática

O GitHub Actions executa `.github/workflows/verify-preview.yml` em alterações na branch principal e em pull requests.

A rotina:
- Confere a presença exata das 37 partes da Prévia 69.
- Reconstrói o HTML e verifica tamanho e SHA-256.
- Verifica a estrutura HTML básica e a sintaxe dos scripts JavaScript inline.
- Executa `tests/engine-smoke-test.cjs`: simulações determinísticas com oito bots, verificações de invariantes e teste de estresse com 50 partidas de cinco temporadas.
- Publica o HTML reconstruído como artefato temporário de CI por 3 dias.

Para executar localmente após reconstruir o HTML, use Node.js 22 ou superior:

```sh
node tests/engine-smoke-test.cjs Mestres_da_Terra_3.51_previa_69.html
```

Os testes do motor não substituem testes de interface e gameplay em navegador. A distribuição jogável original permanece inalterada.
