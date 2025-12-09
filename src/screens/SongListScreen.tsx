import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import {Song} from '../types/Song';
import {SongRepository} from '../repository/SongRepository';

interface SongListScreenProps {
  onNavigateToAddSong: () => void;
  onNavigateToEditSong: (songId: string) => void;
  onNavigateBack: () => void;
}

export const SongListScreen: React.FC<SongListScreenProps> = ({
  onNavigateToAddSong,
  onNavigateToEditSong,
  onNavigateBack,
}) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [songToDelete, setSongToDelete] = useState<Song | null>(null);
  const songRepository = SongRepository.getInstance();

  useEffect(() => {
    const loadSongs = () => {
      const allSongs = songRepository.getSongs();
      setSongs(allSongs);
      filterSongs(allSongs, searchQuery);
    };

    loadSongs();
    return songRepository.subscribe(loadSongs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    filterSongs(songs, searchQuery);
  }, [searchQuery, songs]);

  const filterSongs = (songList: Song[], query: string) => {
    if (query === '') {
      setFilteredSongs(songList);
    } else {
      const filtered = songList.filter(
        song =>
          song.name.toLowerCase().includes(query.toLowerCase()) ||
          song.artist.toLowerCase().includes(query.toLowerCase()) ||
          song.description.toLowerCase().includes(query.toLowerCase()),
      );
      setFilteredSongs(filtered);
    }
  };

  const handleDelete = (song: Song) => {
    setSongToDelete(song);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (songToDelete) {
      songRepository.deleteSong(songToDelete.id);
      setShowDeleteDialog(false);
      setSongToDelete(null);
    }
  };

  const handlePlay = (song: Song) => {
    songRepository.playSong(song);
  };

  const renderSongItem = ({item}: {item: Song}) => (
    <TouchableOpacity
      style={styles.songCard}
      onPress={() => handlePlay(item)}>
      <View style={styles.songIcon}>
        <Text style={styles.songIconText}>🎵</Text>
      </View>
      <View style={styles.songInfo}>
        <Text style={styles.songName}>{item.name}</Text>
        <Text style={styles.songArtist}>{item.artist}</Text>
        {item.description !== '' && (
          <Text style={styles.songDescription}>{item.description}</Text>
        )}
        <Text style={styles.songDuration}>{item.duration}</Text>
      </View>
      <View style={styles.songActions}>
        <TouchableOpacity
          onPress={() => onNavigateToEditSong(item.id)}
          style={styles.actionButton}>
          <Text style={styles.actionButtonText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item)}
          style={styles.actionButton}>
          <Text style={styles.actionButtonText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Songs</Text>
        <TouchableOpacity onPress={onNavigateToAddSong} style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== '' && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            style={styles.clearButton}>
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {filteredSongs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🎵</Text>
          <Text style={styles.emptyText}>
            {searchQuery === '' ? 'No songs yet' : 'No songs found'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredSongs}
          renderItem={renderSongItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}

      <Modal
        visible={showDeleteDialog}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteDialog(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Delete Song</Text>
            <Text style={styles.modalText}>
              Are you sure you want to delete '{songToDelete?.name}'?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => setShowDeleteDialog(false)}
                style={[styles.modalButton, styles.cancelButton]}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={confirmDelete}
                style={[styles.modalButton, styles.deleteButton]}>
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  addButton: {
    padding: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  searchInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  clearButton: {
    marginLeft: 8,
    padding: 8,
  },
  clearButtonText: {
    fontSize: 20,
    color: '#666',
  },
  listContainer: {
    padding: 16,
  },
  songCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  songIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e8def8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  songIconText: {
    fontSize: 24,
  },
  songInfo: {
    flex: 1,
    marginLeft: 16,
  },
  songName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  songDescription: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  songDuration: {
    fontSize: 12,
    color: '#999',
  },
  songActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  actionButtonText: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#000',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 24,
    color: '#666',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
  },
  cancelButtonText: {
    color: '#000',
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#d32f2f',
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

