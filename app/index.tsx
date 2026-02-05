import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter, Stack } from "expo-router";

export default function Index() {
  const router = useRouter();
  const navigate = () => {
    router.navigate("/detail");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>这里是首页</Text>

      <Text
        style={styles.title}
        onPress={() =>
          router.navigate("/detail?id=1000&code=FK1231912&courname=AI全栈开发")
        }
      >
        跳转到详情页
      </Text>

      <Text
        style={styles.title}
        onPress={() => router.navigate({
          pathname:"/courses/1000",
          params:{title:"AI"}
        })}
      >
        跳转到课程页
      </Text>

     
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
    fontSize: 12,
    fontWeight: "bold",
    color: "#e29447",
    lineHeight: 20,
  },
  buttonText: {
    marginTop: 20,
    fontSize: 25,
    color: "#ff7f6f",
  },
  link: {
    marginTop: 20,
    fontSize: 20,
    color: "#1f99b0",
  },
});
