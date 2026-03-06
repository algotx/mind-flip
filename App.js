import { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Dimensions, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';

const GRID_SIZE = 8;
const TOTAL_PAIRS = (GRID_SIZE * GRID_SIZE) / 2;

const EMOJIS = ['🎮', '🎯', '🎲', '🎪', '🎨', '🎭', '🎬', '🎤', '🎧', '🎸', '🎹', '🎺', '🎻', '🎼', '🏀', '⚽', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🏒', '🏑', '🥊', '🥋', '⛳', '🏹', '🎣', '🥅'];

const generateCards = () => {
  const pairs = [];
  for (let i = 0; i < TOTAL_PAIRS; i++) {
    pairs.push(i, i);
  }
  return pairs.sort(() => Math.random() - 0.5);
};

const Card = ({ card, onPress, isVisible, isMatched, cardSize }) => {
  const flipAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: isVisible ? 1 : 0,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  useEffect(() => {
    if (isMatched) {
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isMatched]);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isVisible}
      style={{ width: cardSize, height: cardSize, margin: 1 }}
    >
      <Animated.View style={[styles.cardContainer, { transform: [{ scale: scaleAnim }] }]}>
        <Animated.View
          style={[
            styles.cardFace,
            styles.cardFront,
            { transform: [{ rotateY: frontInterpolate }] },
          ]}
        >
          <LinearGradient
            colors={isMatched ? ['#56ab2f', '#a8e063'] : ['#ffffff', '#f0f0f0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <Text style={[styles.cardEmoji, { fontSize: cardSize * 0.5 }]}>{EMOJIS[card]}</Text>
          </LinearGradient>
        </Animated.View>
        <Animated.View
          style={[
            styles.cardFace,
            styles.cardBack,
            { transform: [{ rotateY: backInterpolate }] },
          ]}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <Text style={[styles.cardBackText, { fontSize: cardSize * 0.5 }]}>✨</Text>
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function App() {
  const [gameMode, setGameMode] = useState(null); // null, 'single', 'multi'
  const [cards, setCards] = useState(generateCards());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const titleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(titleAnim, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        if (gameMode === 'multi') {
          if (currentPlayer === 1) {
            setPlayer1Score(player1Score + 1);
          } else {
            setPlayer2Score(player2Score + 1);
          }
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
          if (gameMode === 'multi') {
            setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
          }
        }, 1000);
      }
      if (gameMode === 'single') {
        setMoves(moves + 1);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (matched.length === GRID_SIZE * GRID_SIZE && matched.length > 0) {
      setTimeout(() => {
        if (gameMode === 'single') {
          Alert.alert(
            '🎉 Congratulations! 🎉',
            `You won in ${moves} moves!`,
            [{ text: 'Play Again', onPress: resetGame }, { text: 'Main Menu', onPress: () => setGameMode(null) }]
          );
        } else {
          const winner = player1Score > player2Score ? 'Player 1' : player2Score > player1Score ? 'Player 2' : 'Tie';
          Alert.alert(
            '🎉 Game Over! 🎉',
            winner === 'Tie' ? `It's a tie! Both players got ${player1Score} pairs!` : `${winner} wins with ${winner === 'Player 1' ? player1Score : player2Score} pairs!`,
            [{ text: 'Play Again', onPress: resetGame }, { text: 'Main Menu', onPress: () => setGameMode(null) }]
          );
        }
      }, 500);
    }
  }, [matched]);

  const handleCardPress = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  const resetGame = () => {
    setCards(generateCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setCurrentPlayer(1);
    setPlayer1Score(0);
    setPlayer2Score(0);
  };

  const startGame = (mode) => {
    setGameMode(mode);
    resetGame();
  };



  const titleScale = titleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const availableWidth = screenWidth - 40;
  const availableHeight = screenHeight - 300;
  const cardSize = Math.min(availableWidth / GRID_SIZE, availableHeight / GRID_SIZE) - 2;

  if (!gameMode) {
    return (
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={styles.container}
      >
        <StatusBar style="light" />
        
        <Animated.View style={[styles.titleContainer, { transform: [{ scale: titleScale }] }]}>
          <Text style={styles.title}>🧠 MIND FLIP 🧠</Text>
          <Text style={styles.subtitle}>Match the Pairs</Text>
        </Animated.View>

        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuButton} onPress={() => startGame('single')}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.menuButtonGradient}
            >
              <Text style={styles.menuButtonIcon}>👤</Text>
              <Text style={styles.menuButtonText}>1 PLAYER</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuButton} onPress={() => startGame('multi')}>
            <LinearGradient
              colors={['#f093fb', '#f5576c']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.menuButtonGradient}
            >
              <Text style={styles.menuButtonIcon}>👥</Text>
              <Text style={styles.menuButtonText}>2 PLAYERS</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#0f0c29', '#302b63', '#24243e']}
      style={styles.container}
    >
      <StatusBar style="light" />
      
      <Animated.View style={[styles.titleContainer, { transform: [{ scale: titleScale }] }]}>
        <Text style={styles.title}>🧠 MIND FLIP 🧠</Text>
        <Text style={styles.subtitle}>Match the Pairs</Text>
      </Animated.View>

      <View style={styles.statsContainer}>
        {gameMode === 'single' ? (
          <>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>MOVES</Text>
              <Text style={styles.statValue}>{moves}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>PAIRS</Text>
              <Text style={styles.statValue}>{matched.length / 2}/{TOTAL_PAIRS}</Text>
            </View>
          </>
        ) : (
          <>
            <View style={[styles.statBox, currentPlayer === 1 && styles.activePlayer]}>
              <Text style={styles.statLabel}>PLAYER 1</Text>
              <Text style={styles.statValue}>{player1Score}</Text>
            </View>
            <View style={[styles.statBox, currentPlayer === 2 && styles.activePlayer]}>
              <Text style={styles.statLabel}>PLAYER 2</Text>
              <Text style={styles.statValue}>{player2Score}</Text>
            </View>
          </>
        )}
      </View>
      
      <View style={styles.gridContainer}>
        <View style={[styles.grid, { width: cardSize * GRID_SIZE + GRID_SIZE * 2 }]}>
          {cards.map((card, index) => {
            const isVisible = flipped.includes(index) || matched.includes(index);
            return (
              <Card
                key={index}
                card={card}
                onPress={() => handleCardPress(index)}
                isVisible={isVisible}
                isMatched={matched.includes(index)}
                cardSize={cardSize}
              />
            );
          })}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
          <LinearGradient
            colors={['#f093fb', '#f5576c']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.resetButtonGradient}
          >
            <Text style={styles.resetButtonText}>🔄 NEW GAME</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuBackButton} onPress={() => setGameMode(null)}>
          <Text style={styles.menuBackButtonText}>← MENU</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 30,
    paddingBottom: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
    textShadowColor: 'rgba(147, 51, 234, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#a78bfa',
    marginTop: 5,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 15,
  },
  statBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minWidth: 90,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#a78bfa',
    fontWeight: '600',
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 3,
  },
  activePlayer: {
    borderColor: '#f5576c',
    borderWidth: 2,
    backgroundColor: 'rgba(245, 87, 108, 0.2)',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },
  menuButton: {
    width: 250,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  menuButtonGradient: {
    paddingVertical: 30,
    paddingHorizontal: 40,
    alignItems: 'center',
    borderRadius: 20,
  },
  menuButtonIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 15,
  },
  menuBackButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  menuBackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  gridContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    flex: 1,
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardBack: {
    backgroundColor: '#667eea',
  },
  cardFront: {
    backgroundColor: '#fff',
  },
  cardGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  cardBackText: {
    fontSize: 20,
  },
  cardEmoji: {
    fontSize: 20,
  },
  resetButton: {
    marginTop: 15,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#f5576c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  resetButtonGradient: {
    paddingHorizontal: 35,
    paddingVertical: 12,
    borderRadius: 30,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
