import { Stack, Link } from "expo-router";
import { Image } from "expo-image";
import { SimpleLineIcons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity } from "react-native";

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
 * 导航栏左侧组件
 */
function HeaderLeft() {
  return (
    <HeaderButton name="bell" href="/articles" style={styles.headerLeft} />
  );
}

/**
 * 导航栏右侧组件
 */
function HeaderRight() {
  return (
    <>
      <HeaderButton
        name="magnifier"
        href="/search"
        style={styles.headerRight}
      />
      <HeaderButton
        name="options"
        href="/settings"
        style={styles.headerRight}
      />
    </>
  );
}

export default function Layout() {
  return (
    <Stack
      //这里是项目中所有的公共配置
      screenOptions={{
        headerTitleAlign: "center", // 安卓标题栏居中
        animation: "slide_from_right", // 安卓使用左右切屏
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
      <Stack.Screen
        name="index"
        options={{
          title: "首页",
          headerTitle: (props) => <LogoTitle {...props} />,
          headerLeft: () => <HeaderLeft/>,
          headerRight: () => <HeaderRight/>,
        }}
      ></Stack.Screen>

      <Stack.Screen name="detail" options={{ title: "详情页" }}></Stack.Screen>

      <Stack.Screen
        name="courses/[id]"
        options={({ route }) => ({
          title: route.params?.title || "课程页1", // 使用 params 中的 title，如果没有则显示默认值
        })}
      ></Stack.Screen>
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
