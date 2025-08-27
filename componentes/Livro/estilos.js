import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    margin: 10,
    backgroundColor: "#f0efef",
    overflow: "hidden",
    width: 180,
    padding: 10,
    borderWidth: 1,
    elevation: 4,
  },
  imgWrapper: {
    position: "relative", 
    width: "100%",
    height: 200,        
    borderRadius: 10,
    overflow: "hidden",
  },
  img: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 10,
  },
  pageCount_authors: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)", // 
    paddingVertical: 5,
    paddingHorizontal: 8,
    justifyContent: "space-between",
  },
  texto: {
    color: "#fff",
    fontSize: 10,
    textAlign: 'center',
  },
  titulo: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: "#000000",
    marginVertical: 10,
  },
});

export default estilos;