import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuKontak({
  kontak,
  penting,
  onTekan,
  onTekanPenting,
}) {
  return (
    <Pressable style={styles.kartu} onPress={onTekan}>
      <Image source={{ uri: kontak.image }} style={styles.foto} />
      <View style={styles.teks}>
        <Text style={styles.nama} numberOfLines={1}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.jabatan} numberOfLines={1}>
          {kontak.company.title}
        </Text>
        <Text style={styles.perusahaan} numberOfLines={1}>
          {kontak.company.name}
        </Text>
        <View style={styles.baris}>
          <Ionicons name="location-outline" size={14} color={WARNA.utama} />
          <Text style={styles.kota} numberOfLines={1}>
            {kontak.address.city}
          </Text>
        </View>
      </View>
      <Pressable onPress={onTekanPenting} hitSlop={8}>
        <Ionicons
          name={penting ? 'star' : 'star-outline'}
          size={24}
          color={penting ? WARNA.bintang : WARNA.teksRedup}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 12,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: WARNA.latarGambar,
  },
  teks: {
    flex: 1,
    gap: 2,
  },
  nama: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  jabatan: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.utama,
  },
  perusahaan: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  baris: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  kota: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});