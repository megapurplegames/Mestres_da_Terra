#!/usr/bin/env node
'use strict';

// Extracts the pure game-data.js and engine.js UMD modules from the
// reconstructed single-file distribution, then exercises real game turns.
// No browser globals, network, third-party packages, or production edits needed.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const htmlPath = path.resolve(process.argv[2] || path.join(__dirname, '..', 'Mestres_da_Terra_3.51_previa_69.html'));
assert.ok(fs.existsSync(htmlPath), `HTML da distribuição não encontrado: ${htmlPath}`);
const html = fs.readFileSync(htmlPath, 'utf8');

const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .map(match => match[2]);
const dataSource = scripts.find(source => source.includes('MESTRES DA TERRA — game-data.js'));
const engineSource = scripts.find(source => source.includes('MESTRES DA TERRA — engine.js'));
assert.ok(dataSource, 'game-data.js inline não encontrado');
assert.ok(engineSource, 'engine.js inline não encontrado');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mestres-da-terra-engine-'));
try {
  const dataPath = path.join(tempDir, 'game-data.js');
  const enginePath = path.join(tempDir, 'engine.js');
  fs.writeFileSync(dataPath, dataSource, 'utf8');
  fs.writeFileSync(enginePath, engineSource, 'utf8');

  const DATA = require(dataPath);
  const MdT = require(enginePath);

  assert.ok(DATA && DATA.BALANCE, 'GAME_DATA carregado');
  assert.ok(Array.isArray(DATA.productIds) && DATA.productIds.length > 0, 'catálogo de produtos');
  for (const id of DATA.productIds) {
    assert.ok(DATA.products[id], `produto ${id} definido`);
    assert.ok(Number.isFinite(DATA.products[id].baseSell) && DATA.products[id].baseSell > 0, `preço base válido: ${id}`);
  }
  assert.equal(new Set(MdT.PUBLIC_ACTIONS).size, MdT.PUBLIC_ACTIONS.length, 'ações públicas sem duplicatas');

  function simulate(seed, totalSeasons) {
    const rng = MdT.mulberry32(seed);
    const seats = Array.from({ length: 8 }, (_, i) => ({ name: `Bot ${i + 1}`, role: 'bot' }));
    const game = MdT.createGame({ totalSeasons, seats }, rng);
    assert.equal(game.players.length, 8, 'partida mantém oito assentos');
    assert.ok(game.roundsThisSeason >= 3 && game.roundsThisSeason <= 4, 'temporada tem 3 ou 4 rodadas');
    assert.ok(
      Object.values(game.market).filter(value => value && typeof value === 'object' && 'sell' in value)
        .every(value => value.sell > 0 && value.processed > 0),
      'cotações de mercado positivas'
    );
    assert.equal(MdT.endTurn(game).ok, false, 'não encerra turno antes de rolar o dado');

    let turns = 0;
    const maxTurns = totalSeasons * 4 * 8 + 8;
    while (!game.gameOver && turns < maxTurns) {
      const result = MdT.botTurn(game);
      assert.ok(result && result.ok, `bot concluiu turno ${turns + 1}: ${result?.reason || 'sem resultado'}`);
      assert.ok(Number.isInteger(game.activePlayer) && game.activePlayer >= 0 && game.activePlayer < 8, 'jogador ativo válido');
      assert.ok(game.players.every(player => Number.isFinite(player.cash) && player.cash > -1e9), 'saldos finitos');
      assert.ok(
        game.players.every(player => player.inventory && Object.values(player.inventory).every(value => Number.isFinite(value) && value >= 0)),
        'inventários finitos e não negativos'
      );
      assert.ok(
        game.players.every(player => Object.values(player.productions).every(value => Number.isFinite(value) && value >= 0)),
        'produções finitas e não negativas'
      );
      turns++;
    }

    assert.equal(game.gameOver, true, `partida encerrou em ${turns} turnos`);
    assert.ok(game.players.every(player => Number.isFinite(player.finalScore)), 'pontuação final calculada');
    const scores = game.players.map(player => player.finalScore);
    return {
      seed,
      totalSeasons,
      turns,
      scoreMin: Math.min(...scores),
      scoreMax: Math.max(...scores)
    };
  }

  const simulations = [
    simulate(20261231, 1),
    simulate(314159, 3),
    simulate(271828, 5)
  ];
  const stressRuns = [];
  for (let seed = 1; seed <= 50; seed++) stressRuns.push(simulate(seed * 7919, 5));

  process.stdout.write(JSON.stringify({
    status: 'PASS',
    products: DATA.productIds.length,
    publicActions: MdT.PUBLIC_ACTIONS.length,
    simulations,
    stress: { simulations: stressRuns.length, turns: stressRuns.reduce((sum, run) => sum + run.turns, 0), seeds: [7919, 395950] }
  }, null, 2) + '\n');
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
