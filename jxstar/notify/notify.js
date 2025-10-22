var msg_mp3_url = './jxstar/notify/msg.mp3?_dc='+(new Date()).getTime();
Ext.getBody().insertHtml('beforeEnd', '<audio id="jxstar_audio" src="'+ msg_mp3_url +'" loop="loop" preload="preload"></audio>');

var _dninit = function(){
	var dom_title = document.getElementsByTagName('title')[0];
	var timer = null,
        old_title = dom_title.innerText;
	var closeMsg = function(inst, isclose){
		if (inst && !isclose) inst.close();
		clearInterval(timer);
		dom_title.innerText = old_title;
		//暂停声音
		document.getElementById("jxstar_audio").pause();
	};
	//点击网页关闭提示，不支持消息的IE环境中用
	Ext.getBody().on('click', function(){
		closeMsg(JxUtil.DN._instance);
	});
	
	var Notification = window.Notification || window.mozNotification || window.webkitNotification;
		
	return {
		_Notification : Notification,
		
		_instance : null,
		
		//检测是否支持Notification，支持返回true 
		isSupport : function() {
			return (!!Notification);
		},
		
		//检查是否得到授权
		isPermitted : function() {
			return (Notification.permission == "granted");
		},
		
		//请求授权
		requestPermission : function(cb) {
			var me = this;
			if(this.isPermitted()) {
				cb && cb();
			} else {
				Notification.requestPermission(function (permission) {
					if (Notification.permission !== "granted") {
						Notification.permission = "granted";
						me._Notification.permission = "granted";
					}
				});
			}
		},
		
		//隐藏消息
		hide : function() {
			closeMsg(this._instance);
		},
		
		//显示消息
		showMsg : function(title, msg) {
			var me = this;
			if(Notification) {//支持桌面通知
				if(Notification.permission == "granted") {//已经允许通知
					var instance = me._instance = new Notification(title, {
						body: msg,
						icon: "./jxstar/notify/nav_msg.png",
					});
					instance.onclick = function() {
						closeMsg(instance);
					};
					instance.onclose = function() {
					   closeMsg(instance, true);
					};
				} else {//第一次询问或已经禁止通知(如果用户之前已经禁止显示通知，那么浏览器不会再次询问用户的意见，Notification.requestPermission()方法无效)
					Notification.requestPermission(function(status) {
						if (status === "granted") {//用户允许
							var instance = me._instance = new Notification(title, {
								body: msg,
								icon: "./jxstar/notify/nav_msg.png"
							});
							instance.onclick = function() {
								closeMsg(instance);
							};
							instance.onclose = function() {
							   closeMsg(instance, true);
							};
						} else {//用户禁止
							return false
						}
					});
				}
			} else {//不支持消息的改变标题
				var index = 0;    
				
				clearInterval(timer);
				timer = setInterval(function() {
					if(index%2) {
						dom_title.innerText = '【　　　】'+ title;
					}else {
						dom_title.innerText = '【新消息】'+ title;
					}
					index++;

					if(index > 20) {
						clearInterval(timer);
					}
				}, 500);
			}
			
			//开始声音
			document.getElementById("jxstar_audio").play();
		}
	};
};

JxUtil.DN = _dninit();

//通知允许授权一定要通过按钮点击触发
Ext.get('loginbtn').on('click', function(){
	if (JxUtil.DN.isSupport()) {
		if (!JxUtil.DN.isPermitted()) {
			JxUtil.DN.requestPermission();
		}
	}
});

/*************搜索新审批任务、工作预警给用户**********/
//显示审批任务数量与预警数量
JxUtil.DN.queryNotify = function() {
	//标题效果，取标题文字：
	//待办任务(0) 
	//工作预警<span class="badge badge-important">2</span>
	var getmsg = function(t){
		var msg = '';
		if (t.indexOf('<span') > 0) {
			var tx = t.split('<span');
			var num = t.split('">')[1].split('</')[0];
			msg += tx[0]+'【'+num+'】条\n\r';
		}
		return msg;
	};
	var tabs = Ext.getCmp('x_main_tab_work');
	
	var msg = getmsg(tabs.getItem(0).title);
	msg += getmsg(tabs.getItem(3).title);
	
	return msg;
};
 
/************** 启动消息通知线程，在JxBody中执行 **************/
JxUtil.DN.startNotify = function() {
	if (!JxUtil.DN.isSupport()) {
        JxHint.hint('浏览器不支持桌面通知！');
        //return;
    }
	//构建消息
    function notify() {
		var msg = JxUtil.DN.queryNotify();
		if (msg.length == 0) return;
		
        JxUtil.DN.showMsg('消息提醒', msg);
        setTimeout(function() {
            JxUtil.DN.hide();
        }, 30*1000);//30秒后自动关闭
    }
    //N分钟检查一次消息
	setInterval(notify, 1000*60*1);
};