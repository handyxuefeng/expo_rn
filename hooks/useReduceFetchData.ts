import { useEffect, useReducer } from 'react';
import { get } from '../utils/request';

// 初始状态
const initialState = {
 response:{},
  loading: true,
  error: false,
};

// 定义 action 类型
const FETCH_SUCCESS = 'FETCH_SUCCESS';
const FETCH_ERROR = 'FETCH_ERROR';
const SET_DATA = 'SET_DATA';
const RELOAD_START = 'RELOAD_START';

// 定义 reducer 函数
const reducer = (state, action) => {
  switch (action.type) {
    case FETCH_SUCCESS:
      //返回成功的话，把新状态和数据返回
      return {
        ...state,
        loading: false,
        error: false,
        response: action.payload  //后台返回的结构体数据
      };
    case FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: true
      };
    case SET_DATA:
      return {
        ...state,
        response: action.payload //后台返回的结构体数据
      };
    case RELOAD_START:
      return {
        ...state,
        loading: true,
        error: false,
      }
    default:
      return state;
  }
};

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
 *  在页面上的调用方式：const { response, loading, error, setResponse, onReload } = useFetchData(`/courses/search`,{k:"aaa"});
 */
const useFetchData = (url, params = {}) => {
  // 使用 useReducer 初始化
  const [state, dispatch] = useReducer(reducer, initialState);

  /**
   * 请求接口
   * @returns {Promise<void>}
   */
  const fetchData = async () => {
    try {
      const res = await get(url, params);
      dispatch({ type: FETCH_SUCCESS, payload: res });
    } catch (err) {
      dispatch({ type: FETCH_ERROR });
    }
  };

  /**
   * 重新加载
   * @returns {Promise<void>}
   */
  const onReload = async () => {
    dispatch({ type: RELOAD_START })
    await fetchData();
  };

  /**
   * 设置数据
   * @param {object} data - 数据
   */
  const setResponse = (res) => {
    dispatch({ type: SET_DATA, payload: res });
  }

  useEffect(() => {
        fetchData();
  }, [url, JSON.stringify(params)]);

  return {
    ...state,
    setResponse,
    onReload,
  };
};

export default useFetchData;
