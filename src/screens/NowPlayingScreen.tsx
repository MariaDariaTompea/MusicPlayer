import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {SongRepository} from '../repository/SongRepository';
import {Song} from '../types/Song';

interface NowPlayingScreenProps {
  onNavigateBack: () => void;
}

export const NowPlayingScreen: React.FC<NowPlayingScreenProps> = ({
  onNavigateBack,
}) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const songRepository = SongRepository.getInstance();

  useEffect(() => {
    const loadData = () => {
      const song = songRepository.getCurrentPlayingSong();
      const playing = songRepository.getIsPlaying();
      const muted = songRepository.getIsMuted();

      setCurrentSong(song);
      setIsPlaying(playing);
      setIsMuted(muted);

      if (!song) {
        onNavigateBack();
      }
    };

    loadData();
    return songRepository.subscribe(loadData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!currentSong) {
    return null;
  }

  const handleTogglePlayPause = () => {
    songRepository.togglePlayPause();
  };

  const handleStop = () => {
    songRepository.stopPlayback();
  };

  const handleToggleMute = () => {
    songRepository.toggleMute();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Now Playing</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.albumArt}>
          <Text style={styles.albumArtIcon}>🎵</Text>
        </View>

        <View style={styles.songInfo}>
          <Text style={styles.songName}>{currentSong.name}</Text>
          <Text style={styles.songArtist}>{currentSong.artist}</Text>
          {currentSong.description !== '' && (
            <Text style={styles.songDescription}>{currentSong.description}</Text>
          )}
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>1:45</Text>
            <Text style={styles.timeText}>{currentSong.duration}</Text>
          </View>
        </View>

        <View style={styles.mainControls}>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>⏮️</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.playButton}
            onPress={handleTogglePlayPause}>
            <Text style={styles.playIcon}>{isPlaying ? '⏸️' : '▶️'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>⏭️</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.additionalControls}>
          <TouchableOpacity
            style={styles.smallControlButton}
            onPress={handleToggleMute}>
            <Text style={styles.smallControlIcon}>
              {isMuted ? '🔇' : '🔊'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallControlButton}>
            <Text style={styles.smallControlIcon}>🔀</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallControlButton}>
            <Text style={styles.smallControlIcon}>🔁</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.smallControlButton}
            onPress={handleStop}>
            <Text style={styles.smallControlIcon}>⏹️</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#6200ee',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 60,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  albumArt: {
    width: 280,
    height: 280,
    borderRadius: 20,
    backgroundColor: '#e8def8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  albumArtIcon: {
    fontSize: 120,
  },
  songInfo: {
    alignItems: 'center',
    marginBottom: 40,
  },
  songName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  songArtist: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  songDescription: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    marginBottom: 40,
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    width: '45%',
    backgroundColor: '#6200ee',
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: '#666',
  },
  mainControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  controlButton: {
    padding: 16,
    marginHorizontal: 20,
  },
  controlIcon: {
    fontSize: 40,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 36,
  },
  additionalControls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
  },
  smallControlButton: {
    padding: 12,
  },
  smallControlIcon: {
    fontSize: 24,
  },
});

