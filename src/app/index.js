import { ScrollView, StyleSheet, Text, View } from 'react-native';
import KartuKontak from '@/components/KartuKontak';
import { WARNA } from '@/constants/warna';
import { DAFTAR_KONTAK } from '@/data/kontak';

// Tantangan: urut berdasarkan nama depan (A sampai Z).
const KONTAK_URUT = [...DAFTAR_KONTAK].sort((a, b) =>
  a.firstName.localeCompare(b.firstName)
);

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
      <Text style={styles.judul}>Direktori kontakmu</Text>

      <View>
        {KONTAK_URUT.map((kontak) => (
          <KartuKontak key={kontak.id} kontak={kontak} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
});