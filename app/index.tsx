import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme';
import { Card, Badge } from '../src/components/ui';
import {
  components,
  ComponentCategory,
  categoryLabels,
  categoryColors,
} from '../src/data/components';

const categories: ComponentCategory[] = ['ui', 'forms', 'navigation', 'feedback', 'data'];

export default function HomeScreen() {
  const router = useRouter();
  const { colors, spacing, fontSize, borderRadius, toggleTheme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory | 'all'>('all');

  const filteredComponents = useMemo(() => {
    return components.filter((component) => {
      const matchesSearch =
        component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        component.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'all' || component.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    title: {
      fontSize: fontSize.xxxl,
      fontWeight: '700',
      color: colors.text,
    },
    subtitle: {
      fontSize: fontSize.md,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    themeButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.sm,
      marginBottom: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    searchInput: {
      flex: 1,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xs,
      fontSize: fontSize.md,
      color: colors.text,
    },
    categoriesContainer: {
      marginBottom: spacing.sm,
    },
    categoriesScroll: {
      paddingHorizontal: spacing.md,
    },
    categoryChip: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.full,
      marginRight: spacing.sm,
      borderWidth: 1,
    },
    categoryText: {
      fontSize: fontSize.sm,
      fontWeight: '500',
    },
    content: {
      flex: 1,
      paddingHorizontal: spacing.md,
    },
    sectionTitle: {
      fontSize: fontSize.lg,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.md,
    },
    componentCard: {
      marginBottom: spacing.md,
    },
    componentHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: spacing.xs,
    },
    componentName: {
      fontSize: fontSize.lg,
      fontWeight: '600',
      color: colors.text,
    },
    componentDescription: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      lineHeight: fontSize.sm * 1.5,
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.xxl,
    },
    emptyText: {
      fontSize: fontSize.md,
      color: colors.textSecondary,
      marginTop: spacing.md,
    },
    statsContainer: {
      flexDirection: 'row',
      marginTop: spacing.md,
      gap: spacing.sm,
    },
    statBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surfaceSecondary,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: borderRadius.full,
    },
    statText: {
      fontSize: fontSize.xs,
      color: colors.textSecondary,
      marginLeft: spacing.xs,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Component Library</Text>
            <Text style={styles.subtitle}>{components.length} componentes disponíveis</Text>
          </View>
          <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar componentes..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          <TouchableOpacity
            style={[
              styles.categoryChip,
              {
                backgroundColor: selectedCategory === 'all' ? colors.primary : 'transparent',
                borderColor: selectedCategory === 'all' ? colors.primary : colors.border,
              },
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.categoryText,
                { color: selectedCategory === 'all' ? '#FFFFFF' : colors.textSecondary },
              ]}
            >
              Todos
            </Text>
          </TouchableOpacity>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                {
                  backgroundColor:
                    selectedCategory === category ? categoryColors[category] : 'transparent',
                  borderColor:
                    selectedCategory === category ? categoryColors[category] : colors.border,
                },
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: selectedCategory === category ? '#FFFFFF' : colors.textSecondary,
                  },
                ]}
              >
                {categoryLabels[category]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredComponents.length > 0 ? (
          filteredComponents.map((component) => (
            <Card
              key={component.slug}
              style={styles.componentCard}
              onPress={() => router.push(`/component/${component.slug}`)}
            >
              <View style={styles.componentHeader}>
                <Text style={styles.componentName}>{component.name}</Text>
                <Badge
                  variant={
                    component.category === 'ui'
                      ? 'default'
                      : component.category === 'forms'
                      ? 'info'
                      : component.category === 'feedback'
                      ? 'warning'
                      : 'success'
                  }
                >
                  {categoryLabels[component.category]}
                </Badge>
              </View>
              <Text style={styles.componentDescription}>{component.description}</Text>
              <View style={styles.statsContainer}>
                {component.props && (
                  <View style={styles.statBadge}>
                    <Ionicons name="code-outline" size={12} color={colors.textSecondary} />
                    <Text style={styles.statText}>{component.props.length} props</Text>
                  </View>
                )}
                <View style={styles.statBadge}>
                  <Ionicons name="arrow-forward-outline" size={12} color={colors.textSecondary} />
                  <Text style={styles.statText}>Ver detalhes</Text>
                </View>
              </View>
            </Card>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>Nenhum componente encontrado</Text>
          </View>
        )}
        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
