import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>M</Text>
        </View>

        <Text style={styles.name}>Siti Nuraeni Muffidah</Text>
        <Text style={styles.nim}>202413008</Text>
        <Text style={styles.prodi}>Sistem Informasi</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informasi Akun</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Siti Nuraeni Muffidah</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>202413008</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran
          React Native yang dikembangkan
          secara bertahap.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    paddingHorizontal: 20,
    paddingTop: 55,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#7b17aa',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#4d174d',
  },
  nim: {
    fontSize: 13,
    color: '#9928b5',
    marginTop: 4,
  },
  prodi: {
    fontSize: 13,
    color: '#806b80',
    marginTop: 3,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#44174d',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf0f3',
  },
  label: {
    fontSize: 12,
    color: '#806b79',
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4b174d',
  },
  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#7f6b80',
  },
});