import { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";

import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";

import styles from "./styles";
import { colors } from "@/styles/colors";
import { LinkStorage } from "@/storage/link-storage";

import { Categories } from "@/components/categories";
import { Input } from "@/components/input";
import { Button } from "@/components/button";

// Para voltar para a tela anterior agente usa o router.back()

// Se eu não quiser que o input tente corrigir para mim, eu uso a propriedade autoCorrect={false}
// O Alert é um componente que serve para mandar um alerta para o usuário
// A propriedade autoCapitalize serve para não deixar letras minusculas no princípio

export default function Add() {

    const [name, setName] = useState("")
    const [url, setUrl] = useState("")
    const [category, setCategory] = useState("")

    async function handleAdd() {
        try {
            if(!category) return Alert.alert("Categoria", "Selecione a categoria")

            if(!name || name.trim() === "" || name.length < 4) return Alert.alert("Nome", "Selecione um nome")

            if(!url || url.trim() === "" || url.length < 4) return Alert.alert("URL", "Selecione a URL")

            await LinkStorage.save({
                id: new Date().getTime().toString(),
                name,
                url,
                category
            })

           Alert.alert("Sucesso", "Novo link adicionado", [
            { text: "Ok", onPress: () => router.back() }
           ])

        } catch (error) {
            Alert.alert("Erro", "Não foi possível salvar o link")
            console.log(error)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.replace("/index")}>
                    <MaterialIcons name="arrow-back" size={32} color={colors.gray[200]} />
                </TouchableOpacity>
                
                <Text style={styles.title}>Novo</Text>
            </View>

            <Text style={styles.label}>
                Selecione uma categoria
            </Text>
            <Categories onChange={setCategory} selected={category}/>

            <View style={styles.form}>
                <Input placeholder="Nome" onChangeText={(value) => setName(value)} autoCorrect={false}/>
                <Input placeholder="URL" onChangeText={setUrl} autoCorrect={false} autoCapitalize="none"/>
                <Button title="Adicionar" onPress={handleAdd}/>
            </View>
        </View>
    )
}