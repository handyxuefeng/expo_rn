import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams,useGlobalSearchParams,Stack  } from "expo-router";

export default function Course() {
  //获取传递过来的参数
  const { id,x } = useLocalSearchParams();
  console.log('全局参数=====',useGlobalSearchParams(),'页面之间传递参数==',useLocalSearchParams())



  return (
    <View style={styles.container}>
      <Text style={styles.title}>这里是课程页</Text>

      <Text style={styles.info}>课程ID: {id}</Text>
      {
        x?<Text>{x}</Text>:null
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#4f9df7",
  },
  info: {
    marginTop: 20,
    fontSize: 20,
    color: "#67c1b5",
  },
  buttonText: {
    marginTop: 20,
    fontSize: 20,
    color: "#ff7f6f",
  },
});
