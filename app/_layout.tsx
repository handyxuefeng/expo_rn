import { Stack, Link,useRouter } from "expo-router";
import { Image } from "expo-image";
import { SimpleLineIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View, } from "react-native";

/**
 * 设置导航栏的Logo
 * @returns
 */
function LogoTitle(props: any) {
  return (
    <Image
      style={styles.logo}
      contentFit="contain"
      source={require("../assets/favicon.png")}
    />
  );
}

/**
 * 导航栏按钮组件
 * @param props
 */
function HeaderButton(props:any) {
  const { name, ...rest } = props;

  return (
    <Link asChild {...rest}>
      <TouchableOpacity>
        <SimpleLineIcons size={20} color="#1f99b0" name={name} />
      </TouchableOpacity>
    </Link>
  );
}


/**
 * 模态页关闭按钮组件
 */
function CloseButton() {
  const router = useRouter();

  return (
    <View style={{ width: 30 }}>
      <TouchableOpacity onPress={() => router.dismiss()}>
        <MaterialCommunityIcons name="close" size={30} color="#1f99b0" />
      </TouchableOpacity>
    </View>
  );
}

export default function Layout() {
  return (
    <Stack
      //这里是项目中所有的公共配置
      screenOptions={{
        headerTitleAlign: "center", // 安卓标题栏居中
        animation: "slide_from_right", // 安卓使用左右切屏
        // Android 取消水波纹效果
        headerStyle: {
          // 导航栏整体样式
          backgroundColor: "#e29447",
        },
        headerTintColor: "#fff", // 导航栏中文字、按钮、图标的颜色
        headerTitleStyle: {
          // 导航栏标题样式
          fontWeight: "bold",
        },
        title:"",  // 默认标题为空
        headerBackButtonDisplayMode: "minimal", // 设置返回按钮只显示箭头，不显示文字
      }}
    >
      {/* Tabs ，有个headerShown，配置成了false。这是因为TabBar也会自带一个导航栏。*/}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* Cards */}
      <Stack.Screen name="articles/index" options={{ title: '通知' }} />
      <Stack.Screen name="settings/index" options={{ title: '设置' }} />
      <Stack.Screen name="courses/[id]" options={{ title: '课程详情' }} />
      <Stack.Screen name="search/index" options={{ title: '搜索' }} />
       <Stack.Screen
        name="teachers/[id]"
        options={{
         presentation: 'modal',
          //presentation: 'fullScreenModal', // 全屏模态
          headerLeft: CloseButton,
          animation: 'slide_from_bottom', // android实现从底部滑入
          title: '老师详情',
        }}
      />



    </Stack>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 130,
    height: 30,
  },
  headerLeft: {
    marginLeft: 15,
  },
  headerRight: {
    marginRight: 15,
  },
});
