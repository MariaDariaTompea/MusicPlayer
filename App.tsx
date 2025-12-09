/**
 * Music Player App - CRUD Project (UI Only - Non-Native)
 * @format
 */

import React, {useState} from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {HomeScreen} from './src/screens/HomeScreen';
import {SongListScreen} from './src/screens/SongListScreen';
import {AddSongScreen} from './src/screens/AddSongScreen';
import {EditSongScreen} from './src/screens/EditSongScreen';
import {NowPlayingScreen} from './src/screens/NowPlayingScreen';

type Screen =
  | {name: 'Home'}
  | {name: 'SongList'}
  | {name: 'AddSong'}
  | {name: 'EditSong'; songId: string}
  | {name: 'NowPlaying'};

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>({name: 'Home'});

  const navigateToHome = () => setCurrentScreen({name: 'Home'});
  const navigateToSongList = () => setCurrentScreen({name: 'SongList'});
  const navigateToAddSong = () => setCurrentScreen({name: 'AddSong'});
  const navigateToEditSong = (songId: string) =>
    setCurrentScreen({name: 'EditSong', songId});
  const navigateToNowPlaying = () => setCurrentScreen({name: 'NowPlaying'});

  const renderScreen = () => {
    switch (currentScreen.name) {
      case 'Home':
        return (
          <HomeScreen
            onNavigateToSongList={navigateToSongList}
            onNavigateToNowPlaying={navigateToNowPlaying}
          />
        );
      case 'SongList':
        return (
          <SongListScreen
            onNavigateToAddSong={navigateToAddSong}
            onNavigateToEditSong={navigateToEditSong}
            onNavigateBack={navigateToHome}
          />
        );
      case 'AddSong':
        return <AddSongScreen onNavigateBack={navigateToSongList} />;
      case 'EditSong':
        return (
          <EditSongScreen
            songId={currentScreen.songId}
            onNavigateBack={navigateToSongList}
          />
        );
      case 'NowPlaying':
        return <NowPlayingScreen onNavigateBack={navigateToHome} />;
      default:
        return (
          <HomeScreen
            onNavigateToSongList={navigateToSongList}
            onNavigateToNowPlaying={navigateToNowPlaying}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#6200ee" />
      <View style={styles.container}>{renderScreen()}</View>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
