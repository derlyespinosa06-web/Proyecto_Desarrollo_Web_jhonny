import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";

const inicio = () => {
  return (
    <ThemedView style={estilos.contenedor}>
      <ThemedText type="title" style={estilos.titulo}>
        AppSena
      </ThemedText>
      {/* Usar mis componentes : */}
      <TarjetaPadre />
    </ThemedView>
  );
};

export default inicio;

const estilos = StyleSheet.create({
  titulo: {
    color: "#fd0909",
    fontSize: 30,
    marginBottom: 20,
  },
  contenedor: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
