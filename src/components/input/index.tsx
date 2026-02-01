import { TextInput, TextInputProps } from "react-native";
import styles from "./styles";

import { colors } from "@/styles/colors";

// Para trocar a cor de um placeholder agente usa a propriedade placeholderTextColor=color

export function Input({ ...rest }: TextInputProps) {
    return (
        <TextInput 
        style={styles.container}
        placeholderTextColor={colors.gray[400]}
            {...rest}
        />
    )
}