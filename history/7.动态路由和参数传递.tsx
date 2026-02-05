import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter,Link } from 'expo-router';

export default function Index() {
  const router = useRouter();
  const navigate = ()=>{
    router.navigate('/detail')
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>这里是首页</Text>

      <TouchableOpacity onPress={() => router.navigate('/courses/100')}>
        <Text style={styles.buttonText}>
          跳转到商品详情页
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.navigate({
        pathname:'/courses/[id]',
        params:{id:199,x:200}
      })}>
        <Text style={styles.buttonText}>
          跳转到商品详情页
        </Text>
      </TouchableOpacity>

      <Link style={styles.link} href="/courses/1">
        跳转传参（Link）
      </Link>

       <Link style={styles.link} href={{
         pathname:"/courses/[id]",
         params:{id:109}
       }}>
         跳转传参（Link 使用pathname 和 params）
      </Link>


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
  link: {
    marginTop: 20,
    fontSize: 20,
    color: '#1f99b0',
  }
});
