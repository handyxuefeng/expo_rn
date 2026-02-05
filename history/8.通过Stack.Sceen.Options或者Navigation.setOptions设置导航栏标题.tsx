import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter,Stack,useGlobalSearchParams,useNavigation } from "expo-router";

export default function Details() {
  const router = useRouter();
  const navigation = useNavigation()

  const parmas:any = useGlobalSearchParams();

  console.log('收到的参数=',parmas)

  const setTitle = ()=>{
    navigation.setOptions({
      title:"利用navigation.setOptions动态设置标题"
    })
  }

  return (
    <View style={styles.container}>
      <Text>时间戳:{Date.now()*1}</Text>
      {
        parmas?<Text>收到的参数:{JSON.stringify(parmas)}</Text>:null
      }
      <Text style={styles.title}>这里是详情页</Text>

      <TouchableOpacity onPress={() => router.navigate("/detail")}>
        <Text style={styles.buttonText}>再次跳转（navigate）</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/detail")}>
        <Text style={styles.buttonText}>跳转（router.push ）强制推入</Text>
      </TouchableOpacity>

       <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>
          返回（back）
        </Text>
      </TouchableOpacity>


      <TouchableOpacity onPress={setTitle}>
        <Text style={styles.backText}>
         动态设置标题
        </Text>
      </TouchableOpacity>


      <Stack.Screen options={{
        title: parmas.courname?parmas.courname:"详情页"
      }}/>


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
  buttonText: {
    marginTop: 20,
    fontSize: 25,
    color: "#ff7f6f",
  },
  backText: {
    marginTop: 20,
    fontSize: 25,
    color: "#67c1b5",
  },
});
