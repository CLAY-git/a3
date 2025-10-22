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
		<title>订单跟踪</title>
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
			var ihtml = '';
			var qrydatas = function(fyj_det_id) {
				var color = 'red';
				var value1 = '未完成';
				var value2 = '未完成';
				var value3 = '未完成';
				var value4 = '未完成';
				var value5 = '未完成';
				var value6 = '未入库';
				var value7 = '未完成';
				var str1 = '<div class="node" id="str1'+fyj_det_id+'"><div class="node-title">'+'订单计划'+'</div><div class="node-content" style = "color:'+color+'">'+value1+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str2 = '<div class="node" id="str2'+fyj_det_id+'"><div class="node-title">'+'物料需求计划'+'</div><div class="node-content" style = "color:'+color+'">'+value2+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str3 = '<div class="node" id="str3'+fyj_det_id+'"><div class="node-title">'+'车间计划'+'</div><div class="node-content" style = "color:'+color+'">'+value3+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str4 = '<div class="node" id="str4'+fyj_det_id+'"><div class="node-title">'+'生产领料'+'</div><div class="node-content" style = "color:'+color+'">'+value4+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str5 = '<div class="node" id="str5'+fyj_det_id+'"><div class="node-title">'+'生产报工'+'</div><div class="node-content" style = "color:'+color+'">'+value5+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str6 = '<div class="node" id="str6'+fyj_det_id+'"><div class="node-title">'+'生产入库'+'</div><div class="node-content" style = "color:'+color+'">'+value6+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				var str7 = '<div class="node last-node" id="str7'+fyj_det_id+'"><div class="node-title">'+'销售出库'+'</div><div class="node-content" style = "color:'+color+'">'+value7+'</div><div class="node-arrow"><div class="node-arrow-line"></div><div class="node-arrow-head"></div></div></div>';
				ihtml = str1 + str2 + str3 + str4 + str5 + str6 + str7;
				document.getElementById("note_list").innerHTML = ihtml;
				
				var params = 'funid=app_ws&eventcode=getOrderFollow&fyj_det_id='+fyj_det_id;
				util.post(params, function(datas) {
					var value_temp = '--';
					var color_temp = 'red';
					var color = '#3B63E4';
					var elem1 = document.getElementById('str1' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem2 = document.getElementById('str2' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem3 = document.getElementById('str3' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem4 = document.getElementById('str4' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem5 = document.getElementById('str5' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem6 = document.getElementById('str6' + fyj_det_id).getElementsByClassName('node-content')[0];
					var elem7 = document.getElementById('str7' + fyj_det_id).getElementsByClassName('node-content')[0];
					for(var i = 0;i < datas.length;i++){
						var data = datas[i];
						if (i == 0){
							//判断订单计划是否完成，未完成则退出for循环
							if (data.fyj_is_order == '1'){
								value1 = '完成';
								elem1.innerText = value1;
								elem1.style.color = color;
							} else {
								break;
							}
						} else if (i == 1){
							//判断物料需求计划是否完成，未完成退出for循环
							if (data.fyj_is_material == '0'){
								value2 = '--';
								//设置没走生产流程的节点
								elem2.innerText = value2;
								elem2.style.color = color_temp;
								elem3.innerText = value_temp;
								elem3.style.color = color_temp;
								elem4.innerText = value_temp;
								elem4.style.color = color_temp;
								elem5.innerText = value_temp;
								elem5.style.color = color_temp;
								elem6.innerText = value_temp;
								elem6.style.color = color_temp;
								var data7 = datas[6];
								if (data7.fyj_product_out == '0'){
									value7 = '未完成';
									elem7.innerText = value7;
									elem7.style.color = color_temp;
									break;
								} else {
									value7 = '已完成';
									elem7.innerText = value7;
									elem7.style.color = color;
								}
								break;
							} else if (data.fyj_is_material == '1'){
								value2 = '未完成';
								value_temp = '未完成';
								color = 'red';
								elem2.innerText = value2;
								elem2.style.color = color_temp;
								elem3.innerText = value_temp;
								elem3.style.color = color_temp;
								elem4.innerText = value_temp;
								elem4.style.color = color_temp;
								elem5.innerText = value_temp;
								elem5.style.color = color_temp;
								elem6.innerText = value_temp;
								elem6.style.color = color_temp;
								break;
							} else {
								value2 = '完成';
								elem2.innerText = value2;
								elem2.style.color = color;
							}
						} else if (i == 2){
							//判断车间计划是否完成，未完成退出for循环
							if (data.fyj_product_plan == '1'){
								value3 = '完成';
								elem3.innerText = value3;
								elem3.style.color = color;
							} else {
								break;
							}
						} else if (i == 3){
							//判断生产领料是否完成，未完成退出for循环
							if (data.fyj_is_pick == '0'){
								value4 = '未领料';
								elem4.innerText = value4;
								elem4.style.color = color_temp;
								break;
							} else if (data.fyj_is_pick == '1'){
								value4 = '部分领料';
								elem4.innerText = value4;
								elem4.style.color = color_temp;
								break;
							} else {
								value4 = '领料完成';
								elem4.innerText = value4;
								elem4.style.color = color;
							}
						} else if (i == 4){
							//判断生产报工是否完成，未完成退出for循环
							if (data.fyj_work_report == '0'){
								value5 = '未生产';
								elem5.innerText = value5;
								elem5.style.color = color_temp;
								break;
							} else if (data.fyj_work_report == '1'){
								value5 = '生产中';
								elem5.innerText = value5;
								elem5.style.color = color_temp;
								break;
							} else {
								value5 = '已完成';
								elem5.innerText = value5;
								elem5.style.color = color;
							}
						} else if (i == 5){
							//判断生产入库是否完成，未完成退出for循环
							if (data.fyj_product_in == '0'){
								value6 = '未入库';
								elem6.innerText = value6;
								elem6.style.color = color_temp;
								break;
							} else if (data.fyj_product_in == '1'){
								value6 = '部分入库';
								elem6.innerText = value6;
								elem6.style.color = color_temp;
								break;
							} else {
								value6 = '入库完成';
								elem6.innerText = value6;
								elem6.style.color = color;
							}
						} else if (i == 6){
							//判断销售出库是否完成，未完成退出for循环
							if (data.fyj_product_out == '0'){
								value7 = '未完成';
								elem7.innerText = value7;
								elem7.style.color = color_temp;
								break;
							} else {
								value7 = '已完成';
								elem7.innerText = value7;
								elem7.style.color = color;
							}
						}
					}
				})
			}
			
			//检验字符串是否为空
			var isEmpty = function(str){
				return str == null || str.length == 0;
			}
			
			/*$('#note_list').on('click', 'div', function(e) {
				var id = this.id;
				if(id&&id.length > 0){
					//触发document上绑定的自定义事件ondataavailable
					var funLayout = window.parent.funLayout;
					var grid = funLayout.getComponent(1).getComponent(1).getComponent(0).getComponent(0);
					Jxstar.loadData(grid, {where_sql:'fyj_process_id = ?',where_value:id,where_type:'string'});
				}
			});*/
		</script>
	</body>
</html>
