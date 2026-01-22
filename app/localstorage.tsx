import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Text, TextInput } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LocalStorage() {
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [umur, setUmur] = useState("");
  const [jurusan, setJurusan] = useState("");

  const storeData = async () => {
    await AsyncStorage.setItem("name", name);
    await AsyncStorage.setItem("kelas", kelas);
    await AsyncStorage.setItem("umur", umur);
    await AsyncStorage.setItem("jurusan", jurusan);
  };

  const getData = async () => {
    const storedName = await AsyncStorage.getItem("name");
    const storedKelas = await AsyncStorage.getItem("kelas");
    const storedUmur = await AsyncStorage.getItem("umur");
    const storedJurusan = await AsyncStorage.getItem("jurusan");
    if (storedName) setName(storedName);
    if (storedKelas) setKelas(storedKelas);
    if (storedUmur) setUmur(storedUmur);
    if (storedJurusan) setJurusan(storedJurusan);
  };

  const removeData = async () => {
    await AsyncStorage.removeItem("name");
    await AsyncStorage.removeItem("kelas");
    await AsyncStorage.removeItem("umur");
    await AsyncStorage.removeItem("jurusan");
    setName("");
    setKelas("");
    setUmur("");
    setJurusan("");
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <SafeAreaView>
      <Text>Nama : {name}</Text>
      <Text>Kelas : {kelas}</Text>
      <Text>Umur : {umur}</Text>
      <Text>Jurusan : {jurusan}</Text>
      <TextInput placeholder="Masukkan Nama" onChangeText={setName} />
      <TextInput placeholder="Masukkan Kelas" onChangeText={setKelas} />
      <TextInput placeholder="Masukkan Umur" onChangeText={setUmur} />
      <TextInput placeholder="Masukkan Jurusan" onChangeText={setJurusan} />

      <Button title="Simpan" onPress={storeData} />
      <Button title="Hapus" onPress={removeData} />
      <Button title="Ambil" onPress={getData} />
    </SafeAreaView>
  );
}
