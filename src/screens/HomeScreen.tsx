import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {SongRepository} from '../repository/SongRepository';
import {Song} from '../types/Song';

interface HomeScreenProps {
  onNavigateToSongList: () => void;
  onNavigateToNowPlaying: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateToSongList,
  onNavigateToNowPlaying,
}) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const songRepository = SongRepository.getInstance();

  useEffect(() => {
    const loadData = () => {
      const song = songRepository.getCurrentPlayingSong();
      const playing = songRepository.getIsPlaying();
      setCurrentSong(song);
      setIsPlaying(playing);
    };

    loadData();
    return songRepository.subscribe(loadData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTogglePlayPause = () => {
    songRepository.togglePlayPause();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎵 Music Player</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🎼</Text>
        </View>

        <Text style={styles.welcomeText}>Welcome to Music Player</Text>
        <Text style={styles.subtitle}>
          Create, manage, and play your favorite songs
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onNavigateToSongList}>
          <Text style={styles.primaryButtonText}>📚 My Songs</Text>
        </TouchableOpacity>

        {currentSong && (
          <View style={styles.miniPlayer}>
            <TouchableOpacity
              style={styles.miniPlayerContent}
              onPress={onNavigateToNowPlaying}>
              <View style={styles.miniPlayerIcon}>
                <Text style={styles.miniPlayerIconText}>🎵</Text>
              </View>
              <View style={styles.miniPlayerInfo}>
                <Text style={styles.miniPlayerTitle}>{currentSong.name}</Text>
                <Text style={styles.miniPlayerArtist}>
                  {currentSong.artist}
                </Text>
              </View>
              <TouchableOpacity
                onPress={handleTogglePlayPause}
                style={styles.miniPlayerButton}>
                <Text style={styles.miniPlayerButtonText}>
                  {isPlaying ? '⏸️' : '▶️'}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          CRUD Music Player - UI Only (Non-Native)
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#6200ee',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e8def8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 60,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#6200ee',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  miniPlayer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  miniPlayerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  miniPlayerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e8def8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniPlayerIconText: {
    fontSize: 24,
  },
  miniPlayerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  miniPlayerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  miniPlayerArtist: {
    fontSize: 14,
    color: '#666',
  },
  miniPlayerButton: {
    padding: 8,
  },
  miniPlayerButtonText: {
    fontSize: 28,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

