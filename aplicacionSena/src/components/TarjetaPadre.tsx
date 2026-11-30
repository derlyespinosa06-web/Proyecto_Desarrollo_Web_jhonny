import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Boton from "@/components/Boton";

export default function TarjetaPadre() {
    const [cantidad, setCantidad] = useState(1);
    const valorUnitario = 18000;

    return (
        <View style={estilos.contenedor}>
            <Text style={estilos.titulo}>Nombre Producto</Text>
            <Text style={estilos.valores}>Valor Unitario: ${valorUnitario}</Text>
            <Text style={estilos.valores}>Cantidad: {cantidad}</Text>

            <Boton texto="Aumentar" onPress={() => setCantidad(cantidad + 1)} />
            <Boton
                texto="Disminuir"
                onPress={() => cantidad > 0 && setCantidad(cantidad - 1)}
            />

            <Text style={estilos.valores}>
                Valor total: ${cantidad * valorUnitario}
            </Text>
        </View>
    );
}

const estilos = StyleSheet.create({
    contenedor: {
        backgroundColor: "#c0c0dc",
        borderRadius: 6,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    valores: {
        color: "#8f4eda",
        fontSize: 20,
        marginVertical: 4,
    },
    titulo: {
        color: "#7677c7",
        fontSize: 30,
        marginBottom: 10,
    },
});
