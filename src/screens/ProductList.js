import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { products } from '../data/products';

const C = {
  bg: '#0D0D12',
  surface: '#16161E',
  surface2: '#1E1E28',
  accent: '#8B5CF6',
  text: '#FFFFFF',
  textMuted: '#6B6B7A',
  textSub: '#9A9AA8',
  border: '#2A2A35',
};

export default function ProductList() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => dispatch(addToCart(item))}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardOverlay} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardCategory}>{item.category}</Text>
        <View style={styles.cardBottom}>
          <Text style={styles.cardName}>{item.name}</Text>
          <Text style={styles.cardPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFeatured = () => (
    <View style={styles.featuredBanner}>
      <Text style={styles.featuredLabel}>SIGNATURE SCENTS</Text>
      <Text style={styles.featuredTitle}>The Moroccan Sunset{'\n'}Series</Text>
      <TouchableOpacity style={styles.featuredBtn}>
        <Text style={styles.featuredBtnText}>DISCOVER NOW</Text>
      </TouchableOpacity>
    </View>
  );

  const renderNewsletter = () => (
    <View style={styles.newsletter}>
      <Text style={styles.newsletterLabel}>Be the First to Know</Text>
      <Text style={styles.newsletterTitle}>Indulge in the Art of Scents{'\n'}The Signature Series.</Text>
      <Text style={styles.newsletterSub}>
        Experience a symphony of notes crafted for those who define elegance through their scent.
      </Text>
      <View style={styles.newsletterRow}>
        <TextInput
          placeholder="Email address"
          placeholderTextColor={C.textMuted}
          style={styles.newsletterInput}
        />
        <TouchableOpacity style={styles.newsletterBtn}>
          <Text style={styles.newsletterBtnText}>JOIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.hamburger}>☰</Text>
        <Text style={styles.logo}>MYKONOS</Text>
        <Text style={styles.searchIcon}>⌕</Text>
      </View>

      {/* Product List */}
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.searchWrap}>
            <Text style={styles.searchPre}>🔍</Text>
            <TextInput
              placeholder="Search the collection..."
              placeholderTextColor={C.textMuted}
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>
        }
        ListFooterComponent={
          <>
            {renderFeatured()}
            {filtered.length > 2 && renderNewsletter()}
          </>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  hamburger: { fontSize: 20, color: C.text },
  logo: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 4,
    color: C.accent,
  },
  searchIcon: { fontSize: 22, color: C.text },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 0,
    marginBottom: 12,
    backgroundColor: C.surface,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 14,
    height: 42,
  },
  searchPre: { fontSize: 14, marginRight: 8, color: C.textMuted },
  searchInput: { flex: 1, color: C.text, fontSize: 14 },

  list: { paddingHorizontal: 16, paddingBottom: 24, paddingTop: 4 },

  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: C.surface,
    height: 260,
    marginBottom: 12,
  },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  cardCategory: {
    fontSize: 10,
    letterSpacing: 2,
    color: C.textSub,
    marginBottom: 4,
    fontWeight: '600',
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardName: { fontSize: 16, fontWeight: '700', color: C.text, flex: 1 },
  cardPrice: { fontSize: 16, fontWeight: '700', color: C.text },

  featuredBanner: {
    backgroundColor: C.surface2,
    borderRadius: 16,
    padding: 24,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  featuredLabel: { fontSize: 10, letterSpacing: 2, color: C.accent, marginBottom: 8, fontWeight: '600' },
  featuredTitle: { fontSize: 28, fontWeight: '800', color: C.text, lineHeight: 34, marginBottom: 16 },
  featuredBtn: {
    alignSelf: 'flex-start',
    backgroundColor: C.accent,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
  },
  featuredBtnText: { fontSize: 11, fontWeight: '700', letterSpacing: 1.5, color: C.text },

  newsletter: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 28,
    paddingBottom: 32,
    alignItems: 'center',
  },
  newsletterLabel: { fontSize: 10, letterSpacing: 2, color: C.textMuted, marginBottom: 12, fontWeight: '600' },
  newsletterTitle: { fontSize: 30, fontWeight: '800', color: C.text, textAlign: 'center', lineHeight: 36, marginBottom: 10 },
  newsletterSub: { fontSize: 13, color: C.textMuted, textAlign: 'center', lineHeight: 20, marginBottom: 20, paddingHorizontal: 20 },
  newsletterRow: { flexDirection: 'row', gap: 8, width: '100%', paddingHorizontal: 4 },
  newsletterInput: {
    flex: 1,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: C.text,
    fontSize: 14,
  },
  newsletterBtn: {
    backgroundColor: C.accent,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
  },
  newsletterBtnText: { color: C.text, fontWeight: '700', fontSize: 13 },
});