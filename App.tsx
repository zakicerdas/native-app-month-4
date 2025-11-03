import React, { useEffect, useState, useCallback } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from "react-native";

const API_URL = "https://komiku-api.fly.dev/api/comic/popular/page/1";



export default function App() {
  const [comics, setComics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchComics = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const json = await res.json();
      const list = Array.isArray(json.data) ? json.data : json;
      setComics(list);
    } catch (err) {
      console.error("Fetch error:", err);
      Alert.alert("Gagal", "Tidak dapat memuat data komik.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComics();
  }, [fetchComics]);


  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchComics();
    setRefreshing(false);
  }, [fetchComics]);

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.85 },
      ]}
      onPress={() =>
        Alert.alert("Detail Komik", item.title + "\n" + (item.endpoint || ""))
      }
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
        onError={() => console.log("Gagal memuat gambar:", item.title)}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.type}>{item.type}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.desc || "Tidak ada deskripsi."}
        </Text>
      </View>
    </Pressable>
  );

  if (loading && comics.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={{ marginTop: 10 }}>Memuat komik populer...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>📚 Komik Populer</Text>

      <FlatList
        data={comics}
        keyExtractor={(item, index) => item.endpoint || index.toString()}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: 10 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginVertical: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  image: {
    width: 90,
    height: 120,
    borderRadius: 8,
    backgroundColor: "#ddd",
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  type: {
    fontSize: 13,
    color: "#6B7280",
    marginVertical: 4,
  },
  desc: {
    fontSize: 13,
    color: "#374151",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
