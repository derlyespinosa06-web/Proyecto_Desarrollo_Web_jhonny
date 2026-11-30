import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import Boton from "@/components/Boton";

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(1);
  const valorUnitario = 18000;

  return (
    <ThemedView style={estilos.contenedor}>
      <ThemedText type="title" style={estilos.titulo}>
        Nombre Producto
      </ThemedText>
      <ThemedText style={estilos.valores}>
        Valor Unitario: ${valorUnitario}
      </ThemedText>
      <ThemedText style={estilos.valores}>Cantidad: {cantidad}</ThemedText>

      <Boton texto="Aumentar" onPress={() => setCantidad(cantidad + 1)} />
      <Boton
        texto="Disminuir"
        onPress={() => cantidad > 0 && setCantidad(cantidad - 1)}
      />

      <ThemedText type="defaultSemiBold" style={estilos.valores}>
        Valor total: ${cantidad * valorUnitario}
      </ThemedText>
    </ThemedView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    borderRadius: 6,
    borderWidth: 5,
    borderColor: "#502596",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    width: "50%",
  },
  valores: {
    fontSize: 20,
    marginVertical: 4,
  },
  titulo: {
    color: "#44e667",
    fontSize: 30,
    marginBottom: 10,
  },
});
