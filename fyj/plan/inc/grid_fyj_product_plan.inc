config.eventcfg = {
    assignWork: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
        
		var fyj_not_num = records[0].get('fyj_product_plan__fyj_not_num');
		var fyj_plan_state = records[0].get('fyj_product_plan__fyj_plan_state');
		var fyj_cancel_state = records[0].get('fyj_product_plan__fyj_cancel_state');
        var fyj_plan_id = records[0].get('fyj_product_plan__fyj_plan_id');
        if(fyj_cancel_state == '2'){
            JxHint.alert(jx.project.tip150);//该车间计划已取消，不能执行
            return false;
        }
        if(fyj_plan_state == '2'){
            JxHint.alert(jx.project.tip151);//该车间计划已完成排产，不能执行
            return false;
        }
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}
			
			//设置请求的参数
            var params = 'funid=fyj_product_plan&fyj_plan_id='+fyj_plan_id+'&fyj_work_num='+text+'&pagetype=grid&eventcode=assignWork';
            var endcall = function(data) {
               	//重新加载数据
               	self.grid.getStore().reload();
                var nodeId='fyj_work_order';
                var pageParam = {
                    pageType: 'grid', 
                    whereSql: 'fyj_work_order.fyj_work_id = ?',
                    whereValue: data.fyj_work_id,
                    whereType: 'string',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            };
            //发送请求
            //alert(params);
            Request.postRequest(params, endcall);
		},null,null,fyj_not_num);
	}
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_product_plan__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

var materialClick = function(val, metaData, record) {
     var fyj_material_plan_id = record.get('fyj_product_plan__fyj_material_plan_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'10\',\''+fyj_material_plan_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_plan__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
    if (cols[i].field.name == 'fyj_product_plan__fyj_material_plan_code') {
	   cols[i].col.renderer = materialClick;
	}
}