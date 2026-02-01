import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native"

import styles from "./styles"

type Props = TouchableOpacityProps & {
    title: string
}

// Para controlar a opacidade agente utiliza a seguinte propriedade: activeOpacity={0.7}

export function Button({ title, ...rest }: Props) {
    return(
        <TouchableOpacity style={styles.container} {...rest} activeOpacity={0.7}>
            <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>
    )
}