import { useMemo, useState, useEffect, useEffectEvent } from 'react'
import './ChessGame.css'

type PieceType = 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king'
type PieceColor = 'w' | 'b'
type BoardCell = Piece | null
type Piece = {
  id: string
  type: PieceType
  color: PieceColor
}
type Position = {
  row: number
  col: number
}

type AIDifficulty = 'easy' | 'medium' | 'hard'
type TimeControl = 0 | 300 | 600

interface User {
  name: string
  email?: string
}

interface UserStats {
  gamesPlayed: number
  wins: number
  losses: number
  draws: number
  movesMade: number
}

const DEFAULT_STATS: UserStats = {
  gamesPlayed: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  movesMade: 0,
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

const PIECE_VALUES: Record<PieceType, number> = {
  pawn: 10,
  knight: 30,
  bishop: 30,
  rook: 50,
  queen: 90,
  king: 1000,
}

// Positional values (Piece-Square Tables) for Black AI evaluation
const PST: Record<PieceType, number[][]> = {
  pawn: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [5, 10, 10,-20,-20, 10, 10,  5],
    [1,  2,  4,  8,  8,  4,  2,  1],
    [0,  0,  4, 10, 10,  4,  0,  0],
    [0,  0,  6, 12, 12,  6,  0,  0],
    [1, -1, -2,  0,  0, -2, -1,  1],
    [1,  2,  2, -4, -4,  2,  2,  1],
    [0,  0,  0,  0,  0,  0,  0,  0]
  ],
  knight: [
    [-5, -4, -3, -3, -3, -3, -4, -5],
    [-4, -2,  0,  0,  0,  0, -2, -4],
    [-3,  0,  2,  3,  3,  2,  0, -3],
    [-3,  1,  3,  4,  4,  3,  1, -3],
    [-3,  0,  3,  4,  4,  3,  0, -3],
    [-3,  1,  2,  3,  3,  2,  1, -3],
    [-4, -2,  0,  1,  1,  0, -2, -4],
    [-5, -4, -3, -3, -3, -3, -4, -5]
  ],
  bishop: [
    [-2, -1, -1, -1, -1, -1, -1, -2],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  2,  4,  4,  2,  0, -1],
    [-1,  2,  2,  4,  4,  2,  2, -1],
    [-1,  0,  4,  4,  4,  4,  0, -1],
    [-1,  4,  4,  4,  4,  4,  4, -1],
    [-1,  2,  0,  0,  0,  0,  2, -1],
    [-2, -1, -1, -1, -1, -1, -1, -2]
  ],
  rook: [
    [ 0,  0,  0,  0,  0,  0,  0,  0],
    [ 1,  2,  2,  2,  2,  2,  2,  1],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [ 0,  0,  0,  2,  2,  1,  0,  0]
  ],
  queen: [
    [-2, -1, -1, -0.5, -0.5, -1, -1, -2],
    [-1,  0,  0,  0,  0,  0,  0, -1],
    [-1,  0,  1,  1,  1,  1,  0, -1],
    [-0.5, 0, 1,  1,  1,  1,  0, -0.5],
    [ 0,  0,  1,  1,  1,  1,  0,  0],
    [-1,  1,  1,  1,  1,  1,  0, -1],
    [-1,  0,  1,  0,  0,  0,  0, -1],
    [-2, -1, -1, -0.5, -0.5, -1, -1, -2]
  ],
  king: [
    [-3, -4, -4, -5, -5, -4, -4, -3],
    [-3, -4, -4, -5, -5, -4, -4, -3],
    [-3, -4, -4, -5, -5, -4, -4, -3],
    [-3, -4, -4, -5, -5, -4, -4, -3],
    [-2, -3, -3, -4, -4, -3, -3, -2],
    [-1, -2, -2, -2, -2, -2, -2, -1],
    [ 2,  2,  0,  0,  0,  0,  2,  2],
    [ 2,  3,  1,  0,  0,  1,  3,  2]
  ]
}


const PIECE_SYMBOLS: Record<PieceColor, Record<PieceType, string>> = {
  w: {
    pawn: '♙',
    rook: '♖',
    knight: '♘',
    bishop: '♗',
    queen: '♕',
    king: '♔',
  },
  b: {
    pawn: '♟',
    rook: '♜',
    knight: '♞',
    bishop: '♝',
    queen: '♛',
    king: '♚',
  },
}

const playSound = (type: 'move' | 'capture' | 'win' | 'check' | 'click') => {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const now = ctx.currentTime
    if (type === 'move') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.08)
      gain.gain.setValueAtTime(0.15, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08)
      osc.start(now)
      osc.stop(now + 0.08)
    } else if (type === 'capture') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(220, now)
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.12)
      gain.gain.setValueAtTime(0.25, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12)
      osc.start(now)
      osc.stop(now + 0.12)
    } else if (type === 'win') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.setValueAtTime(554.37, now + 0.1)
      osc.frequency.setValueAtTime(659.25, now + 0.2)
      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
      osc.start(now)
      osc.stop(now + 0.4)
    } else if (type === 'check') {
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(580, now)
      osc.frequency.linearRampToValueAtTime(290, now + 0.15)
      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15)
      osc.start(now)
      osc.stop(now + 0.15)
    } else if (type === 'click') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(450, now)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.04)
      osc.start(now)
      osc.stop(now + 0.04)
    }
  } catch {
    // Ignore browser audio restrictions
  }
}

const createInitialBoard = (): BoardCell[][] => {
  const board: BoardCell[][] = Array.from({ length: 8 }, () => Array(8).fill(null))
  const backRank: PieceType[] = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook']

  for (let col = 0; col < 8; col += 1) {
    board[0][col] = { id: `b-${backRank[col]}-${col}`, type: backRank[col], color: 'b' }
    board[1][col] = { id: `b-pawn-${col}`, type: 'pawn', color: 'b' }
    board[6][col] = { id: `w-pawn-${col}`, type: 'pawn', color: 'w' }
    board[7][col] = { id: `w-${backRank[col]}-${col}`, type: backRank[col], color: 'w' }
  }

  return board
}

const isInsideBoard = (row: number, col: number) => row >= 0 && row < 8 && col >= 0 && col < 8

const squareToNotation = ({ row, col }: Position) => `${FILES[col]}${8 - row}`

const getPieceAt = (board: BoardCell[][], position: Position) => board[position.row]?.[position.col] ?? null

const getSlidingMoves = (
  board: BoardCell[][],
  start: Position,
  directions: Position[],
  color: PieceColor,
) => {
  const moves: Position[] = []

  for (const direction of directions) {
    let row = start.row + direction.row
    let col = start.col + direction.col

    while (isInsideBoard(row, col)) {
      const candidate = board[row][col]

      if (!candidate) {
        moves.push({ row, col })
      } else {
        if (candidate.color !== color) {
          moves.push({ row, col })
        }
        break
      }

      row += direction.row
      col += direction.col
    }
  }

  return moves
}

const getLegalMoves = (board: BoardCell[][], start: Position): Position[] => {
  const piece = getPieceAt(board, start)

  if (!piece) {
    return []
  }

  const { color, type } = piece
  const moves: Position[] = []

  if (type === 'pawn') {
    const direction = color === 'w' ? -1 : 1
    const startRow = color === 'w' ? 6 : 1
    const oneStepRow = start.row + direction

    if (isInsideBoard(oneStepRow, start.col) && !board[oneStepRow][start.col]) {
      moves.push({ row: oneStepRow, col: start.col })

      const twoStepRow = start.row + direction * 2
      if (start.row === startRow && !board[twoStepRow][start.col]) {
        moves.push({ row: twoStepRow, col: start.col })
      }
    }

    for (const colOffset of [-1, 1]) {
      const row = start.row + direction
      const col = start.col + colOffset

      if (!isInsideBoard(row, col)) {
        continue
      }

      const target = board[row][col]
      if (target && target.color !== color) {
        moves.push({ row, col })
      }
    }

    return moves
  }

  if (type === 'rook') {
    return getSlidingMoves(board, start, [{ row: 1, col: 0 }, { row: -1, col: 0 }, { row: 0, col: 1 }, { row: 0, col: -1 }], color)
  }

  if (type === 'bishop') {
    return getSlidingMoves(board, start, [{ row: 1, col: 1 }, { row: 1, col: -1 }, { row: -1, col: 1 }, { row: -1, col: -1 }], color)
  }

  if (type === 'queen') {
    return getSlidingMoves(board, start, [
      { row: 1, col: 0 },
      { row: -1, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: -1 },
      { row: 1, col: 1 },
      { row: 1, col: -1 },
      { row: -1, col: 1 },
      { row: -1, col: -1 },
    ], color)
  }

  if (type === 'knight') {
    const offsets = [
      { row: -2, col: -1 },
      { row: -2, col: 1 },
      { row: -1, col: -2 },
      { row: -1, col: 2 },
      { row: 1, col: -2 },
      { row: 1, col: 2 },
      { row: 2, col: -1 },
      { row: 2, col: 1 },
    ]

    for (const offset of offsets) {
      const row = start.row + offset.row
      const col = start.col + offset.col

      if (!isInsideBoard(row, col)) {
        continue
      }

      const target = board[row][col]
      if (!target || target.color !== color) {
        moves.push({ row, col })
      }
    }

    return moves
  }

  if (type === 'king') {
    const offsets = [
      { row: -1, col: -1 },
      { row: -1, col: 0 },
      { row: -1, col: 1 },
      { row: 0, col: -1 },
      { row: 0, col: 1 },
      { row: 1, col: -1 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
    ]

    for (const offset of offsets) {
      const row = start.row + offset.row
      const col = start.col + offset.col

      if (!isInsideBoard(row, col)) {
        continue
      }

      const target = board[row][col]
      if (!target || target.color !== color) {
        moves.push({ row, col })
      }
    }
  }

  return moves
}

const loadStats = (name: string): UserStats => {
  const savedStats = localStorage.getItem(`chess_user_stats_${name}`)
  return savedStats ? JSON.parse(savedStats) : DEFAULT_STATS
}

function ChessGame() {
  type OpponentType = 'human' | 'computer'

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('chess_user')
    return saved ? JSON.parse(saved) : null
  })
  const [stats, setStats] = useState<UserStats>(() => {
    const savedUser = localStorage.getItem('chess_user')
    return savedUser ? loadStats(JSON.parse(savedUser).name) : DEFAULT_STATS
  })

  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')

  const [board, setBoard] = useState<BoardCell[][]>(() => createInitialBoard())
  const [historyStack, setHistoryStack] = useState<Array<{ board: BoardCell[][]; turn: PieceColor; moveHistory: string[] }>>([])
  const [selected, setSelected] = useState<Position | null>(null)
  const [turn, setTurn] = useState<PieceColor>('w')
  const [moveHistory, setMoveHistory] = useState<string[]>([])
  const [opponent, setOpponent] = useState<OpponentType | null>(null)
  const [aiDifficulty, setAiDifficulty] = useState<AIDifficulty>('medium')
  const [timeControl, setTimeControl] = useState<TimeControl>(300)
  const [whiteTime, setWhiteTime] = useState<number>(300)
  const [blackTime, setBlackTime] = useState<number>(300)
  const [winner, setWinner] = useState<string | null>(null)
  const [capturedWhite, setCapturedWhite] = useState<PieceType[]>([])
  const [capturedBlack, setCapturedBlack] = useState<PieceType[]>([])
  const [lastMove, setLastMove] = useState<{ from: Position; to: Position } | null>(null)
  const [isFlipped, setIsFlipped] = useState<boolean>(false)
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true)
  const [promotionPending, setPromotionPending] = useState<{ from: Position; to: Position; color: PieceColor } | null>(null)

  // Persist the signed-in user (stats are loaded in handleSignIn)
  useEffect(() => {
    if (user) {
      localStorage.setItem('chess_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('chess_user')
    }
  }, [user])

  // Functional updates, so a move and a win recorded together both count
  const recordMove = () => {
    setStats((prev) => ({ ...prev, movesMade: prev.movesMade + 1 }))
  }

  const recordGameResult = (gameWinnerColor: 'w' | 'b') => {
    const isPlayerWin = gameWinnerColor === 'w'
    setStats((prev) => ({
      ...prev,
      gamesPlayed: prev.gamesPlayed + 1,
      wins: isPlayerWin ? prev.wins + 1 : prev.wins,
      losses: isPlayerWin ? prev.losses : prev.losses + 1,
    }))
  }

  // Runs when a player's clock reaches zero. As an effect event it always sees the latest state.
  const handleTimeout = useEffectEvent((loser: PieceColor) => {
    setWinner(loser === 'w' ? 'Black Wins on Time!' : 'White Wins on Time!')
    if (soundEnabled) playSound('win')
    recordGameResult(loser === 'w' ? 'b' : 'w')
  })

  // Chess clock: count the side to move down once a second
  useEffect(() => {
    if (!opponent || winner || timeControl === 0) return

    const remaining = turn === 'w' ? whiteTime : blackTime
    const setTime = turn === 'w' ? setWhiteTime : setBlackTime
    const timer = setTimeout(() => {
      if (remaining <= 1) {
        setTime(0)
        handleTimeout(turn)
      } else {
        setTime(remaining - 1)
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [opponent, turn, winner, timeControl, whiteTime, blackTime])

  // Save the signed-in player's stats whenever they change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`chess_user_stats_${user.name}`, JSON.stringify(stats))
    }
  }, [user, stats])

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    if (!authName.trim()) return
    const newUser: User = { name: authName.trim(), email: authEmail.trim() || undefined }
    setUser(newUser)
    setStats(loadStats(newUser.name))
    if (soundEnabled) playSound('click')
  }

  const handleSignOut = () => {
    setUser(null)
    setOpponent(null)
    if (soundEnabled) playSound('click')
  }

  const legalMoves = useMemo(() => {
    if (!selected || winner || promotionPending) {
      return []
    }

    return getLegalMoves(board, selected)
  }, [board, selected, winner, promotionPending])

  const applyMove = (currentBoard: BoardCell[][], from: Position, to: Position, promoteTo: PieceType = 'queen') => {
    const nextBoard = currentBoard.map((boardRow) => [...boardRow])
    const movingPiece = nextBoard[from.row][from.col]

    if (!movingPiece) {
      return currentBoard
    }

    // Pawn Promotion Check
    const isPromotion = movingPiece.type === 'pawn' && (to.row === 0 || to.row === 7)
    const finalPiece: Piece = isPromotion
      ? { ...movingPiece, type: promoteTo }
      : movingPiece

    nextBoard[from.row][from.col] = null
    nextBoard[to.row][to.col] = finalPiece
    return nextBoard
  }

  const evaluateBoard = (currentBoard: BoardCell[][]) => {
    let score = 0
    currentBoard.forEach((row, rowIndex) => {
      row.forEach((piece, colIndex) => {
        if (piece) {
          const val = PIECE_VALUES[piece.type]
          const pstRow = piece.color === 'b' ? rowIndex : 7 - rowIndex
          const pstCol = piece.color === 'b' ? colIndex : 7 - colIndex
          const posVal = PST[piece.type][pstRow][pstCol]

          if (piece.color === 'b') {
            score += val + posVal
          } else {
            score -= val + posVal
          }
        }
      })
    })
    return score
  }

  const minimax = (
    currentBoard: BoardCell[][],
    depth: number,
    alpha: number,
    beta: number,
    isMaximizing: boolean
  ): number => {
    if (depth === 0) {
      return evaluateBoard(currentBoard)
    }

    if (isMaximizing) {
      let maxEval = -Infinity
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = currentBoard[r][c]
          if (piece && piece.color === 'b') {
            const targets = getLegalMoves(currentBoard, { row: r, col: c })
            for (const target of targets) {
              const nextBoard = applyMove(currentBoard, { row: r, col: c }, target)
              const evaluation = minimax(nextBoard, depth - 1, alpha, beta, false)
              maxEval = Math.max(maxEval, evaluation)
              alpha = Math.max(alpha, evaluation)
              if (beta <= alpha) break
            }
          }
        }
      }
      return maxEval === -Infinity ? evaluateBoard(currentBoard) : maxEval
    } else {
      let minEval = Infinity
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = currentBoard[r][c]
          if (piece && piece.color === 'w') {
            const targets = getLegalMoves(currentBoard, { row: r, col: c })
            for (const target of targets) {
              const nextBoard = applyMove(currentBoard, { row: r, col: c }, target)
              const evaluation = minimax(nextBoard, depth - 1, alpha, beta, true)
              minEval = Math.min(minEval, evaluation)
              beta = Math.min(beta, evaluation)
              if (beta <= alpha) break
            }
          }
        }
      }
      return minEval === Infinity ? evaluateBoard(currentBoard) : minEval
    }
  }

  const pickComputerMove = (currentBoard: BoardCell[][]) => {
    const moves: Array<{ from: Position; to: Position; score: number }> = []
    const searchDepth = aiDifficulty === 'easy' ? 1 : aiDifficulty === 'medium' ? 2 : 3

    currentBoard.forEach((row, rowIndex) => {
      row.forEach((piece, colIndex) => {
        if (!piece || piece.color !== 'b') {
          return
        }

        const legalTargets = getLegalMoves(currentBoard, { row: rowIndex, col: colIndex })
        legalTargets.forEach((target) => {
          const tempBoard = applyMove(currentBoard, { row: rowIndex, col: colIndex }, target)
          let moveScore: number

          if (aiDifficulty === 'easy') {
            const targetPiece = currentBoard[target.row][target.col]
            moveScore = (targetPiece ? PIECE_VALUES[targetPiece.type] * 5 : 0) + Math.random() * 10
          } else {
            moveScore = minimax(tempBoard, searchDepth - 1, -Infinity, Infinity, false)
          }

          // Incorporate adaptive memory weight if key exists
          const moveKey = `${squareToNotation({ row: rowIndex, col: colIndex })}-${squareToNotation(target)}`
          const savedTraining = localStorage.getItem(`chess_ai_weight_${moveKey}`)
          if (savedTraining) {
            moveScore += parseFloat(savedTraining)
          }

          moves.push({ from: { row: rowIndex, col: colIndex }, to: target, score: moveScore })
        })
      })
    })

    if (moves.length === 0) {
      return null
    }

    moves.sort((a, b) => b.score - a.score)
    const bestMove = moves[0]

    // Adaptive training feedback: increment weight for used strategic move
    const bestKey = `${squareToNotation(bestMove.from)}-${squareToNotation(bestMove.to)}`
    const currentWeight = parseFloat(localStorage.getItem(`chess_ai_weight_${bestKey}`) || '0')
    localStorage.setItem(`chess_ai_weight_${bestKey}`, (currentWeight + 0.1).toFixed(2))

    return bestMove
  }

  const startMatch = (selectedOpponent: OpponentType) => {
    if (soundEnabled) playSound('click')
    setOpponent(selectedOpponent)
    setBoard(createInitialBoard())
    setHistoryStack([])
    setSelected(null)
    setTurn('w')
    setMoveHistory([])
    setWinner(null)
    setCapturedWhite([])
    setCapturedBlack([])
    setLastMove(null)
    setWhiteTime(timeControl)
    setBlackTime(timeControl)
    setPromotionPending(null)
  }

  const resetGame = () => {
    if (soundEnabled) playSound('click')
    setBoard(createInitialBoard())
    setHistoryStack([])
    setSelected(null)
    setTurn('w')
    setMoveHistory([])
    setWinner(null)
    setCapturedWhite([])
    setCapturedBlack([])
    setLastMove(null)
    setWhiteTime(timeControl)
    setBlackTime(timeControl)
    setPromotionPending(null)
  }

  const undoMove = () => {
    if (historyStack.length === 0 || winner) return
    if (soundEnabled) playSound('click')

    const lastState = historyStack[historyStack.length - 1]
    setBoard(lastState.board)
    setTurn(lastState.turn)
    setMoveHistory(lastState.moveHistory)
    setHistoryStack((prev) => prev.slice(0, -1))
    setSelected(null)
    setLastMove(null)
  }

  const handlePromotionChoice = (promotedType: PieceType) => {
    if (!promotionPending) return

    const { from, to, color } = promotionPending
    const capturedPiece = board[to.row][to.col]
    const nextBoard = applyMove(board, from, to, promotedType)
    const moveText = `${color === 'w' ? 'White' : 'Black'} ${squareToNotation(from)} → ${squareToNotation(to)} (${promotedType})`
    const nextTurn = color === 'w' ? 'b' : 'w'

    setHistoryStack((prev) => [...prev, { board, turn, moveHistory }])
    setBoard(nextBoard)
    setMoveHistory((prev) => [...prev, moveText])
    setLastMove({ from, to })
    setSelected(null)
    setPromotionPending(null)
    recordMove()

    if (capturedPiece) {
      if (capturedPiece.color === 'w') {
        setCapturedWhite((prev) => [...prev, capturedPiece.type])
      } else {
        setCapturedBlack((prev) => [...prev, capturedPiece.type])
      }
      if (soundEnabled) playSound('capture')
    } else {
      if (soundEnabled) playSound('move')
    }

    if (capturedPiece?.type === 'king') {
      const winMsg = `${color === 'w' ? 'White' : 'Black'} Wins!`
      setWinner(winMsg)
      if (soundEnabled) playSound('win')
      recordGameResult(color)
      return
    }

    setTurn(nextTurn)

    if (opponent === 'computer' && nextTurn === 'b') {
      triggerComputerMove(nextBoard)
    }
  }

  const triggerComputerMove = (currentBoard: BoardCell[][]) => {
    window.setTimeout(() => {
      const computerMove = pickComputerMove(currentBoard)

      if (!computerMove) {
        setTurn('w')
        return
      }

      const compCaptured = currentBoard[computerMove.to.row][computerMove.to.col]
      const computerBoard = applyMove(currentBoard, computerMove.from, computerMove.to, 'queen')
      const computerText = `Black ${squareToNotation(computerMove.from)} → ${squareToNotation(computerMove.to)}`

      setBoard(computerBoard)
      setMoveHistory((previous) => [...previous, computerText])
      setLastMove({ from: computerMove.from, to: computerMove.to })

      if (compCaptured) {
        if (compCaptured.color === 'w') {
          setCapturedWhite((prev) => [...prev, compCaptured.type])
        } else {
          setCapturedBlack((prev) => [...prev, compCaptured.type])
        }
        if (soundEnabled) playSound('capture')
      } else {
        if (soundEnabled) playSound('move')
      }

      if (compCaptured?.type === 'king') {
        setWinner('Computer Wins!')
        if (soundEnabled) playSound('win')
        recordGameResult('b')
        return
      }

      setTurn('w')
    }, 450)
  }

  const handleSquareClick = (row: number, col: number) => {
    if (winner || promotionPending) {
      return
    }

    if (opponent === 'computer' && turn === 'b') {
      return
    }

    const clickedPiece = board[row]?.[col] ?? null

    if (selected) {
      const isSameSquare = selected.row === row && selected.col === col
      const canMoveHere = legalMoves.some((move) => move.row === row && move.col === col)

      if (isSameSquare) {
        setSelected(null)
        if (soundEnabled) playSound('click')
        return
      }

      if (canMoveHere) {
        const movingPiece = board[selected.row][selected.col]

        // Handle Pawn Promotion popup trigger
        if (movingPiece?.type === 'pawn' && (row === 0 || row === 7)) {
          setPromotionPending({ from: selected, to: { row, col }, color: turn })
          return
        }

        const capturedPiece = board[row][col]
        const nextBoard = applyMove(board, selected, { row, col })
        const moveText = `${turn === 'w' ? 'White' : 'Black'} ${squareToNotation(selected)} → ${squareToNotation({ row, col })}`
        const nextTurn = turn === 'w' ? 'b' : 'w'

        setHistoryStack((prev) => [...prev, { board, turn, moveHistory }])
        setBoard(nextBoard)
        setMoveHistory((previous) => [...previous, moveText])
        setLastMove({ from: selected, to: { row, col } })
        setSelected(null)
        recordMove()

        if (capturedPiece) {
          if (capturedPiece.color === 'w') {
            setCapturedWhite((prev) => [...prev, capturedPiece.type])
          } else {
            setCapturedBlack((prev) => [...prev, capturedPiece.type])
          }
          if (soundEnabled) playSound('capture')
        } else {
          if (soundEnabled) playSound('move')
        }

        if (capturedPiece?.type === 'king') {
          const winMsg = `${turn === 'w' ? 'White' : 'Black'} Wins!`
          setWinner(winMsg)
          if (soundEnabled) playSound('win')
          recordGameResult(turn)
          return
        }

        setTurn(nextTurn)

        if (opponent === 'computer' && nextTurn === 'b') {
          triggerComputerMove(nextBoard)
        }

        return
      }

      if (clickedPiece && clickedPiece.color === turn) {
        setSelected({ row, col })
        if (soundEnabled) playSound('click')
        return
      }

      setSelected(null)
      if (soundEnabled) playSound('click')
      return
    }

    if (clickedPiece && clickedPiece.color === turn) {
      setSelected({ row, col })
      if (soundEnabled) playSound('click')
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const calculateMaterialAdvantage = () => {
    let whiteScore = 0
    let blackScore = 0
    capturedBlack.forEach((type) => (whiteScore += PIECE_VALUES[type]))
    capturedWhite.forEach((type) => (blackScore += PIECE_VALUES[type]))
    const diff = whiteScore - blackScore
    return diff
  }

  const materialDiff = calculateMaterialAdvantage()

  // Generate board rendering rows based on orientation
  const renderRows = isFlipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  const renderCols = isFlipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]

  return (
    <div className="chess-app">
      {!user ? (
        <div className="mode-overlay">
          <div className="mode-card signin-card">
            <p className="eyebrow">Sign In to Record Progress</p>
            <h1>Chess Game</h1>
            <p className="signin-subtitle">Enter your name to track your wins, losses, and moves!</p>

            <form onSubmit={handleSignIn} className="auth-form">
              <input
                type="text"
                placeholder="Enter Username or Name"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                required
                className="auth-input"
              />
              <input
                type="email"
                placeholder="Optional Email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="auth-input"
              />
              <button type="submit" className="mode-button primary auth-submit">
                Sign In & Play
              </button>
            </form>
          </div>
        </div>
      ) : !opponent ? (
        <div className="mode-overlay">
          <div className="mode-card">
            <div className="user-welcome">
              <span className="user-avatar">{user.name.charAt(0).toUpperCase()}</span>
              <div>
                <p className="eyebrow">Welcome back, {user.name}!</p>
                <button type="button" className="signout-link" onClick={handleSignOut}>
                  Sign out
                </button>
              </div>
            </div>

            <h1>Game Options</h1>

            <div className="ai-status-badge">
              <span className="ai-dot"></span>
              <span>AI Engine: Active & Adaptive Training Enabled</span>
            </div>

            <div className="settings-section">
              <div className="setting-group">
                <label className="setting-label">AI Difficulty:</label>
                <select
                  value={aiDifficulty}
                  onChange={(e) => setAiDifficulty(e.target.value as AIDifficulty)}
                  className="setting-select"
                >
                  <option value="easy">Easy (Casual)</option>
                  <option value="medium">Medium (Tactical)</option>
                  <option value="hard">Hard (Master)</option>
                </select>
              </div>

              <div className="setting-group">
                <label className="setting-label">Timer:</label>
                <select
                  value={timeControl}
                  onChange={(e) => {
                    const val = Number(e.target.value) as TimeControl
                    setTimeControl(val)
                    setWhiteTime(val)
                    setBlackTime(val)
                  }}
                  className="setting-select"
                >
                  <option value={0}>Unlimited Time</option>
                  <option value={300}>5 Minutes Blitz</option>
                  <option value={600}>10 Minutes Rapid</option>
                </select>
              </div>
            </div>

            <div className="mode-buttons">
              <button type="button" className="mode-button primary" onClick={() => startMatch('human')}>
                Play local 2-player
              </button>
              <button type="button" className="mode-button secondary" onClick={() => startMatch('computer')}>
                Play vs computer ({aiDifficulty})
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <header className="game-header">
            <div>
              <p className="eyebrow">{opponent === 'computer' ? `Vs Computer (${aiDifficulty})` : 'Local 2-Player Match'}</p>
              <h1>Chess</h1>
            </div>

            <div className="header-actions">
              <div className="user-badge">
                <span className="user-avatar-sm">{user.name.charAt(0).toUpperCase()}</span>
                <span className="user-name-text">{user.name}</span>
              </div>
              <button
                type="button"
                className={`icon-toggle ${soundEnabled ? 'active' : ''}`}
                onClick={() => setSoundEnabled(!soundEnabled)}
                title="Toggle Sound"
              >
                {soundEnabled ? '🔊 Sound On' : '🔇 Muted'}
              </button>
              <button type="button" className="mode-toggle" onClick={() => setIsFlipped(!isFlipped)} title="Flip Board View">
                🔄 Flip
              </button>
              <button type="button" className="mode-toggle" onClick={() => setOpponent(null)}>
                Change mode
              </button>
              <button type="button" className="reset-button" onClick={resetGame}>
                Reset board
              </button>
              <button type="button" className="mode-toggle danger" onClick={handleSignOut}>
                Sign out
              </button>
            </div>
          </header>

          <div className="game-layout">
            <aside className="side-panel">
              <div className="status-card">
                {winner ? (
                  <div className="winner-banner">
                    <span className="trophy-icon">🏆</span>
                    <h3>{winner}</h3>
                    <button type="button" className="reset-button sm" onClick={resetGame}>
                      Play Again
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="turn-header">
                      <span className={`turn-indicator ${turn === 'w' ? 'white' : 'black'}`}>
                        {turn === 'w' ? 'White' : 'Black'} to move
                      </span>
                      {timeControl > 0 && (
                        <div className="timers-wrapper">
                          <span className={`timer-badge ${turn === 'w' ? 'active' : ''}`}>
                            ♔ {formatTime(whiteTime)}
                          </span>
                          <span className={`timer-badge ${turn === 'b' ? 'active' : ''}`}>
                            ♚ {formatTime(blackTime)}
                          </span>
                        </div>
                      )}
                    </div>
                    <p>
                      {opponent === 'computer' && turn === 'b'
                        ? 'Computer is calculating next move...'
                        : 'Select a piece and choose your move.'}
                    </p>
                  </>
                )}
              </div>

              {/* Captured Pieces & Advantage */}
              <div className="captured-card">
                <h2>Captured Pieces</h2>
                <div className="captured-row">
                  <span className="captured-label">White Pieces:</span>
                  <div className="captured-pieces">
                    {capturedWhite.map((type, idx) => (
                      <span key={`cw-${type}-${idx}`} className="captured-piece w">
                        {PIECE_SYMBOLS.w[type]}
                      </span>
                    ))}
                    {materialDiff < 0 && <span className="material-plus">+{Math.abs(materialDiff)}</span>}
                  </div>
                </div>

                <div className="captured-row">
                  <span className="captured-label">Black Pieces:</span>
                  <div className="captured-pieces">
                    {capturedBlack.map((type, idx) => (
                      <span key={`cb-${type}-${idx}`} className="captured-piece b">
                        {PIECE_SYMBOLS.b[type]}
                      </span>
                    ))}
                    {materialDiff > 0 && <span className="material-plus">+{materialDiff}</span>}
                  </div>
                </div>
              </div>

              {/* Player Stats Card */}
              <div className="stats-card">
                <h2>Player Stats</h2>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-val">{stats.gamesPlayed}</span>
                    <span className="stat-lbl">Played</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val win">{stats.wins}</span>
                    <span className="stat-lbl">Wins</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val loss">{stats.losses}</span>
                    <span className="stat-lbl">Losses</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val">{stats.movesMade}</span>
                    <span className="stat-lbl">Moves</span>
                  </div>
                </div>
              </div>

              {/* History & Controls */}
              <div className="history-card">
                <div className="history-header">
                  <h2>Move History</h2>
                  <button
                    type="button"
                    className="undo-btn"
                    onClick={undoMove}
                    disabled={historyStack.length === 0 || !!winner}
                  >
                    ↩ Undo
                  </button>
                </div>
                {moveHistory.length === 0 ? (
                  <p className="empty-state">Game ready — white starts.</p>
                ) : (
                  <ol className="move-list">
                    {moveHistory.map((move, index) => (
                      <li key={`${move}-${index}`}>
                        {index + 1}. {move}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </aside>

            {/* Main Interactive Chess Board */}
            <div className="board-shell">
              <div className="board-grid" role="grid" aria-label="Chess board">
                {renderRows.map((rowIndex) =>
                  renderCols.map((colIndex) => {
                    const piece = board[rowIndex][colIndex]
                    const isDarkSquare = (rowIndex + colIndex) % 2 === 1
                    const isSelected = selected?.row === rowIndex && selected.col === colIndex
                    const isLegalTarget = legalMoves.some((move) => move.row === rowIndex && move.col === colIndex)
                    const isLastMoveSquare =
                      (lastMove?.from.row === rowIndex && lastMove?.from.col === colIndex) ||
                      (lastMove?.to.row === rowIndex && lastMove?.to.col === colIndex)

                    return (
                      <button
                        key={`${rowIndex}-${colIndex}`}
                        type="button"
                        className={`square ${isDarkSquare ? 'dark' : 'light'} ${isSelected ? 'selected' : ''} ${isLegalTarget ? 'legal' : ''} ${isLastMoveSquare ? 'last-move' : ''}`}
                        onClick={() => handleSquareClick(rowIndex, colIndex)}
                        aria-label={`Square ${squareToNotation({ row: rowIndex, col: colIndex })}`}
                      >
                        {colIndex === (isFlipped ? 7 : 0) && <span className="rank-label">{8 - rowIndex}</span>}
                        {rowIndex === (isFlipped ? 0 : 7) && <span className="file-label">{FILES[colIndex]}</span>}
                        {isLegalTarget && <span className="target-dot" aria-hidden="true" />}
                        {piece && (
                          <span className={`piece ${piece.color}`} aria-label={`${piece.color === 'w' ? 'White' : 'Black'} ${piece.type}`}>
                            {PIECE_SYMBOLS[piece.color][piece.type]}
                          </span>
                        )}
                      </button>
                    )
                  }),
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Promotion Choice Modal */}
      {promotionPending && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h3>Pawn Promotion</h3>
            <p>Choose a piece to promote your pawn:</p>
            <div className="promotion-options">
              {(['queen', 'rook', 'bishop', 'knight'] as PieceType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  className="promotion-option-btn"
                  onClick={() => handlePromotionChoice(type)}
                >
                  <span className={`piece ${promotionPending.color}`}>{PIECE_SYMBOLS[promotionPending.color][type]}</span>
                  <span className="promotion-name">{type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChessGame