import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';

const products = [
  {
    id: 1,
    code: 'BRG001',
    name: 'Laptop Lenovo',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: 2,
    code: 'BRG002',
    name: 'Keyboard Logitech',
    category: 'Aksesoris',
    stock: 30,
  },
  {
    id: 3,
    code: 'BRG003',
    name: 'Mouse Wireless',
    category: 'Aksesoris',
    stock: 20,
  },
  {
    id: 4,
    code: 'BRG004',
    name: 'Monitor Samsung',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: 5,
    code: 'BRG005',
    name: 'Flashdisk Sandisk',
    category: 'Aksesoris',
    stock: 50,
  },
  {
    id: 6,
    code: 'BRG006',
    name: 'Pulpen',
    category: 'ATK',
    stock: 100,
  },
  {
    id: 7,
    code: 'BRG007',
    name: 'Kertas A4',
    category: 'ATK',
    stock: 60,
  },
  {
    id: 8,
    code: 'BRG008',
    name: 'Printer Epson',
    category: 'Elektronik',
    stock: 7,
  },
  {
    id: 9,
    code: 'BRG009',
    name: 'Scanner Canon',
    category: 'Elektronik',
    stock: 8,
  },
  {
    id: 10,
    code: 'BRG010',
    name: 'Headset Bluetooth',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: 11,
    code: 'BRG011',
    name: 'Buku Tulis',
    category: 'ATK',
    stock: 75,
  },
  {
    id: 12,
    code: 'BRG012',
    name: 'Stapler',
    category: 'ATK',
    stock: 15,
  },
  {
    id: 13,
    code: 'BRG013',
    name: 'Kabel HDMI',
    category: 'Aksesoris',
    stock: 20,
  },
  {
    id: 14,
    code: 'BRG014',
    name: 'Proyektor Epson',
    category: 'Elektronik',
    stock: 5,
  },
  {
    id: 15,
    code: 'BRG015',
    name: 'Mouse Pad',
    category: 'Aksesoris',
    stock: 40,
  },
  {
    id: 16,
    code: 'BRG016',
    name: 'Meja Kantor',
    category: 'Furniture',
    stock: 12,
  },
  {
    id: 17,
    code: 'BRG017',
    name: 'Kursi Kantor',
    category: 'Furniture',
    stock: 20,
  },
  {
    id: 18,
    code: 'BRG018',
    name: 'Sapu Lantai',
    category: 'Peralatan Kebersihan',
    stock: 15,
  },
  {
    id: 19,
    code: 'BRG019',
    name: 'Tempat Sampah',
    category: 'Peralatan Kebersihan',
    stock: 20,
  },
];

const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
  'Peralatan Kebersihan',
];

// PILIHAN BONUS FILTER STOK
const stockOptions = [
  'Semua Stok',
  'Stok Tersedia',
  'Stok Menipis',
  'Stok Habis',
];

export default function ProductScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  // STATE BONUS FILTER STOK
  const [stockFilter, setStockFilter] = useState('Semua Stok');

  // PENCARIAN DAN FILTER BARANG
  const filteredProducts = products.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Semua' ||
      item.category === category;

    // BONUS FILTER KONDISI STOK
    const matchesStock =
      stockFilter === 'Semua Stok' ||
      (stockFilter === 'Stok Tersedia' && item.stock > 10) ||
      (stockFilter === 'Stok Menipis' &&
        item.stock >= 1 &&
        item.stock <= 10) ||
      (stockFilter === 'Stok Habis' && item.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  // DETAIL BARANG
  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode Barang: ${item.code}\n\n` +
      `Nama Barang: ${item.name}\n\n` +
      `Kategori: ${item.category}\n\n` +
      `Stok: ${item.stock}`
    );
  };

  // TAMPILAN SETIAP BARANG
  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.categoryText}>
          {item.category}
        </Text>
      </View>

      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          stok
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Kelola inventori barang gudang
      </Text>

      {/* KOLOM PENCARIAN */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari kode atau nama barang..."
          placeholderTextColor="#ad9caf"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* FILTER KATEGORI */}
      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <View style={styles.categoryContainer}>
        {categories.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              category === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* BONUS NOMOR 20: FILTER KONDISI STOK */}
      <Text style={styles.filterTitle}>
        Filter Kondisi Stok
      </Text>

      <View style={styles.categoryContainer}>
        {stockOptions.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              stockFilter === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setStockFilter(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                stockFilter === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* JUMLAH BARANG */}
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {filteredProducts.length} barang ditemukan
        </Text>

        {search.length > 0 && (
          <Text style={styles.searchResult}>
            Pencarian: "{search}"
          </Text>
        )}
      </View>

      {/* DAFTAR BARANG */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📭</Text>

            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata kunci atau
              kategori yang berbeda.
            </Text>
          </View>
        }
      />
    </View>
  );
}

// STYLING APLIKASI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#4d174a',
  },

  subtitle: {
    fontSize: 13,
    color: '#7c6b80',
    marginTop: 5,
    marginBottom: 18,
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#4d1744',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#44174d',
    marginBottom: 10,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    marginRight: 8,
    marginBottom: 8,
  },

  categoryButtonActive: {
    backgroundColor: '#8017aa',
  },

  categoryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7d6b80',
  },

  categoryButtonTextActive: {
    color: '#ffffff',
  },

  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4d174a',
  },

  searchResult: {
    fontSize: 11,
    color: '#b52886',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#f8eafc',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#b52886',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4d174a',
    marginTop: 2,
  },

  categoryText: {
    fontSize: 11,
    color: '#7c6b80',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#8017aa',
  },

  stockText: {
    fontSize: 10,
    color: '#7c6b80',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#4d174a',
  },

  emptyText: {
    fontSize: 13,
    color: '#7c6b80',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },
});