import {useState} from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
const teststr =`
君不见黄河之水天上来，奔流到海不复回。
            君不见高堂明镜悲白发，朝如青丝暮成雪。
            人生得意须尽欢，莫使金樽空对月。 天生我材必有用，千金散尽还复来。
            烹羊宰牛且为乐，会须一饮三百杯。 岑夫子，丹丘生，将进酒，杯莫停。
            与君歌一曲，请君为我倾耳听。 钟鼓馔玉不足贵，但愿长醉不愿醒。
            古来圣贤皆寂寞，惟有饮者留其名。 陈王昔时宴平乐，斗酒十千恣欢谑。
            主人何为言少钱，径须沽取对君酌。 五花马、千金裘，
            呼儿将出换美酒，与尔同销万古愁。
`
export default function App() {
  const [data,setData]=useState(teststr)
  const [refreshing,setRefreshing]=useState(false)
  const onRefresh=()=>{
    setRefreshing(true)
    // 模拟重新读取接口
    console.log('开始读取接口了');
    setData(data.repeat(2))
    setTimeout(() => {
      setRefreshing(false);
    }, 2000)
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
           refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={'#1f99b0'}/>}
        >
          <Text style={styles.content}>
            {data}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    fontSize: 60,
  },
});
