import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();
  const navigate = ()=>{
    router.navigate('/detail')
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>这里是首页</Text>
      <Text style={styles.title}onPress={navigate}>使用router.navigate方法进行页面之间的跳转</Text>
      <TouchableOpacity onPress={() => router.navigate('/detail')}>
        <Text style={styles.buttonText}>
          跳转（router.navigate ）
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/detail')}>
        <Text style={styles.buttonText}>
          跳转（router.replace ）替换Stack页面堆栈左右页面，只剩下当前页面
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/detail')}>
        <Text style={styles.buttonText}>
          跳转（router.push ）强制推入
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#e29447',
  },
  buttonText: {
    marginTop: 20,
    fontSize: 25,
    color: '#ff7f6f',
  },
});
