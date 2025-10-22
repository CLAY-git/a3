<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page import="org.jxstar.util.config.SystemVar,
				 org.jxstar.security.LicenseVar,
				 java.util.Map,
				 org.jxstar.util.factory.FactoryUtil,
				 org.jxstar.control.login.OneLoginUtil,
				 org.jxstar.util.resource.JxText,
				 org.jxstar.util.resource.JsParam,
				 org.jxstar.util.resource.JsMessage" %>
<%
	String contextpath = request.getContextPath();
	String basePath = request.getScheme()+"://"+request.getServerName()+":"+request.getServerPort();
	String sessionData = OneLoginUtil.getSessionData(request);
%>
<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8">
		<title>工单跟踪</title>
		<style type="text/css">
			* {
				padding: 0px 0px;
				margin: 0px 0px;
			}

			/*谷歌、safari、qq浏览器、360浏览器滚动条样式*/
			/*定义滚动条高宽及背景 高宽分别对应横竖滚动条的尺寸*/
			::-webkit-scrollbar {
				width: 5px;
				height: 110px;
				background-color: rgba(0, 0, 0, 0);
			}

			/*定义滚动条轨道 内阴影+圆角*/
			::-webkit-scrollbar-track {
				-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0);
				border-radius: 10px;
				background-color: #F5F5F5;
			}

			/*定义滑块 内阴影+圆角*/
			::-webkit-scrollbar-thumb {
				border-radius: 10px;
				-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
				background-color: #bdbdbd;
			}

			/*滑块效果*/
			::-webkit-scrollbar-thumb:hover {
				border-radius: 5px;
				-webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
				background: rgba(0, 0, 0, 0.4);
			}

			/*IE滚动条颜色*/
			html {
				scrollbar-face-color: rgba(0, 0, 0, 0);
				/*滚动条颜色*/
				scrollbar-highlight-color: rgba(0, 0, 0, 0);
				scrollbar-3dlight-color: rgba(0, 0, 0, 0);
				scrollbar-darkshadow-color: rgba(0, 0, 0, 0);
				scrollbar-Shadow-color: rgba(0, 0, 0, 0);
				/*滑块边色*/
				scrollbar-arrow-color: rgba(0, 0, 0, 0);
				/*箭头颜色*/
				scrollbar-track-color: rgba(0, 0, 0, 0);
				/*背景颜色*/
			}

			html,
			body {
				width: 100%;
				height: 100%;
				overflow-x: hidden;
				overflow-y: scroll;
			}

			.nodes {
				width: 100%;
				height: calc(100% - 20px);
				margin: 0px auto;
				display: flex;
				padding: 10px 10px;
				flex-flow: row wrap;
				justify-content: flex-start;
				align-items: center;
				align-content: stretch;
			}

			.node {
				width: calc(20% - 15px);
				position: relative;
				margin-right: 15px;
				cursor: -ms-pointer;
				cursor: pointer;
			}

			.node-title {
				color: white;
				font-size: 16px;
				font-weight: bold;
				text-align: center;
				padding: 5px 0px;
				width: 120px;
				background-color: #A9C4EB;
				border-bottom: 2px solid #EEEEEE;
				border-radius: 10px 10px 0px 0px;
			}

			.node-content {
				width: 120px;
				background-color: #A9C4EB;
				height: 40px;
				border-radius: 0px 0px 10px 10px;
				text-align: center;
				overflow: hidden;
			}

			.node-arrow-line {
				height: 5px;
				width: 30px;
				background-color: lightseagreen;
			}

			.node-arrow-head {
				width: 0;
				height: 0;
				border: 10px solid;
				border-style: dashed;
				border-color: transparent transparent transparent lightseagreen;
			}

			.node-arrow {
				display: flex;
				flex-flow: row nowrap;
				justify-content: flex-start;
				align-content: flex-end;
				align-items: center;
				position: absolute;
				top: 40%;
				left: 75%;
			}

			.red {
				color: red;
			}

			.green {
				color: green;
			}

			.blue {
				color: royalblue;
			}

			.node.last-node {
				width: 120px;
				margin-right: 0px;
			}

			.node.last-node .node-arrow {
				display: none;
			}
		</style>
	</head>
	<body>
		<div class="nodes" id = "note_list">
		</div>
		<script src="./js/jquery.min.js" type="text/javascript" charset="utf-8"></script>
		<script src="js/js-util.js" type="text/javascript" charset="utf-8"></script>
		<script type="text/javascript" src="../lib/ext/adapter/ext-base.js?"></script>
		<script type="text/javascript" src="../lib/ext/ext-all.jsgz"></script>
		<script type="text/javascript" src="../public/locale/jxstar-lang-zh.js"></script>
		<script type="text/javascript" src="../public/coremin/ext-ux-min.js"></script>
		<script type="text/javascript" src="../public/coremin/jxstar-core-min.js?"></script>
		<script type="text/javascript" charset="UTF-8">
			var qrydatas = function(fyj_work_id) {
				var params = 'funid=app_ws&eventcode=getProcesses&fyj_work_id='+fyj_work_id;
				var ihtml = "";
				util.post(params, function(data) {
					var infos = data;
					console.log(data);
					for(var i = 0;i<infos.length;i++){
						var info = infos[i];
						var cla = "node";
						if(i == infos.length-1){
							cla = "node last-node";
						}
						var fyj_yet_num = info.fyj_yet_num;
						var fyj_work_num = info.fyj_work_num;
						var finish_rate = parseFloat(fyj_yet_num) /parseFloat(fyj_work_num);
						var color = "red";
						if(parseFloat(fyj_yet_num)>0&&parseFloat(fyj_yet_num) < parseFloat(fyj_work_num)){
							color = "#3B63E4";
						}else if(parseFloat(fyj_yet_num)>0&&parseFloat(fyj_yet_num) >= parseFloat(fyj_work_num)){
							color = "#green";
						}
						var rate = Math.floor(finish_rate * 100)+'%';
						ihtml += '<div class="'+cla+'" id = "'+info.fyj_det_id+'"><div class="node-title">'+info.fyj_process_name+'</div><div class="node-content" style = "color:'+color+'">'+rate+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
					}
					document.getElementById("note_list").innerHTML = ihtml;
				});
			}
			
			$('#note_list').on('click', 'div', function(e) {
				var id = this.id;
				if(id&&id.length > 0){
					//触发document上绑定的自定义事件ondataavailable
					var funLayout = window.parent.funLayout;
					var grid = funLayout.getComponent(1).getComponent(1).getComponent(0).getComponent(0);
					Jxstar.loadData(grid, {where_sql:'fyj_process_id = ?',where_value:id,where_type:'string'});
				}
			});
		</script>
	</body>
</html>
