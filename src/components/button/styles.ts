import { StyleSheet } from "react-native";
import { colors } from "@/styles/colors";

const styles = StyleSheet.create({
    container: {
        width: "100%",
        padding: 14,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
        height: 52,
        backgroundColor: colors.green[300]
    },

    title: {
        fontSize: 16,
        color: colors.green[900],
        fontWeight: "600"
    }
})

export default styles