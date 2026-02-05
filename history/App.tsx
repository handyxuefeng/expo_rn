import { useState } from "react";
import {
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  RefreshControl,
  Switch,
  Alert,
  Button,
  Dimensions,
  View,
  StatusBar,
  Image,
} from "react-native";
import { Image as ExpoImage } from "expo-image";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  const { width, height } = Dimensions.get("window");
  const onPressOne = () =>
    Alert.alert("提示信息", "你想干嘛？", [
      { text: "确定", onPress: () => console.log("确认了") },
    ]);

  const onPressTwo = () =>
    Alert.alert("提示信息", "你又想干嘛？", [
      {
        text: "取消",
        onPress: () => console.log("取消了"),
      },
      { text: "确定", onPress: () => console.log("确认了") },
    ]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Button title={"你点我撒？"} onPress={onPressOne} />
        <Button title={"你再点我撒？"} onPress={onPressTwo} />
        <View>
          <Text>ReactNative 中image组件</Text>
        </View>
        <Image
          source={{
            uri: "https://gips3.baidu.com/it/u=1958710582,3728869613&fm=3042&app=3042&f=JPEG&wm=1,baiduai3,0,0,13,9&wmo=5,5&w=1024&h=1024",
          }}
          style={styles.image}
        />
        <View>
          <Text>expo 中image组件</Text>
        </View>
        <ExpoImage
          source={{
            uri: "https://gips1.baidu.com/it/u=3874647369,3220417986&fm=3028&app=3028&f=JPEG&fmt=auto?w=720&h=1280",
          }}
          style={styles.image}
        />
        <Switch onValueChange={toggleSwitch} value={isEnabled} />
        <StatusBar />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  image: {
    width: 200,
    height: 200,
  },
});
