import { useState } from "react";
import {
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  RefreshControl,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const titles = [
  "静夜思",
  "望庐山瀑布",
  "早发白帝城",
  "黄鹤楼送孟浩然之广陵",
  "将进酒",
  "行路难·其一",
  "蜀道难",
  "月下独酌·其一",
  "赠汪伦",
  "梦游天姥吟留别",
  "宣州谢朓楼饯别校书叔云",
  "送友人",
  "登金陵凤凰台",
  "清平调·其一",
  "秋浦歌·白发三千丈",
  "渡荆门送别",
  "夜宿山寺",
  "独坐敬亭山",
  "关山月",
  "子夜吴歌·秋歌",
  "下终南山过斛斯山人宿置酒",
  "月下独酌·其二",
  "塞下曲六首·其一",
  "玉阶怨",
  "春夜洛城闻笛",
  "越中览古",
  "山中 问答",
  "清平调·其一",
  "清平调·其二",
  "清平调·其三",
];

const mockData = () => {
  const temp = [];
  for (let i = 0; i < 20; i++) {
    temp.push({
      id: i.toString(),
      title: titles[i % titles.length],
    });
  }
  return temp;
};

export default function App() {
  const [data, setData] = useState(mockData());
  const [refreshing, setRefreshing] = useState(false);

  const renderItem = ({ item }) => {
    return (
      <Text style={styles.title}>
        {item.id}-{item.title}
      </Text>
    );
  };
  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setData(
        [
          {
            id: Math.floor(Math.random() * 1000000).toString(),
            title: "12313123",
          },
        ].concat(data),
      );
      setRefreshing(false);
    }, 2000);
  };

  const RefreshComponent = () => {
    return (
      <RefreshControl
        refreshing={refreshing}
        onRefresh={onRefresh}
        tintColor={"#1f99b0"}
      />
    );
  };

  const onEndReached = () => {
    console.log("开始加载更多了");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => `${item.id.toString()}`}
          ListHeaderComponent={<Text style={styles.header}>《唐诗 李白》</Text>}
          ListFooterComponent={<Text style={styles.footer}>没有更多了...</Text>}
          //refreshControl={<RefreshComponent/>}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={"#1f99b0"}
            />
          }
          onEndReached={onEndReached}
          onEndReachedThreshold={0.1}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    textAlign: "center",
    fontSize: 50,
    lineHeight: 60,
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    fontSize: 30,
    lineHeight: 60,
    color: "#999",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    lineHeight: 60,
  },
});
