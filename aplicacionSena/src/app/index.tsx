import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet, Text, View } from "react-native";

const inicio = () => {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>AppSena</Text>
      {/* Usar mis componentes */}
      <TarjetaPadre />
    </View>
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
  },
});
