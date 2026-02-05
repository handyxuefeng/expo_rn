import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View, TextInput } from "react-native";

import Loading from "./components/shared/Loading";
import NetworkError from "./components/shared/NetworkError";
import useFetchData from "./hooks/useFetchData";
//import useFetchData from "./hooks/useReduceFetchData";

export default function App() {
  const [keyword, setKeyword] = useState("初始值");

  //const { response, loading, error, setResponse, onReload } = useFetchData(`/courses/search`,{k:"aaa"});
  const {error,loading,onReload,setResponse,response} = useFetchData(`/courses/search`,{k:"aaa"});
  console.log('11111111111111data======res',JSON.stringify(response))
  console.log('2222222222222=====res',JSON.stringify(response.data))
  const courses=response.data?.courses
  //const {courses=[]}= response.data;

  // 加载中
  if (loading) {
    return <Loading />;
  }

  // // 网络错误提示
  if (error) {
    return <NetworkError title='🤪唉呀妈呀，网坏了，咋回事呢？' onReload={onReload}/>
  }
 

  return (
    <View style={[styles.container, { backgroundColor: "purple" }]}>
      <Text>您搜索的关键词是：{keyword}</Text>
      <TextInput
        style={styles.input}
        placeholder="请填写要所搜索的课程!"
        onChangeText={(text) => setKeyword(text)}
        defaultValue={keyword}
      />
      {courses &&
        Array.isArray(courses) &&
        courses.length > 0 &&
        courses.map((course: any) => (
          <Text key={course.id} style={styles.txt}>
            {course.name}
          </Text>
        ))}

    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
  },
  txt: {
    fontSize: 30,
    color: "white",
  },
  input: {
    height: 40,
    width: 300,
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
});
