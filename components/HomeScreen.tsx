import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SectionList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './useTheme';
import { homeStyles } from '../styles/homeStyles';

const TMDB_URL =
  'https://api.themoviedb.org/3/trending/movie/day?api_key=66c3de74a24a41bca4a1c76a0c658045';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const GENRE_MAP: { [key: string]: number } = {
  Action: 28,
  Drama: 18,
  'Sci-Fi': 878,
  Horror: 27,
  Comedy: 35,
};

const GENRES = ['All Genres', 'Action', 'Drama', 'Sci-Fi', 'Horror', 'Comedy'];


function MovieCountChild({ count }: any) {
  return (
    <Text style={{ color: '#FF6B00', fontWeight: 'bold', marginBottom: 8 }}>
      Total Movies Loaded: {count}
    </Text>
  );
}

function MovieCountParent({ count }: any) {
  return <MovieCountChild count={count} />;
}

export default function HomeScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { colors, themeColors } = useTheme();

  const [movies, setMovies] = useState<any[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');

  const uiColors = {
    background: colors.background,
    text: colors.text,
    cardBg: colors.cardBg,
    inputBg: colors.inputBg,
    inputBorder: colors.inputBorder,
    subtitle: colors.subtitle,
  };

  const orangeColor = themeColors.orange;


  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await fetch(TMDB_URL);
        console.log('RESPONSE STATUS:', response.status);
        const data = await response.json();
        console.log('DATA:', JSON.stringify(data).slice(0, 200));

        if (data?.results) {
          setMovies(data.results);
          setFilteredMovies(data.results);
        }
      } catch (err) {
          console.error('FETCH ERROR:', err);
    } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);


  useEffect(() => {
    let result = movies;

    if (selectedGenre !== 'All Genres') {
      const genreId = GENRE_MAP[selectedGenre];
      result = result.filter(
        (m) => m.genre_ids && m.genre_ids.includes(genreId)
      );
    }

    if (searchQuery.trim() !== '') {
      result = result.filter((m) =>
        (m.title || m.name || '')
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    setFilteredMovies(result);
  }, [searchQuery, selectedGenre, movies]);

  
  const chunkedData: any[] = [];

  for (let i = 0; i < filteredMovies.length; i += 2) {
    chunkedData.push(filteredMovies.slice(i, i + 2));
  }

  const sections = [
    { title: '⭐ Featured Spotlight', data: chunkedData.slice(0, 1) },
    { title: '🔥 Trending Discoveries', data: chunkedData.slice(1) },
  ];

  return (
    <View
      style={[
        homeStyles.centerContainer,
        {
          backgroundColor: uiColors.background,
          paddingTop: insets.top,
          paddingHorizontal: 14,
        },
      ]}
    >
      {/* ================= HEADER ================= */}
      <View
        style={[
          homeStyles.themeToggleHeader,
          { marginBottom: 12 },
        ]}
      >
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={{ fontSize: 24, color: uiColors.text }}>☰</Text>
        </TouchableOpacity>

        <Text
          style={{
            color: uiColors.text,
            fontSize: 20,
            fontWeight: '900',
          }}
        >
          KINETO
          <Text style={{ color: orangeColor }}>MDB</Text>
        </Text>

        <View style={{ width: 30 }} />
      </View>

      {/* ================= PROPS DRILLING (ADDED HERE) ================= */}
      <MovieCountParent count={filteredMovies.length} />

      {/* ================= SEARCH ================= */}
      <TextInput
        style={{
          width: '100%',
          height: 44,
          backgroundColor: uiColors.inputBg,
          borderColor: uiColors.inputBorder,
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 14,
          color: uiColors.text,
          marginBottom: 12,
        }}
        placeholder="Search movies..."
        placeholderTextColor={uiColors.subtitle}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* ================= GENRE FILTER ================= */}
      <View style={{ height: 38, marginBottom: 15 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {GENRES.map((genre) => {
            const active = selectedGenre === genre;

            return (
              <TouchableOpacity
                key={genre}
                onPress={() => setSelectedGenre(genre)}
                style={{
                  paddingHorizontal: 16,
                  height: 32,
                  marginRight: 8,
                  backgroundColor: active
                    ? orangeColor
                    : uiColors.cardBg,
                  borderRadius: 16,
                  justifyContent: 'center',
                  borderWidth: 1,
                  borderColor: uiColors.inputBorder,
                }}
              >
                <Text
                  style={{
                    color: active ? '#FFF' : uiColors.text,
                    fontWeight: 'bold',
                    fontSize: 13,
                  }}
                >
                  {genre}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ================= LOADING ================= */}
      {loading ? (
        <ActivityIndicator size="large" color={orangeColor} />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item, index) => index.toString()}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          renderSectionHeader={({ section: { title } }) => (
            <Text
              style={{
                color: orangeColor,
                fontSize: 16,
                fontWeight: '800',
                marginBottom: 10,
              }}
            >
              {title}
            </Text>
          )}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              {item.map((movie: any) => (
                <View
                  key={movie.id}
                  style={[
                    homeStyles.movieCard,
                    {
                      backgroundColor: uiColors.cardBg,
                      borderColor: uiColors.inputBorder,
                      width: '48%',
                    },
                  ]}
                >
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('Details', { movie })
                    }
                  >
                    <Image
                      source={{
                        uri: `${IMAGE_BASE_URL}${movie.poster_path}`,
                      }}
                      style={homeStyles.moviePoster}
                    />
                  </TouchableOpacity>

                  <View style={{ padding: 8 }}>
                    <Text
                      numberOfLines={1}
                      style={{
                        color: uiColors.text,
                        fontWeight: 'bold',
                      }}
                    >
                      {movie.title || movie.name}
                    </Text>

                    <Text style={{ color: orangeColor }}>
                      ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}