// Navegação
import { Stack } from "expo-router"
import { colors } from "@/styles/colors"

// Para configurar as opções de tela do header agente usa o screenOptions
// Se agente utilizar o headerShown: false, ele basicamente esconde o header
// Se agente utilizar o contentStyle: { backgroundColor: "red" }, ele basicamente adiciona cor no fundo do app

export default function Layout() {

    const backgroundColor = colors.gray[950]

    return <Stack screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor }
    }}/>
}