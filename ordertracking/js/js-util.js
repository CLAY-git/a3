var href = window.location.href;
href = href.substring(0,href.lastIndexOf("/"));
href = href.substring(0,href.lastIndexOf("/"));
var serverConfig = {
	host: window.location.host, //请求主机+端口:47.112.203.42:8080
	serverUrl: href+"/fileAction.do?&nousercheck=1&user_id=administrator&"
};
var util = {
	/**
	 * 获取当前浏览器地址中的参数
	 * @param {Object} name参数名
	 */
	getUrlParam: function(name) {
		var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)"); //构造一个含有目标参数的正则表达式对象
		var r = window.location.search.substr(1).match(reg); //匹配目标参数
		if (r != null) return unescape(r[2]);
		return null; //返回参数值
	},
	/**
	 * @param {Object} params 请求参数
	 * @param {Object} hdcall 成功时的参数
	 * @param {Object} options  请求设置参数
	 */
	post: function(params,hdcall, options) {
		var t1 = (new Date()).getTime();
		var me = this;
		if (!params) params = "";
		options = options || "";
		var type=options.type || "POST";
		var timeout = options.timeout || 30 * 1000;
		var dataType = options.type || 'json'; //xml json
		var async = options.async || true; //true 为异步请求
		var cache= options.cache||false;
		var success = function(result) {
			var t2 = (new Date()).getTime();
			if (result.success == true || result.success == 'true') {
				//成功执行外部的回调函数
				if (hdcall != null) hdcall(result.data, result.extData);
			} else {
				//如果注册了执行失败的回调函数，则不提示失败消息
				if (options && options.errorcall) {
					options.errorcall(result);
				}
			}
		};
		$.ajax({
			url:serverConfig.serverUrl+params,
			data: null,
			dataType: dataType,
			type: 'post',
			async: async,
			timeout: timeout,
			success: success,
			cache:cache,
			error: function(xhr, type, errorThrown) {
				if (options && options.errorcall) {
					if(xhr.readyState == 0) {
						options.errorcall("请求超时");
					}else{
						options.errorcall("请求失败");
					}
				}
			}
		});
	}
};
