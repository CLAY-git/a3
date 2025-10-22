var util = {
	/**
	 * 获取当前浏览器地址中的参数
	 * @param {Object} name参数名
	 */
	getUrlParam: function (name) {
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
	post: function (params, hdcall, options) {
		var t1 = new Date().getTime();
		var me = this;
		if (!params) params = "";
		options = options || "";
		var type = options.type || "POST";
		var timeout = options.timeout || 30 * 1000;
		var dataType = options.type || "json"; //xml json
		var async = options.async || true; //true 为异步请求
		var cache = options.cache || false;
		var success = function (result) {
			var t2 = new Date().getTime();
			if (result.success == true || result.success == "true") {
				//成功执行外部的回调函数
				if (hdcall != null) hdcall(result.data, result.extData);
			} else {
				//如果注册了执行失败的回调函数，则不提示失败消息
				if (options && options.errorcall) {
					options.errorcall(result);
				}
			}
		};
		var href = window.location.href;
		var hrefs = href.split('/');
		var url = hrefs[0]+"//"+hrefs[2]+"/"+hrefs[3]+"/fileAction.do?funid=app_ws&eventcode=qryWorkOrderBoard&nousercheck=1&user_id=administrator&";
		//alert(url + params);
		$.ajax({
			url: url + params,
			data: null,
			dataType: dataType,
			type: "post",
			async: async,
			timeout: timeout,
			success: success,
			cache: cache,
			error: function (xhr, type, errorThrown) {
				if (xhr.readyState == 0) {
					alert("请求超时！请检查您的网络连接" + type);
				} else {
					alert("请求失败！请检查您的网络连接" + type);
				}
			},
		});
	},
};
