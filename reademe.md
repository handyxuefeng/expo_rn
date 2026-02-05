# Expo提供的图标库
- https://oblador.github.io/react-native-vector-icons/
```
npx expo install @expo/vector-icons
```
- https://icons.expo.fyi/Index 这里提供了RN开发需要的大量矢量图片

# 配置环境变量文件.env文件
- EXPO_PUBLIC_API_URL=http://localhost:9899
- 如果用手机真机等局域网设备访问，就改成电脑的IP地址，例如：EXPO_PUBLIC_API_URL=http://192.168.31.100:3000

# 安装 urlcat 用来拼接url参数
- 拼接URL路径和查询参数。要不然就得自己很麻烦的处理URL路径里的?号和&符号
```
npm i urlcat
```
# 安装SafeAreaView
- 新版本的RN已经去除了SafeAreaView，需要单独安装
- 从react-native-safe-area-context中安装使用SafeAreaView
```
npx expo install react-native-safe-area-context

```

# expo 中image组件 比 ReactNative中Image组件功能更强大
npx expo install expo-image

# 安装配置 Expo Router
```
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar

```
然后打开package.json，将main这里，修改成
```
{
  "main": "expo-router/entry"
}

```

# 路由分组
- (tabs)目录，名字上的这个小括号，不是随便乱取的。这个在Expo Router里是有特殊意义的，它叫做路由分组
- 这种带小括号的目录名，在URL里不计算路径，videos.tsx文件的URL，其实是/videos，而不是/(tabs)/videos。




