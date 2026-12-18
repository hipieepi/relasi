import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuKontak from '@/components/KartuKontak';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDaftarKontak } from '@/lib/api';

export default function Beranda() {
  const router = useRouter();
  const [daftarKontak, setDaftarKontak] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [penting, setPenting] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [urutNaik, setUrutNaik] = useState(true);

  async function muatKontak() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarKontak();
      setDaftarKontak(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatKontak();
  }, []);

  function ubahPenting(id) {
    if (penting.includes(id)) {
      setPenting(penting.filter((idPenting) => idPenting !== id));
    } else {
      setPenting([...penting, id]);
    }
  }

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatKontak} />;
  }

  const kata = kataKunci.toLowerCase();

  // filter menghasilkan array baru, jadi sort di bawah tidak mengubah data asli.
  const kontakTampil = daftarKontak
    .filter((kontak) =>
      `${kontak.firstName} ${kontak.lastName}`.toLowerCase().includes(kata)
    )
    .sort((a, b) =>
      urutNaik
        ? a.firstName.localeCompare(b.firstName)
        : b.firstName.localeCompare(a.firstName)
    );

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Direktori kontakmu</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari nama kontak..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisInfo}>
          <Text style={styles.jumlah}>{kontakTampil.length} kontak ditemukan</Text>
          <Pressable
            style={styles.tombolUrut}
            onPress={() => setUrutNaik(!urutNaik)}
          >
            <Ionicons name="swap-vertical" size={16} color={WARNA.utama} />
            <Text style={styles.teksUrut}>{urutNaik ? 'A-Z' : 'Z-A'}</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={kontakTampil}
        keyExtractor={(kontak) => kontak.id.toString()}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuKontak
            kontak={item}
            penting={penting.includes(item.id)}
            onTekan={() => router.push(`/kontak/${item.id}`)}
            onTekanPenting={() => ubahPenting(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Kontak tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain, misalnya nama depan atau nama belakang.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: WARNA.utamaMuda,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  teksUrut: {
    fontSize: 13,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});