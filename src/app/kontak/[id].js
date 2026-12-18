import { useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailKontak } from '@/lib/api';

export default function DetailKontak() {
  const { id } = useLocalSearchParams();
  const [kontak, setKontak] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDetailKontak(id);
      setKontak(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <View style={styles.kepala}>
        <Image source={{ uri: kontak.image }} style={styles.foto} />
        <Text style={styles.nama}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.jabatan}>{kontak.company.title}</Text>
      </View>

      <View style={styles.baris}>
        <Pressable
          style={styles.tombol}
          onPress={() => Linking.openURL(`tel:${kontak.phone}`)}
        >
          <Ionicons name="call-outline" size={18} color="#FFFFFF" />
          <Text style={styles.teksTombol}>Telepon</Text>
        </Pressable>
        <Pressable
          style={styles.tombol}
          onPress={() => Linking.openURL(`mailto:${kontak.email}`)}
        >
          <Ionicons name="mail-outline" size={18} color="#FFFFFF" />
          <Text style={styles.teksTombol}>Email</Text>
        </Pressable>
      </View>

      <View style={styles.panel}>
        <Text style={styles.subjudul}>Informasi Kontak</Text>
        <BarisInfo label="Umur" nilai={`${kontak.age} tahun`} />
        <BarisInfo label="Email" nilai={kontak.email} />
        <BarisInfo label="Telepon" nilai={kontak.phone} />

        <Text style={styles.subjudul}>Pekerjaan dan Pendidikan</Text>
        <BarisInfo label="Jabatan" nilai={kontak.company.title} />
        <BarisInfo label="Departemen" nilai={kontak.company.department} />
        <BarisInfo label="Universitas" nilai={kontak.university} />

        <Text style={styles.subjudul}>Alamat</Text>
        <BarisInfo label="Kota" nilai={kontak.address.city} />
        <BarisInfo label="Negara" nilai={kontak.address.country} />
      </View>
    </ScrollView>
  );
}

// Komponen kecil untuk satu baris informasi (label di kiri, nilai di kanan).
function BarisInfo({ label, nilai }) {
  return (
    <View style={styles.barisInfo}>
      <Text style={styles.labelInfo}>{label}</Text>
      <Text style={styles.nilaiInfo}>{nilai}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  kepala: {
    alignItems: 'center',
    gap: 4,
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: WARNA.latarGambar,
    marginBottom: 8,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  jabatan: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.utama,
  },
  baris: {
    flexDirection: 'row',
    gap: 12,
  },
  tombol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: WARNA.utama,
    paddingVertical: 12,
    borderRadius: 12,
  },
  teksTombol: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  panel: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  subjudul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 8,
    marginBottom: 4,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: WARNA.garis,
  },
  labelInfo: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  nilaiInfo: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
});