<!DOCTYPE html>
<html lang="zh-CN">
<head>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page import="org.jxstar.util.config.SystemVar" %>
<%@ page import="org.jxstar.security.LicenseVar" %>
<%@ page import="org.jxstar.util.resource.JxText" %>
<%@ page import="org.jxstar.util.resource.JsMessage" %>
<%
	String contextpath = request.getContextPath();
	String basePath = request.getScheme()+"://"+request.getServerName()+":"+request.getServerPort()+contextpath+"/";  
	String dbType = org.jxstar.dao.util.DBTypeUtil.getDbmsType();
	String svnno = SystemVar.getValue("index.datasvn", "");//避免JS缓存
	String indexType = SystemVar.getValue("index.type", "0");
	String indexName = SystemVar.getValue("index.name", "Jxstar云开发平台");
	String indexBottom = SystemVar.getValue("index.bottom", "");
	String useMinJs = SystemVar.getValue("index.useminjs", "0");//开启可以提高文件加载效率
	String verNo = SystemVar.getValue("sys.version.no", "");
	String verType = LicenseVar.getValue(LicenseVar.VERSION_TYPE, "SE");
	String useCase = SystemVar.getValue("page.query.case", "0");
	boolean connValid = org.jxstar.dao.util.ConnValid.hasValid();
	if (!connValid) {
		response.sendRedirect(contextpath+"/error.jsp?errorCode=index.dbnostart");
	}
	String loginCss = "resources/css/login.css";
	if (indexType.equals("1")) loginCss = "resources/project/css/login.css";
	String allVarJs = SystemVar.getVarJs();
	//保持当前用户选择的语言类型到会话中
	String curLangType = request.getParameter("currLang");
	if (curLangType != null && curLangType.length() > 0) {
		session.setAttribute("currLang", curLangType);
		JxText.setLang(curLangType);//记录当前线程的语言类型
		
	} else {
		curLangType = "zh";
		session.setAttribute("currLang", "");
	}
	//首页是否显示语言选项
	String seLang = SystemVar.getValue("sys.lang.use", "0");
%>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
	
	<title><%=indexName%>-<%=verNo%></title>
	
	<!-- 加base标签会造成流程图显示为黑色 -->
	<!--<base href="<%=basePath%>" />-->
	<link rel="shortcut icon" type="image/vnd.microsoft.icon" href="cloud/resources/images/favicon.png">

	<link rel="stylesheet" type="text/css" href="<%=loginCss%>" />
	
	<link rel="stylesheet" href="cloud/resources/css/bootstrap.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" href="cloud/resources/css/font-awesome.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" href="cloud/resources/css/cloud.css?_svn=<%=svnno%>" />

	<link rel="stylesheet" type="text/css" href="lib/ext/resources/css/ext-all.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" type="text/css" href="resources/css/main.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" type="text/css" href="resources/css/labctl.css?_svn=<%=svnno%>" />
	
	<%if (useMinJs.equals("1")){%>
	<link rel="stylesheet" type="text/css" href="lib/ext/ux/css/ext-ux-min.css?_svn=<%=svnno%>" />
	<%} else {%>
	<link rel="stylesheet" type="text/css" href="lib/ext/ux/css/portal.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" type="text/css" href="lib/ext/ux/css/RowEditor.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" type="text/css" href="lib/ext/ux/css/fileuploadfield.css?_svn=<%=svnno%>" />
	<link rel="stylesheet" type="text/css" href="lib/ext/ux/css/data-view.css?_svn=<%=svnno%>" />
	<%}%>
</head>
<body>
	<iframe id="frmhidden" name="frmhidden" style="display:none;"></iframe>
	<div id="loading" class="login_loading">
		<img src="resources/images/jxstar32.gif" width="32" height="32"
		style="margin-right:8px;float:left;vertical-align:bottom;"/>
		<span id="loading-msg">正在加载样式文件...</span>
	</div>
	
	<script type="text/javascript">
		document.getElementById('loading-msg').innerHTML = '正在加载系统文件...';
	</script>

	<script type="text/javascript" src="lib/ext/adapter/ext-base.js?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="lib/ext/ext-all.jsgz?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="lib/ext/locale/ext-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="lib/base64.min.js?_svn=<%=svnno%>"></script>
	<%if (useMinJs.equals("1")){%>
		<script type="text/javascript" src="public/coremin/ext-ux-min.js?_svn=<%=svnno%>"></script>
	<%} else {%>
		<script type="text/javascript" src="lib/ext/ux/ColumnHeaderGroup.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/RowExpander.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/RowEditor.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/Emptybox.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/FileUploadField.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/DateTimeField.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/ext/ux/FixTableLayout.js?_svn=<%=svnno%>"></script>
	<%}%>
	<script type="text/javascript" src="public/locale/jxstar-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
	<%if (useMinJs.equals("1")){%>
		<script type="text/javascript" src="public/coremin/jxstar-core-min.js?_svn=<%=svnno%>"></script>
	<%} else {%>
		<script type="text/javascript" src="public/core/JxLang.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/SessionTimer.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/GridNode.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/FormNode.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxUtil.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxAttach.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxDefault.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxLists.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxGroup.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxSum.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxExport.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxPrint.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxHint.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxSelect.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxFormSub.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxSearch.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxQuery.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxSender.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxMainTab.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxPortalExt.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/portlet/portlet_chart.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/portlet/portlet_fun.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/portlet/portlet_news.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/portlet/portlet_result.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/portlet/portlet_work.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxMenu.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxPagerTool.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxImageField.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/Request.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/XmlRequest.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/GridEvent.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/FormEvent.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxExt.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/Jxstar.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxCloud.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxWfGraph.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxLabelPrint.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/core/JxPivotExp.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="lib/graph/js/mxCanvas.js?_svn=<%=svnno%>"></script>
	<%}%>
	<script type="text/javascript" src="public/data/NodeDefine.js?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="public/data/RuleData.js?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="public/data/ProcessData.js?_svn=<%=svnno%>"></script>
	<script type="text/javascript" src="public/locale/combo-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
	<%if (!curLangType.equals("zh")){%>
		<script type="text/javascript" src="public/locale/fun-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/locale/event-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript" src="public/locale/other-lang-<%=curLangType%>.js?_svn=<%=svnno%>"></script>
		<script type="text/javascript">JxLang.type = '<%=curLangType%>';</script>
	<%}%>
	<script type="text/javascript">Ext.fly('loading').hide();</script>