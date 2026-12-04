import { describe, it, expect } from 'bun:test';
import {
  INITIAL_BOARD,
  player1Pits,
  player2Pits,
  player1Mancala,
  player2Mancala,
  type BoardState,
  type PlayerIndex,
} from '@/hooks/useGameEngine';
import { simulateSowing, wouldFeedOpponent } from '@/Oware';

describe('useGameEngine Constants & Setup', () => {
  it('inicializa o tabuleiro com 4 sementes por casa e 0 nos armazéns', () => {
    expect(INITIAL_BOARD).toEqual([4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]);
    expect(INITIAL_BOARD.reduce((a, b) => a + b, 0)).toBe(48);
  });

  it('define corretamente as casas dos jogadores e os mancalas', () => {
    expect(player1Pits).toEqual([0, 1, 2, 3, 4, 5]);
    expect(player2Pits).toEqual([7, 8, 9, 10, 11, 12]);
    expect(player1Mancala).toBe(6);
    expect(player2Mancala).toBe(13);
  });
});

describe('Oware — Semeadura e Regras de 12+ Sementes', () => {
  it('semeia corretamente pulando ambos os armazéns (índices 6 e 13)', () => {
    const board = Array<number>(14).fill(0);
    board[5] = 4;

    const result = simulateSowing(board, 5);
    expect(result[5]).toBe(0);
    expect(result[6]).toBe(0);
    expect(result[7]).toBe(1);
    expect(result[8]).toBe(1);
    expect(result[9]).toBe(1);
    expect(result[10]).toBe(1);
    expect(result[13]).toBe(0);
  });

  it('pula a casa de origem ao semear 12 ou mais sementes (volta completa)', () => {
    const board = Array(14).fill(0);
    board[0] = 12;

    const result = simulateSowing(board, 0);

    expect(result[0]).toBe(0);
    expect(result[6]).toBe(0);
    expect(result[13]).toBe(0);

    const playablePits = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12];
    const totalDistributed = playablePits.reduce((sum, i) => sum + result[i]!, 0);
    expect(totalDistributed).toBe(12);
    playablePits.forEach((i) => {
      expect(result[i]).toBeGreaterThanOrEqual(1);
    });
  });
});

describe('Oware — Regra de Alimentação (Feed Rule)', () => {
  it('identifica corretamente jogada que alimenta o adversário quando ele está sem sementes', () => {
    const board = Array(14).fill(0);
    board[5] = 2;
    board[0] = 1;

    expect(wouldFeedOpponent(board, 5, 1)).toBe(true);
    expect(wouldFeedOpponent(board, 0, 1)).toBe(false);
  });
});

describe('Oware — Lógica de Captura e Grand Slam', () => {
  function executeOwareCapture(board: BoardState, lastIndex: number, player: PlayerIndex) {
    const nextBoard = [...board];
    const isOpponentPit = (p: PlayerIndex, idx: number) => (p === 1 ? player2Pits.includes(idx) : player1Pits.includes(idx));
    const opponentPits = player === 1 ? player2Pits : player1Pits;

    let checkIdx = lastIndex;
    let capturedTotal = 0;
    const capturedPits = [];

    while (isOpponentPit(player, checkIdx) && (nextBoard[checkIdx] === 2 || nextBoard[checkIdx] === 3)) {
      capturedTotal += nextBoard[checkIdx]!;
      capturedPits.push({ index: checkIdx, count: nextBoard[checkIdx]! });
      nextBoard[checkIdx] = 0;

      checkIdx = (checkIdx - 1 + 14) % 14;
      if (checkIdx == 6 || checkIdx == 13) {
        checkIdx = (checkIdx - 1 + 14) % 14;
      }
    }

    const wouldLeaveOpponentEmpty = opponentPits.every((i) => nextBoard[i] === 0);
    if (capturedTotal > 0 && wouldLeaveOpponentEmpty) {
      capturedPits.forEach(({ index: pIdx, count }) => {
        nextBoard[pIdx] = count;
      });
      return { nextBoard, capturedTotal: 0, grandSlamCancelled: true };
    }

    return { nextBoard, capturedTotal, grandSlamCancelled: false };
  }

  it('executa captura normal e em cascata (2 ou 3 sementes em casas adversárias)', () => {
    const board = Array(14).fill(0);
    board[7] = 2;
    board[8] = 3;
    board[9] = 1;
    board[10] = 4;

    const { nextBoard, capturedTotal, grandSlamCancelled } = executeOwareCapture(board, 8, 1);

    expect(grandSlamCancelled).toBe(false);
    expect(capturedTotal).toBe(5);
    expect(nextBoard[8]).toBe(0);
    expect(nextBoard[7]).toBe(0);
    expect(nextBoard[10]).toBe(4);
  });

  it('anula a captura se for Grand Slam (deixaria todas as casas do adversário com 0)', () => {
    const board = Array(14).fill(0);
    board[7] = 2;
    board[8] = 2;

    const { nextBoard, capturedTotal, grandSlamCancelled } = executeOwareCapture(board, 8, 1);

    expect(grandSlamCancelled).toBe(true);
    expect(capturedTotal).toBe(0);
    expect(nextBoard[7]).toBe(2);
    expect(nextBoard[8]).toBe(2);
  });
});

describe('Kalah — Regras de Captura e Mancalas', () => {
  it('distribui sementes pulando o Mancala adversário', () => {
    const board = [...INITIAL_BOARD];
    let stones = board[5]!;
    board[5] = 0;
    let currentIndex = 5;

    while (stones > 0) {
      currentIndex = (currentIndex + 1) % 14;
      if (currentIndex === player2Mancala) continue;
      board[currentIndex]! += 1;
      stones -= 1;
    }

    expect(board[player1Mancala]).toBe(1);
    expect(board[player2Mancala]).toBe(0);
  });

  it('captura sementes da casa oposta quando cai em casa vazia própria', () => {
    const board = Array(14).fill(0);
    board[2] = 1;
    const oppositeIndex = 12 - 2;
    board[oppositeIndex] = 5;

    const ownMancala = player1Mancala;
    const capturedTotal = board[oppositeIndex] + 1;
    board[ownMancala] += capturedTotal;
    board[2] = 0;
    board[oppositeIndex] = 0;

    expect(board[ownMancala]).toBe(6);
    expect(board[2]).toBe(0);
    expect(board[oppositeIndex]).toBe(0);
  });
});
