Jxstar.currentPage = function() {
	var queryHtml = '<div style="padding-top: 9%;padding-left: 16%;"><input type="text" style="width:420px;height:45px;" name="queryText" id="queryText" placeholder="输入资产编号，资产名称，规格型号" onkeypress="if(event.keyCode==13) {btn.click();return false;}" >'+
	' <button type="button" class="btn btn-primary" name="btn" id="btn" onclick ="JxUtil.queryAsset()">资产搜索</button></div>';
	var box = new Ext.BoxComponent({itemId:'queryAsset', xtype:'box', style:'color:#478FCA; font-size:15px;', html:queryHtml});
	
	//隐藏刷新按钮
	box.showCall = function(target){
		var refresh = target.getTool('refresh');
		refresh.remove();
	};
	
	JxUtil.queryAsset = function(){
		var queryText = document.getElementById('queryText').value;
		var strs = queryText.split(" ");
		var where_sql ='';
		for(var i = 0; i < strs.length;i++){
			where_sql += "device_code || device_name || device_type  like '%"+strs[i]+"%' and ";
		}
		if(where_sql != ""){
			where_sql = where_sql.substring(0,where_sql.length-4);
		}
		Jxstar.createNode('device_card', {pageType:'grid', whereSql:where_sql});
	};
	
	
	
	return box;
	
}