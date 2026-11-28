---
title: "ajax整理"
description: "AJAX 原理与前后端异步交互笔记（2017 年旧文归档）"
published: 2017-05-30
tags: ["ajax", "js"]
category: "笔记"
draft: false
---
用AJAX开发

![](/img/legacy/command-top.png)

## ajax

> 局部刷新，与后台交互

## ajax介绍

AJAX 是一种用于创建快速动态网页的技术。

通过在后台与服务器进行少量数据交换，AJAX 可以使网页实现异步更新。这意味着可以在不重新加载整个网页的情况下，对网页的某部分进行更新。

---

### xhr

创建 xhr 对象  
XMLHttpRequest 是 ajax 的基础。

```
var xhr = new XMLHttpRequest();
```

*P:实例中有兼容老版本创建方式*

> 所有现代浏览器均支持 XMLHttpRequest 对象（IE5 和 IE6 使用 ActiveXObject）。
> XMLHttpRequest 用于在后台与服务器交换数据。

### open

发送请求

创建的xhr对象 向服务器发送请求  

```
xhr.open(method,url,async");
xhr.send(data);
```

- method: 规定请求的类型;常见的有”GET” 和 “POST”

> 区别：
> GET 多用于信息获取 提交的数据会以查询参数的形式拼接在url后面 提交的数据最多只能1024字节
> POST  提交的数据则放置在是HTTP包的包体中 没有提交数据量限制

- url: 文件在服务器上的位置

- async: true(异步)或 false(同步)
  同步会等到服务器响应就绪才继续执行

- data: 先后台提交的数据或者查询参数

*  
(1).”GET方式提交的数据最多只能是1024字节”，因为GET是通过URL提交数据，那么GET可提交的数据量就跟URL的长度有直接关系了。而实际上，**URL不存在参数上限的问题，HTTP协议规范没有对URL长度进行限制**。这个限制是特定的浏览器及服务器对它的限制。注意这是限制是整个URL长度，而不仅仅是你的参数值数据长度。[见参考资料1]  
(2).理论上讲，POST是没有大小限制的，HTTP协议规范也没有进行大小限制，说“POST数据量存在80K/100K的大小限制”是不准确的，POST数据是没有限制的，起限制作用的是服务器的处理程序的处理能力。[见参考资料1]*

### responseType

设置响应数据格式  

```
xhr.responseType = dataType;
```

- dataType: 把服务器返回的数据以相应格式获得
  常见格式：”json” “text” “xml”

### onreadystatechange

当请求被发送到服务器时，我们需要执行一些基于响应的任务。  
每当 readyState 改变时，就会触发 onreadystatechange 事件。

```
xhr.onreadystatechange = function () &#123;
    if (xhr.readyState === 4 && xhr.status === 200) &#123;
        console.log(xhr.response);
    &#125;
&#125;
```

readyState 属性存有 xhr 的状态信息。从 0 到 4 发生变化。

- 0: 请求未初始化

- 1: 服务器连接已建立

- 2: 请求已接收

- 3: 请求处理中

- 4: 请求已完成，且响应已就绪

xhr.status: 网络状态 200: “OK” ,404: 未找到页面  
xhr.response: 后台返回的数据

---

## ajax 实例

- 原生

```
var xhr = new XMLHttpRequest();
xhr.open(&apos;GET&apos;, &apos;usersInfo.json&apos;, true);
xhr.onreadystatechange = function () &#123;
    if (this.readyState === 4 && /^2\d&#123;2&#125;$/.test(this.status)) &#123;
        console.log(this.response);
    &#125;
&#125;;
xhr.send(&#123;name: "ajax"&#125;);
```

- jquery
  更多参数[见参考资料2]

```
$.ajax(&#123;
    url: &apos;usersInfo.json&apos;,
    type: &apos;GET&apos;,
    dataType: &apos;json&apos;,
    data: &#123;
        name: &apos;ajax&apos;
    &#125;,
    success: function (result) &#123;
        console.log(result)
    &#125;
&#125;);
```

## ajax 封装

- 封装原生ajax(解决兼容)

```
~function () &#123;
    // 创建ajax对象兼容写法
    function getXhr() &#123;
        let xhr = null;
        let ary = [function () &#123;
            return new XMLHttpRequest();
        &#125;, function () &#123;
            return new ActiveXObject(&apos;Microsoft.XMLHTTP&apos;);
        &#125;, function () &#123;
            return new ActiveXObject(&apos;Msxml2.XMLHTTP&apos;);
        &#125;, function () &#123;
            return new ActiveXObject(&apos;Msxml3.XMLHTTP&apos;);
        &#125;];

        for (let i = 0; i < ary.length; i++) &#123;
            let curFn = ary[i];
            try &#123;
                xhr = curFn();
                getXhr = curFn;
                break;
            &#125; catch (e) &#123;
            &#125;
        &#125;

        if (!xhr) &#123;
            throw Error(&apos;浏览器版本太低 请升级~&apos;);
        &#125;
        return xhr;
    &#125;

    function ajax(options) &#123;
        let _defaultOptions = &#123;
            url: null,
            type: &apos;GET&apos;,
            async: true,
            cache: true,
            dataType: &apos;text&apos;,
            data: null,
            timeout: null,
            success: null,
            error: null
        &#125;;
        // 默认参数进行合并
        for (let attr in options) &#123;
            if (options.hasOwnProperty(attr)) &#123;
                _defaultOptions[attr] = options[attr];
            &#125;
        &#125;

        // get 缓存问题
        if (_defaultOptions.type.toUpperCase() === &apos;GET&apos;) &#123;// 判断是get请求
            // 解决缓存 拼接前判断当前url需不需要拼接&apos;?&apos; cache 为 false 说明 不需要缓存

            // 需不需要缓存  如果需要缓存 并且 需不需要 拼接&apos;?&apos;
            if (!_defaultOptions.cache && _defaultOptions.url.indexOf(&apos;?&apos;) > -1) &#123;
                _defaultOptions.url += &apos;_=&apos; + new Date().getTime();
            &#125; else if (!_defaultOptions.cache) &#123;
                _defaultOptions.url += &apos;?_=&apos; + new Date().getTime();
            &#125;

            // get请求中 数据传输问题 需要将数据以 url?name=liwenli&id=1
            //  console.log(_defaultOptions.data); // &#123;id: 24, name: "lwl"&#125;
            let data = _defaultOptions.data;
            if (_defaultOptions.data) &#123;
                for (let attr in data) &#123;
                    if (_defaultOptions.url.indexOf(&apos;?&apos;) > -1) &#123;
                        _defaultOptions.url += &apos;&&apos; + attr + &apos;=&apos; + data[attr];
                    &#125; else &#123;
                        _defaultOptions.url += &apos;?&apos; + attr + &apos;=&apos; + data[attr];
                    &#125;

                &#125;
            &#125;
        &#125;

        // 创建ajax 对象
        let xhr = getXhr();
        xhr.responseType = _defaultOptions.dataType; // 设置响应内容解析类型

        xhr.open(_defaultOptions.type, _defaultOptions.url, _defaultOptions.async);

        // 超时设置
        xhr.timeout = _defaultOptions.timeout;
        xhr.ontimeout = _defaultOptions.error;

        xhr.onreadystatechange = function () &#123;
            if (this.readyState === 4 && /^2\d&#123;2&#125;$/.test(this.status)) &#123;
                if (typeof _defaultOptions.success === &apos;function&apos;) &#123;
                    _defaultOptions.success.call(_defaultOptions, this.response);
                &#125;
            &#125;
        &#125;;

        xhr.send(JSON.stringify(_defaultOptions.data)); // post 请求需要通过 请求体向后台传输数据
        console.log(_defaultOptions);
    &#125;

    window.$ = &#123;ajax&#125;;
&#125;();
```

- 封装原生ajax(简单封装)

```
(function (win) &#123;
    function ajax(&#123;type = &apos;GET&apos;, dataType = &apos;json&apos;, async = true, url = "", data = null&#125;) &#123;
        return new Promise((resolve, reject) => &#123;
            let xhr = new XMLHttpRequest();
            xhr.open(type, url, async);
            xhr.responseType = dataType;

            xhr.onload = function () &#123;
                resolve(xhr.response);
            &#125;;
            xhr.send(data); //formData
        &#125;);
    &#125;

    win.ajax = ajax;
&#125;)(window);
```

## 参考资料

[1].[http://blog.csdn.net/somat/archive/2004/10/29/158707.aspx](http://blog.csdn.net/somat/archive/2004/10/29/158707.aspx)  
[2].[http://www.w3school.com.cn/jquery/ajax_ajax.asp](http://www.w3school.com.cn/jquery/ajax_ajax.asp)

---

## 总结

ajax 向后台发送请求的方式 method 还有很多种，每种之间的差异需要再找资料区别  
xhr.send(data) 向后台发送数据的类型还有限制 目前接触的还少

## About me
