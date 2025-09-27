let symbols = ['🍎','🍌','🍒','🍇','🍊','🥝','🍉','🍍','🥥','🥑'];
let board = [];
let flipped = [];
let moves = 0;
let found = 0;
let timer = 0;
let interval;
let players = [];
let currentPlayer = 0;

function startGame() {
  // Resetar
  clearInterval(interval);
  timer = 0;
  moves = 0;
  found = 0;
  flipped = [];
  currentPlayer = 0;

  // Dificuldade
  let pairs = parseInt(document.getElementById('difficulty').value);
  let chosen = symbols.slice(0, pairs);
  board = [...chosen, ...chosen];
  board.sort(() => Math.random() - 0.5);

  // Jogadores
  let numPlayers = parseInt(document.getElementById('numPlayers').value);
  players = Array.from({length: numPlayers}, (_, i) => ({name: 'Jogador ' + (i+1), score: 0}));

  // Renderizar
  renderBoard(pairs * 2);
  renderPlayers();

  document.getElementById('moves').textContent = moves;
  document.getElementById('found').textContent = found;
  document.getElementById('timer').textContent = timer;

  interval = setInterval(() => {
    timer++;
    document.getElementById('timer').textContent = timer;
  }, 1000);
}

function renderBoard(total) {
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';
  boardEl.style.gridTemplateColumns = `repeat(${Math.sqrt(total)}, 1fr)`;

  board.forEach((symbol, i) => {
    let div = document.createElement('div');
    div.className = 'card hidden';
    div.textContent = symbol;
    div.dataset.index = i;
    div.onclick = () => flipCard(div, i);
    boardEl.appendChild(div);
  });
}

function renderPlayers() {
  const playersEl = document.getElementById('players');
  playersEl.innerHTML = '';
  players.forEach((p, i) => {
    let div = document.createElement('div');
    div.className = 'player';
    div.textContent = `${p.name}: ${p.score} ponto(s)` + (i === currentPlayer ? ' ← turno' : '');
    playersEl.appendChild(div);
  });
}

function flipCard(div, index) {
  if (!div.classList.contains('hidden') || flipped.length === 2) return;

  div.classList.remove('hidden');
  flipped.push({div, symbol: board[index]});

  if (flipped.length === 2) {
    moves++;
    document.getElementById('moves').textContent = moves;

    if (flipped[0].symbol === flipped[1].symbol) {
      found++;
      players[currentPlayer].score += 10;
      flipped = [];
      document.getElementById('found').textContent = found;
    } else {
      setTimeout(() => {
        flipped[0].div.classList.add('hidden');
        flipped[1].div.classList.add('hidden');
        flipped = [];
        currentPlayer = (currentPlayer + 1) % players.length;
        renderPlayers();
      }, 1000);
    }
    renderPlayers();
  }

  if (found === board.length / 2) {
    clearInterval(interval);
    let winner = players.reduce((a, b) => a.score > b.score ? a : b);
    alert(`Fim de jogo! Vencedor: ${winner.name} com ${winner.score} pontos.`);
  }
}