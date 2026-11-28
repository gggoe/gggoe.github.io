---
title: "一些常用的操作命令"
description: "Windows 与 Linux 常用快捷操作命令整理（2017 年旧文归档）"
published: 2017-05-22
tags: ["window", "cmd", "linux"]
category: "笔记"
draft: false
---
几个简单命令，为你的姿势加分！

![](/img/legacy/command-top.png)

## Window 命令

> 不求多全，只求实用 - ( ゜- ゜)つロ 乾杯~

### Ctrl 系列

| 按键Key | 作用Effect | 适用范围Range |
| --- | --- | --- |
| Ctrl + X | 剪切 | ✪ ✪ ✪ |
| Ctrl + C | 复制 | ✪ ✪ ✪ |
| Ctrl + V | 粘贴 | ✪ ✪ ✪ |
| Ctrl + S | 保存文件 | ✪ ✪ ✪ |
| Ctrl + N | 新建文件 | ✪ ✪ ✪ |
| Ctrl + Z | 撤销操作 | ✪ ✪ ✪ |
| Ctrl + Shift + Z | 取消撤销操作 | ✪ |
| Ctrl + F | 查找 | ✪ ✪ ✪ |
| Ctrl + A | 全选 | ✪ ✪ ✪ |
| Ctrl + Tab | 程序内切换分页 | ✪ ✪ |
| Ctrl + Shift + Tab | 程序内反向切换分页 | ✪ ✪ |
| Ctrl + W | 关闭当前窗口 | ✪ |
| Ctrl + Alt + . | 紧急操作中心 | ✪ ✪ ✪ |

### Others 系列

| 按键Key | 作用Effect | 适用范围Range |
| --- | --- | --- |
| Alt + Tab | 切换不同程序 | ✪ ✪ ✪ |
| Alt + Shift + Tab | 反向切换不同程序 | ✪ ✪ ✪ |
| Alt + F4 | 快速关闭程序 | ✪ ✪ ✪ |
| Delete | 删除文件 | ✪ ✪ ✪ |
| Shift + Delete | 彻底删除文件 | ✪ ✪ ✪ |
| Shift + 任务栏窗口图标 | 新建一个该窗口 | ✪ ✪ ✪ |

### Window 系列

| 按键Key | 作用Effect | 描述Describe |
| --- | --- | --- |
| Window + L | 电脑锁屏 | 本子啥的，再也不会被发现了 |
| Window + E | 打开我的电脑 | 即文件资源管理器 |
| Window + D | 回到桌面 | 再次按下可以恢复 |
| Window + Tab | 切换窗口 | 目测不是很好用。。。 |
| Window + X | Window功能中心 | 功能中心 |
| Window + + | 放大镜 | 按 +放大 -缩小 |
| Window + R | 打开运行窗口 | 运行窗口命令 |
| window + 方位键 | 软件窗口缩放 | 按 ↑全屏 ↓最小化 ←左半屏 →右半屏 |

> 小贴士:
> ✪ 小部分软件支持
> ✪✪ 大部分软件支持
> ✪✪✪ 绝大部分软件支持
> Shift + Delete 删除后回收站是没有的，有助于小伙伴学习简单的数据恢复

---

## Cmd 命令

> 常用的网络命令

| 代码Codex | 作用Effect | 描述Describe |
| --- | --- | --- |
| ping url/ip | 检查网络是否连通 | 查看延迟 |
| nslookup url/ip | 监测网络中DNS服务器是否能解析域名 | 解析域名 |
| ipconfig | 显示当前的TCP/IP配置的设置值 | 查看本地IP等配置 |
| tracert url/ip | 显示数据包到达目标主机所经过的路径 | 路由跟踪 |
| netstat | 显示当前正在活动的网络连接的详细信息 | 查看占用端口 |

---

## Linux 命令

> 用一行行精准的命令让操作系统为使用者服务

| 代码Code | 作用Effect | 描述Describe |
| --- | --- | --- |
| md/mkdir Folder | 创建文件夹 | Folder:文件夹名 |
| mkdir -p FolderA/FolderB | 创建文件夹 | 递归创建 A里建一个B |
| touch file.txt | 创建文件 | 文件夹名 |
| echo hello > file.txt | 在file.txt文件中写入内容 | hello 会覆盖之前内容 |
| echo hello >> file.txt | 在file.txt文件中写入内容 | hello 会追加到之前内容的后面 |
| cat file.txt | 查看文件内容 | 文件夹结尾 |
| ls | 显示当前路径所有文件 | 不可见隐藏 |
| ls -a | 显示当前路径所有文件 | 包括隐藏 |
| ls -al | 显示当前路径所有文件详细信息 | 详细 |
| cd url | 切换目录 | 进入目录 |
| cd .. | 切换到上级目录 | 进入上级目录 |
| pwd | 查看当前所在目录路径 | 查看url |
| rm -rf Folder | 强制递归删除 | 删除 |
| cls/clear | 清空本屏 | 还可以滑上去 |
| vi file.txt | 编辑文件 | @vi |

> @vi常用命令:i进入插入模式esc退出编辑模式:w保存:q退出:!q强制退出

---

## About me
