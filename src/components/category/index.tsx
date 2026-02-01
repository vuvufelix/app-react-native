import { Text, Pressable, PressableProps } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { colors } from "@/styles/colors"
import styles from "./styles"

// O pressable também é um componente de toque, so que o presseble não tem um feedback visual

type Props = PressableProps & {
    name: string,
    icon: keyof typeof MaterialIcons.glyphMap,
    isSelected: boolean
}

export function Category({ name, isSelected, icon, ...rest }: Props) {

    const color = isSelected ? colors.green[300] : colors.gray[400]

    return (
        <Pressable style={styles.container} {...rest}>
            <MaterialIcons name={ icon } size={16} color={color} />
            {/*Neste caso ele vai sobre escrever a propria cor que está configurada no style por valor da { color } */}
            <Text style={[styles.name, { color }]}>{ name }</Text>
        </Pressable>
    )
}