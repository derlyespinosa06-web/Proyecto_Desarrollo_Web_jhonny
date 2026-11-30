import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface Props {
    texto: string;
    onPress: () => void;
}

export default function Boton({ texto, onPress }: Props) {
    return (
        <TouchableOpacity style={estilos.Boton} onPress={onPress}>
            <Text style={estilos.textoBoton}>{texto}</Text>
        </TouchableOpacity>
    );
}

const estilos = StyleSheet.create({
    Boton: {
        backgroundColor: "#2e3c7d",
        borderRadius: 6,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 15,
        paddingVertical: 8,
        marginVertical: 4,
    },
    textoBoton: {
        color: "#ffffff",
        fontWeight: "bold",
    },
});
