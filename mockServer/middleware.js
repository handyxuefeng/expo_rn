const path = require("path");
const fs = require("fs");

const getExistFilePath = (pathList) => {
	
  const fixedPath = path.join(path.dirname(process.cwd()), "/mockData/");
  const postfix = '.js';
  let existPath='';

  for (let i = 0; i < pathList.length; i++) {
      const filePath = fixedPath  + pathList.slice(0,pathList.length-i).join("/")+ postfix;
      //console.log('拼接的路径=',filePath);
	  if (fs.existsSync(filePath)) {
          existPath = filePath;
          break;
      }
  }
  return existPath;
}



const getDataMiddleWare = async (req, res, next) => {
  const reqestUrl = req.url;
  const requestPath = req.path;
  if (reqestUrl === "/") {
    await next();
  } else {
    const pathList = requestPath.split("/");
    const interfacePath = pathList.slice(1).join("/");
    let filePath = path.join(path.dirname(process.cwd()), "/mockData/");
    //filePath = filePath + interfacePath + ".js";

    let fileExistPath = getExistFilePath(pathList.slice(1));
    if (fileExistPath) {
      filePath = fileExistPath;
    }


    // 设置Content-Type为application/json; charset=utf-8
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    try {
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const data = eval(fileContent);
        res.end(JSON.stringify(data));
      } else {
        res.end(
          JSON.stringify({
            data: null,
            message: `${requestPath}接口不存在`,
            code: 200,
          })
        );
      }
    } catch (error) {
      res.end(
        JSON.stringify({
          data: null,
          message: `mock数据异常,${error.toString()}`,
          code: 200,
        })
      );
    } finally {
      await next();
    }
  }
};

module.exports = exports = getDataMiddleWare;
