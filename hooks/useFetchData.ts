import { useState, useEffect } from 'react';
import request, { get, post, put, del } from '../utils/request';


/**
* 自定义 Hooks 获取数据
 * @param {string} url - API 请求路径（如 '/articles'）
 * @param params - 查询参数（如 { page: 1, limit: 10 }）
 * @returns {{
 *   data: object,
 *   loading: boolean,
 *   error: boolean,
 *   onReload: (function(*=): Promise<void>),
 * }}
 * 
 * 在页面上的调用方式：const { response, loading, error, setResponse, onReload } = useFetchData(`/courses/search`,{k:"aaa"});
 * 
 */
const useFetchData = (url: string, params: Record<string, any> = {}) => {
    const [response, setResponse] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const fetchData = async () => {
        try {
            //const { data } = await get(url, params);
            const res = await get(url, params);
            // const {data} = res;
            console.log('res======',JSON.stringify(res));
            setResponse(res)
        } catch (error) {
            setError(true);
        }
        finally {
            setLoading(false);
        }
    }

    /**
   * 重新加载
   * @returns {Promise<void>}
   */
    const onReload = async () => {
        setLoading(true);
        setError(false);
        await fetchData();
    };

    /**
     *  当依赖参数是一个对象或引用类型，例如 params，
        即使它的内容没有变化，每次组件重新渲染时它的引用都会不同。
        从而导致 useEffect 不断触发，会造成无限循环请求。
        可以使用 JSON.stringify(params) 转换为字符串，来解决这个问题。
     */
    useEffect(() => {
        fetchData()
    }, [url, JSON.stringify(params)])


    return {
        response,
        loading,
        error,
        setResponse,
        onReload
    };


}

export default useFetchData