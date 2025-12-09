import {Song} from '../types/Song';

const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

const generateSampleSongs = (): Song[] => {
  return [
    {
      id: generateId(),
      name: 'Midnight Dreams',
      description: 'A peaceful ambient track for relaxation',
      artist: 'Luna Sky',
      duration: '4:23',
      imageUrl: '',
    },
    {
      id: generateId(),
      name: 'Electric Pulse',
      description: 'High energy electronic music',
      artist: 'DJ Nexus',
      duration: '3:45',
      imageUrl: '',
    },
    {
      id: generateId(),
      name: 'Ocean Waves',
      description: 'Calming sounds of nature',
      artist: 'Nature Sounds',
      duration: '5:12',
      imageUrl: '',
    },
    {
      id: generateId(),
      name: 'Rock Anthem',
      description: 'Classic rock energy',
      artist: 'The Rockers',
      duration: '4:01',
      imageUrl: '',
    },
    {
      id: generateId(),
      name: 'Jazz Evening',
      description: 'Smooth jazz for a cozy night',
      artist: 'Miles Johnson',
      duration: '6:34',
      imageUrl: '',
    },
  ];
};

export class SongRepository {
  private static instance: SongRepository;
  private songs: Song[] = generateSampleSongs();
  private currentPlayingSong: Song | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private listeners: Array<() => void> = [];

  private constructor() {}

  static getInstance(): SongRepository {
    if (!SongRepository.instance) {
      SongRepository.instance = new SongRepository();
    }
    return SongRepository.instance;
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  getSongs(): Song[] {
    return [...this.songs];
  }

  getSongById(id: string): Song | undefined {
    return this.songs.find(song => song.id === id);
  }

  addSong(
    name: string,
    description: string = '',
    imageUrl: string = '',
    artist: string = 'Unknown Artist',
  ): void {
    const newSong: Song = {
      id: generateId(),
      name,
      description,
      imageUrl,
      artist,
      duration: '3:45',
    };
    this.songs.push(newSong);
    this.notifyListeners();
  }

  updateSong(
    id: string,
    name: string,
    description: string,
    imageUrl: string,
  ): void {
    this.songs = this.songs.map(song =>
      song.id === id ? {...song, name, description, imageUrl} : song,
    );
    if (this.currentPlayingSong?.id === id) {
      this.currentPlayingSong = this.getSongById(id) || null;
    }
    this.notifyListeners();
  }

  deleteSong(id: string): void {
    this.songs = this.songs.filter(song => song.id !== id);
    if (this.currentPlayingSong?.id === id) {
      this.stopPlayback();
    }
    this.notifyListeners();
  }

  playSong(song: Song): void {
    this.currentPlayingSong = song;
    this.isPlaying = true;
    this.notifyListeners();
  }

  togglePlayPause(): void {
    this.isPlaying = !this.isPlaying;
    this.notifyListeners();
  }

  stopPlayback(): void {
    this.currentPlayingSong = null;
    this.isPlaying = false;
    this.notifyListeners();
  }

  toggleMute(): void {
    this.isMuted = !this.isMuted;
    this.notifyListeners();
  }

  getCurrentPlayingSong(): Song | null {
    return this.currentPlayingSong;
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  getIsMuted(): boolean {
    return this.isMuted;
  }
}

