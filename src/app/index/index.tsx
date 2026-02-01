import { 
    Text ,
    View, 
    Image, 
    TouchableOpacity, 
    FlatList, 
    Modal,
    Alert,
    Linking
} from "react-native"

import styles from "./styles"
import { MaterialIcons } from "@expo/vector-icons"
import { router, useFocusEffect } from "expo-router"
import { useState, useEffect, useCallback } from "react"

import { colors } from "@/styles/colors"
import { LinkStorage } from "@/storage/link-storage"

import { Categories } from "@/components/categories"
import { categories } from "@/utils/categories"
import { Link } from "@/components/link"
import { Option } from "@/components/option"


// O View funciona como uma div
// O Text é tudo que tem escrita
// O Image é usado para colocar imagem no react native
// Para colocar imagem agente usa <Image source={require("caminho")} />
// Para utilizar icones no React Native agente pode utilizar o materialicons, fazendo isso: import { MaterialIcons } from "@expo/vector-icons"
// O TouchableOpacity é um componente de toque
// Dentro do TouchableOpacity agente tem a propriedade activeOpacity={0.3}, ele funciona como o trnasition-duration
// O componente Modal do react native serve para agente criar modal
// A propriedade visible do modal diz se o modal esta visivel ou não. ex: visible={false}
// tambem tem a propriedade que diz que o Modal é transparente. ex: transparent

// Para criar rotas agente usa o router do expo-router
// Ex: import { router } from "expo-router"
// Uso: router.navigate("/add")

// O useFocusEffect é utilizda sempre que queremos renderizar dados que estão armazenadas no localStorage
// Para colocar animação na nossa Modal agente usa a propriedade animationType="slide"

// Para trabalhar com o link no react native agente usa o componente Linking do react native. ex: Linking.openURL("url")

export default function Index() {

    const [category, setCategory] = useState(categories[0].name)
    const [links, setLinks] = useState<LinkStorage[]>([])
    const [link, setLink] = useState<LinkStorage>({} as LinkStorage)
    const [showModal, setShowModal] = useState(false)

    async function getLinks() {
        try {
            const response = await LinkStorage.get()

            const filtered = response.filter((link) => link.category === category)

            setLinks(filtered)
        } catch (error) {
            Alert.alert("Erro", "Não foi possível listar os links")
        }
    }

    function handleDetails(selected: LinkStorage) {
        setShowModal(true)
        setLink(selected)
    }

    async function linkRemove() {
        try {
            await LinkStorage.remove(link.id)
            getLinks()
            setShowModal(false)
        } catch (error) {
            Alert.alert("Erro", "Não foi possível excluir")
            console.log(error)
        }
    }

    function handleRemove() {
        Alert.alert("Exluir", "Deseja realmente exluir?", [
            { style: "cancel", text: "Não" },
            { text: "Sim", onPress: linkRemove }
        ])
    }

    async function handleOpen() {
        try {
            await Linking.openURL(link.url)
            setShowModal(false)
        } catch (error) {
            Alert.alert("Link", "Não foi possível abrir o link")
            console.log(error)
        }
    }

    useFocusEffect(
        useCallback(() => {
            getLinks()
        }, [category])
    )

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image 
                    source={require("@/assets/logo.png")} 
                    style={styles.logo}
                />

                <TouchableOpacity onPress={() => router.push("/add")}>
                    <MaterialIcons name="add" size={32} color={colors.green[300]} />
                </TouchableOpacity>

            </View>
            <Categories onChange={setCategory} selected={category} />

            <FlatList 
                data={links}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <Link 
                        name={item.name} 
                        url={item.url} 
                        onDetails={() => handleDetails(item)}
                    />
                )}
                style={styles.links}
                contentContainerStyle={styles.linksContent}
                showsVerticalScrollIndicator={false}
            />

            <Modal transparent visible={showModal} animationType="slide">
                <View style={styles.modal}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalCategory}>{link.category}</Text>
                            <TouchableOpacity onPress={() => setShowModal(false)}>
                                <MaterialIcons name="close" size={20} color={colors.gray[400]} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalLinkName}>
                            {link.name}
                        </Text>

                        <Text style={styles.modalUrl}>
                            {link.url}
                        </Text>

                        <View style={styles.modalFooter}>
                            <Option name="Exluir" icon="delete" variant="secondary" onPress={handleRemove}/>
                            <Option name="Abrir" icon="language" onPress={handleOpen}/>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}