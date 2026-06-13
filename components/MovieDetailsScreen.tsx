import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './useTheme';
import { detailsStyles } from '../styles/detailsStyles';

export default function MovieDetailsScreen({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { colors, themeColors } = useTheme();
  
  const { movie } = route.params || {};
  if (!movie) return null;

  return (
    <ScrollView style={[detailsStyles.container, { backgroundColor: colors.background }]} bounces={false} showsVerticalScrollIndicator={false}>
      <View style={detailsStyles.imageContainer}>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path || movie.poster_path}` }}
          style={detailsStyles.backdrop}
        />
        <TouchableOpacity style={[detailsStyles.backButton, { top: insets.top + 10 }]} onPress={() => navigation.goBack()}>
          <Text style={detailsStyles.backText}>← BACK</Text>
        </TouchableOpacity>
      </View>

      <View style={[detailsStyles.detailsContainer, { backgroundColor: colors.cardBg }]}>
        <Text style={[detailsStyles.title, { color: colors.text }]}>{movie.title || movie.name}</Text>
        <View style={detailsStyles.metaRow}>
          <View style={detailsStyles.badge}>
            <Text style={detailsStyles.badgeText}>
              ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
            </Text>
          </View>
          <Text style={[detailsStyles.releaseDate, { color: colors.subtitle }]}>Release: {movie.release_date || 'Unknown'}</Text>
        </View>

        <Text style={detailsStyles.sectionTitle}>Overview</Text>
        <Text style={[detailsStyles.overview, { color: colors.text }]}>
          {movie.overview || "No overview available for this movie."}
        </Text>
      </View>
    </ScrollView>
  );
}