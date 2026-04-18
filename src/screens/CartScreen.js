import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import {
  clearCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from '../store/cartSlice';

const C = {
  bg: '#0D0D12',
  surface: '#16161E',
  surface2: '#1E1E28',
  accent: '#8B5CF6',
  text: '#FFFFFF',
  textMuted: '#6B6B7A',
  textSub: '#9A9AA8',
  border: '#2A2A35',
  green: '#4ADE80',
};

export default function CartScreen() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * 0.11); // PPN 11%
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor={C.bg} />
        <View style={styles.header}>
          <Text style={styles.hamburger}>☰</Text>
          <Text style={styles.logo}>MYKONOS</Text>
          <Text style={styles.searchIcon}>⌕</Text>
        </View>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyIcon}>🛍</Text>
          <Text style={styles.emptyTitle}>Your selection is empty.</Text>
          <Text style={styles.emptySub}>Add items from the atelier to begin.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemCategory}>{item.category}</Text>
        <Text style={styles.itemName}>{item.name}</Text>
        <View style={styles.itemBottom}>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(decrementQuantity(item.id))}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyNum}>{String(item.quantity).padStart(2, '0')}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(incrementQuantity(item.id))}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.itemPrice}>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => dispatch(removeFromCart(item.id))}
      >
        <Text style={styles.deleteBtnText}>🗑</Text>
      </TouchableOpacity>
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

      <FlatList 
        data={cartItems}
        keyExtractor={i => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.pageTitle}>Your Fragrance{'\n'}Wardrobe</Text>
            <Text style={styles.pageSub}>You have {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} awaiting curation.</Text>
          </View>
        }
        renderItem={renderItem}
        ListFooterComponent={
          <>
            {/* Clear cart */}
            <TouchableOpacity
              style={styles.clearRow}
              onPress={() => dispatch(clearCart())}
            >
              <Text style={styles.clearText}>🗑  CLEAR CART</Text>
            </TouchableOpacity>

            {/* Order Summary */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>Rp {subtotal.toLocaleString('id-ID')}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Shipping</Text>
                <Text style={styles.summaryShipping}>COMPLIMENTARY</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax (Estimated)</Text>
                <Text style={styles.summaryValue}>Rp {tax.toLocaleString('id-ID')}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <View>
                  <Text style={styles.totalValue}>Rp {total.toLocaleString('id-ID')}</Text>
                  <Text style={styles.totalSub}>INCLUSIVE OF ALL DUTIES</Text>
                </View>
              </View>
            </View>

            {/* CTA */}
            <TouchableOpacity style={styles.cta}>
              <Text style={styles.ctaText}>COMPLETE PURCHASE  →</Text>
            </TouchableOpacity>

            <Text style={styles.secureText}>
              SECURE ENCRYPTED CHECKOUT POWERED BY MYKONOS PAY
            </Text>
          </>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  hamburger: { fontSize: 20, color: C.text },
  logo: { fontSize: 16, fontWeight: '700', letterSpacing: 4, color: C.accent },
  searchIcon: { fontSize: 22, color: C.text },

  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: C.text, marginBottom: 8 },
  emptySub: { fontSize: 14, color: C.textMuted },

  list: { paddingHorizontal: 20, paddingBottom: 40 },

  listHeader: { marginBottom: 24 },
  pageTitle: { fontSize: 34, fontWeight: '800', color: C.text, lineHeight: 40, marginBottom: 6 },
  pageSub: { fontSize: 14, color: C.textMuted },

  cartItem: {
    flexDirection: 'row',
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'flex-start',
  },
  itemImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: C.surface2 },
  itemInfo: { flex: 1, marginLeft: 12, paddingRight: 8 },
  itemCategory: { fontSize: 9, letterSpacing: 2, color: C.textMuted, fontWeight: '600', marginBottom: 3 },
  itemName: { fontSize: 15, fontWeight: '700', color: C.text, lineHeight: 20, marginBottom: 10 },
  itemBottom: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface2,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
  },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 5 },
  qtyBtnText: { color: C.text, fontSize: 16, fontWeight: '400' },
  qtyNum: { color: C.text, fontSize: 13, fontWeight: '600', minWidth: 24, textAlign: 'center' },
  itemPrice: { fontSize: 16, fontWeight: '700', color: C.accent },

  deleteBtn: { padding: 4 },
  deleteBtnText: { fontSize: 16 },

  clearRow: { alignItems: 'flex-end', marginBottom: 20 },
  clearText: { fontSize: 11, letterSpacing: 1.5, color: C.textMuted, fontWeight: '600' },

  summaryCard: {
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.border,
  },
  summaryTitle: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { fontSize: 14, color: C.textMuted },
  summaryValue: { fontSize: 14, color: C.text, fontWeight: '500' },
  summaryShipping: { fontSize: 12, color: '#4ADE80', fontWeight: '700', letterSpacing: 0.5 },

  divider: { height: 1, backgroundColor: C.border, marginVertical: 12 },

  totalLabel: { fontSize: 18, fontWeight: '700', color: C.text },
  totalValue: { fontSize: 28, fontWeight: '800', color: C.text, textAlign: 'right' },
  totalSub: { fontSize: 9, letterSpacing: 1, color: C.textMuted, textAlign: 'right', marginTop: 2 },

  cta: {
    backgroundColor: C.accent,
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 14,
  },
  ctaText: { color: C.text, fontSize: 14, fontWeight: '700', letterSpacing: 1.5 },

  secureText: {
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1,
    color: C.textMuted,
    lineHeight: 14,
  },
});
