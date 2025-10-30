# HonKit Git Time Plugin

一个HonKit插件，用于自动获取当前文件或指定文件在Git中的最后提交时间。

## 安装

```bash
npm install honkit-plugin-git-time
```

## 在 book.json 中添加插件：

```json
{
    "plugins": ["git-time"]
}
```

# 使用方法

最后更新: {{ file.path | gitTime }}

格式化时间: {{ file.path | gitTime("YYYY年MM月DD日") }}
